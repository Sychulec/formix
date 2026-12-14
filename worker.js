export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405, headers: corsHeaders });
    }

    try {
      const { imageBase64, mimeType, mode, profil } = await request.json();

      if (!imageBase64 || !mimeType) {
        return new Response(JSON.stringify({ error: 'Brak obrazu do analizy.' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const daneProfilu = profil
        ? `Dane użytkownika z ankiety: wiek ${profil.wiek || '?'} lat, wzrost ${profil.wzrost || '?'} cm, waga ${profil.waga || '?'} kg, cel: ${profil.cel || 'rekompozycja'}.`
        : '';

      const prompt =
        mode === 'sylwetka'
          ? `Jesteś trenerem personalnym FORMIX. Przeanalizuj sylwetkę ze zdjęcia w sposób motywujący, profesjonalny i bezpieczny. ${daneProfilu}
Zwróć odpowiedź WYŁĄCZNIE jako czysty obiekt JSON (bez znaczników markdown) o dokładnie takiej strukturze:
{
  "ocena": "7.5",
  "podtytul": "Dobry punkt wyjścia!",
  "mocneStrony": ["punkt 1 (max 4 słowa)", "punkt 2", "punkt 3"],
  "doPoprawy": ["punkt 1 (max 4 słowa)", "punkt 2", "punkt 3"],
  "prognoza3m": ["-2 do -4 cm w pasie", "+10-15% siły", "Lepsza kondycja"],
  "prognoza6m": ["Wyraźna rzeźba", "Widoczny zarys mięśni", "Redukcja tkanki tłuszczowej"],
  "prognoza12m": ["Pełna rekompozycja", "Atletyczna sylwetka", "Trwałe nawyki"],
  "planPodsumowanie": "4x Siłowy • 2x Cardio • 2300 kcal • 8h Snu",
  "wskazowka": "Jedno konkretne zdanie porady treningowej po polsku."
}`
          : `Jesteś dietetykiem sportowym FORMIX. Przeanalizuj posiłek ze zdjęcia. ${daneProfilu}
Zwróć odpowiedź WYŁĄCZNIE jako czysty obiekt JSON (bez znaczników markdown) o dokładnie takiej strukturze:
{
  "nazwaPosilku": "Krótka nazwa dania po polsku",
  "kcal": 520,
  "bialko": 42,
  "tluszcze": 16,
  "wegle": 48,
  "skladniki": ["składnik 1 z wagą", "składnik 2 z wagą", "składnik 3"],
  "ocenaPosilku": "Krótka ocena pod kątem diety sportowej i 1 konkretna wskazówka po polsku."
}`;

      const geminiUrl =
        'https://' +
        ['generativelanguage', 'googleapis', 'com'].join('.') +
        `/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;

      const response = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inline_data: { mime_type: mimeType, data: imageBase64 } },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.35,
            responseMimeType: 'application/json',
          },
        }),
      });

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!rawText) {
        return new Response(
          JSON.stringify({ error: 'AI nie mogło odczytać zdjęcia. Spróbuj wyraźniejszego ujęcia.' }),
          {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      const parsed = JSON.parse(rawText);

      return new Response(JSON.stringify({ ok: true, mode, data: parsed }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Błąd przetwarzania obrazu przez AI.' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  },
};
