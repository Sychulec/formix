var d={g:"male",w:35,m:85,h:180,p:95,s:7.5,mj:"gym",lv:"beg",gl:"cut",eq:["Hantle","Sztanga","Ławka","Maszyny"],days:["Pn","Śr","Cz","Sb"],trg:"17:00",crd:"opt",lk:["Kurczak/Indyk","Jajka","Twaróg/Skyr","Ryż/Kasza","Ziemniaki","Chleb/Płatki"],wk:"07:00",ml:4,med:"",k:2300,bp:170,tf:65,wc:260,pn:0,fn:0,cn:0,st:0,dy:0,lg:{},rp:{},ck:{},pr:{},mi:0};

var EX_DB={
  gym_beg:[
    {n:"Trening A: Góra Ciała (Początkujący)",e:[
      ["bp","Wyciskanie sztangi/hantli na ławce płaskiej","3x8-10",30,"Pozycja: stopy płasko, łopatki ściągnięte do ławki.","Ruch: opuść ciężar powoli (2s) do klatki, wyciśnij w górę.","Uwaga: nie odrywaj pośladków od ławki."],
      ["rw","Ściąganie drążka wyciągu górnego (Plecy)","3x10-12",35,"Pozycja: chwyt nieco szerzej niż barki, klatka wypięta.","Ruch: ściągnij drążek do górnej części klatki.","Uwaga: nie bujaj tułowiem do tyłu."],
      ["oh","Wyciskanie hantli nad głowę siedząc (Barki)","3x8-10",10,"Pozycja: plecy oparte o ławkę, brzuch spięty.","Ruch: wyciśnij hantle nad głowę, opuść do linii uszu.","Uwaga: nie wyginaj dolnych pleców."],
      ["bc","Uginanie ramion (Biceps) + Prostowanie (Triceps)","3x10-12",8,"Pozycja: łokcie przyklejone blisko boków tułowia.","Ruch: pełny kontrolowany zakres ruchu bez szarpania.","Uwaga: trzymaj nadgarstki prosto."]
    ]},
    {n:"Trening B: Nogi i Brzuch (Początkujący)",e:[
      ["sq","Przysiad z hantlem przy klatce — Goblet (Uda)","3x8-10",14,"Pozycja: stopy nieco szerzej niż biodra.","Ruch: zejdź biodrami w dół między kolana, plecy proste.","Uwaga: kolana kieruj w stronę palców stóp."],
      ["rd","Rumuński martwy ciąg z hantlami (Tył uda)","3x8-10",14,"Pozycja: lekko ugięte kolana, plecy proste.","Ruch: wypychaj biodra mocno w tył, opuść hantle do piszczeli.","Uwaga: ruch idzie z biodra, nie garb pleców."],
      ["lg","Wypychanie nóg na suwnicy lub wykroki","3x10-12",50,"Pozycja: stopy stabilnie na platformie/podłodze.","Ruch: płynny ruch w dół do kąta 90° i wyprost.","Uwaga: nie blokuj kolan na górze."],
      ["pl","Deska — Plank na przedramionach (Brzuch)","3x35s",0,"Pozycja: łokcie pod barkami, ciało w linii prostej.","Ruch: mocno napnij brzuch i pośladki.","Uwaga: nie opuszczaj bioder w dół."]
    ]},
    {n:"Trening C: Całe Ciało FBW (Początkujący)",e:[
      ["pu","Wiosłowanie hantlem w oparciu o ławkę (Plecy)","3x10-12",12,"Pozycja: ręka i kolano na ławce, plecy płasko.","Ruch: ciągnij łokieć w stronę biodra.","Uwaga: nie skręcaj tułowia."],
      ["in","Wyciskanie hantli na ławce skośnej 30° (Klatka)","3x8-10",12,"Pozycja: łopatki ściągnięte do oparcia.","Ruch: opuść hantle po bokach klatki i wyciśnij.","Uwaga: kontroluj ruch w dół."],
      ["lr","Wznosy hantli bokiem stojąc (Barki)","3x12-15",5,"Pozycja: lekko ugięte łokcie.","Ruch: unieś hantle na boki do linii barków.","Uwaga: nie unoś barków do uszu."]
    ]}
  ],
  gym_adv:[
    {n:"Trening A: Góra — Siła (Zaawansowany)",e:[
      ["bp","Wyciskanie sztangi na ławce płaskiej","4x6-8",65,"Mostek piersiowy, stopy wbite w podłogę.","Kontrolowane opuszczenie do mostka, dynamiczny wycisk.","Pełna stabilizacja łopatek."],
      ["rw","Wiosłowanie sztangą w opadzie tułowia","4x8-10",55,"Tułów pochylony 45°, plecy sztywne.","Prowadź sztangę do dolnej części brzucha.","Bez szarpania z lędźwi."],
      ["oh","Wyciskanie żołnierskie sztangi stojąc (OHP)","3x6-8",35,"Pośladki i brzuch maksymalnie napięte.","Wyciśnij sztangę pionowo nad głowę.","Nie odchylaj tułowia."],
      ["bc","Uginanie ze sztangą łamaną + Francuskie wyciskanie","3x8-10",25,"Łokcie nieruchomo przy tułowiu/głowie.","Pełny zakres z wolną fazą opuszczania (2-3s).","Kontroluj każdy ruch."]
    ]},
    {n:"Trening B: Nogi — Siła (Zaawansowany)",e:[
      ["sq","Przysiad klasyczny ze sztangą na plecach","4x6-8",75,"Sztanga na kapturach, pełny wdech do przepony.","Zejdź poniżej kąta prostego, wyjdź dynamicznie.","Kolana w linii palców."],
      ["rd","Rumuński martwy ciąg ze sztangą (RDL)","4x8-10",70,"Sztanga prowadzona przy samych udach.","Maksymalne cofnięcie bioder.","Kręgosłup neutralny."],
      ["lg","Przysiad bułgarski z hantlami","3x8-10",18,"Tylna stopa na ławce, lekki pochyl tułowia.","Opuść biodro pionowo w dół, wypchnij z pięty.","Stabilna miednica."]
    ]},
    {n:"Trening C: Góra — Hipertrofia (Zaawansowany)",e:[
      ["pu","Podciąganie na drążku nachwytem","4x6-10",0,"Start z pełnego zwisu, barki ściągnięte.","Ciągnij klatkę do drążka.","Pełne rozciągnięcie na dole."],
      ["in","Wyciskanie hantli na skosie 30°","4x8-10",22,"Łopatki cofnięte i obniżone.","Głębokie rozciągnięcie klatki na dole.","Stałe napięcie mięśniowe."],
      ["lr","Wznosy bokiem z pauzą + Face Pull","4x12-15",8,"Tułów lekko pochylony.","Zatrzymaj ciężar na 0,5s na górze.","Zero zamachu z bioder."]
    ]}
  ],
  garage:[
    {n:"Garaż A: Góra (Sztanga / Hantle / Ławka)",e:[
      ["gb","Wyciskanie sztangi lub hantli na ławce","4x8-10",40,"Łopatki mocno ściągnięte do ławki.","Opuszczaj powoli (2s), wyciśnij dynamicznie.","Stopy stabilnie na ziemi."],
      ["gr","Wiosłowanie sztangą lub hantlem jednorącz","4x8-12",35,"Plecy płasko jak stół, brzuch napięty.","Ciągnij ciężar do biodra, nie do szyi.","Nie szarp tułowiem."],
      ["go","Wyciskanie nad głowę + Wznosy bokiem","3x10-12",20,"Brzuch i pośladki spięte.","Prowadź ciężar płynnie w pełnym zakresie.","Nie wyginaj pleców."]
    ]},
    {n:"Garaż B: Dół i Core (Wolne ciężary)",e:[
      ["gs","Przysiad ze sztangą lub hantlami","4x8-10",45,"Klatka wypięta, ciężar na środku stopy.","Zejdź nisko w dół, wypchnij się z pięt.","Kolana nie uciekają do środka."],
      ["gd","Martwy ciąg rumuński (Sztanga/Hantle)","4x8-10",45,"Lekko ugięte kolana, plecy proste.","Cofaj biodra w tył aż poczujesz rozciąganie tyłu uda.","Trzymaj ciężar blisko nóg."],
      ["gp","Deska — Plank z obciążeniem lub bez","3x45s",0,"Łokcie pod barkami.","Maksymalne spięcie mięśni głębokich brzucha.","Równy oddech."]
    ]}
  ],
  home:[
    {n:"Dom A: Całe ciało (Hantle / Masa ciała)",e:[
      ["hs","Przysiad z hantlem lub klasyczny","3x12-15",10,"Stopy na szerokość barków.","Siadaj głęboko w dół i w tył.","Pięty przyklejone do podłogi."],
      ["hp","Pompki na podłodze lub na podwyższeniu","3x8-15",0,"Ciało proste jak deska.","Zejdź klatką nisko, łokcie pod kątem 45°.","Jeśli trudno, oprzyj dłonie o kanapę."],
      ["hr","Wiosłowanie hantlem w oparciu o krzesło","3x10-12",10,"Plecy równolegle do podłogi.","Ciągnij łokieć w stronę biodra.","Pełna kontrola ruchu."],
      ["hb","Mostek biodrowy + Deska (Plank)","3x15",0,"Mocno spięty brzuch i pośladki.","Unieś biodra w górę i przytrzymaj sekundę.","Nie wyginaj lędźwi."]
    ]}
  ]
};

var dpEv=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dpEv=e;});

function instApp(){
  if(dpEv){dpEv.prompt();dpEv=null;}
  else{
    var b=document.getElementById("inst-tip");
    b.style.display=(b.style.display==="block")?"none":"block";
    b.innerHTML=/iPhone|iPad/.test(navigator.userAgent)?"<b>iPhone:</b> Kliknij <b>Udostępnij</b> (na dole) → <b>Do ekranu początkowego</b>.":"<b>Android:</b> Kliknij <b>3 kropki (⋮)</b> → <b>Dodaj do ekranu głównego</b>.";
  }
}

function tg(el){el.classList.toggle("sel");}
function getSel(id){var a=[],els=document.getElementById(id).querySelectorAll(".chip.sel");for(var i=0;i<els.length;i++)a.push(els[i].innerText);return a;}
function obStep(n){for(var i=1;i<=3;i++)document.getElementById("ob"+i).style.display=(i===n)?"block":"none";document.getElementById("ob-lbl").innerText="Krok "+n+" z 3";}
function setG(x){d.g=x;document.getElementById("btn-m").style.borderColor=(x==="male")?"#84ff00":"rgba(118,255,3,0.32)";document.getElementById("btn-f").style.borderColor=(x==="female")?"#84ff00":"rgba(118,255,3,0.32)";}
function openOb(){document.getElementById("p1").style.display="none";document.getElementById("p2").style.display="block";document.getElementById("p3").style.display="none";obStep(1);}
function showApp(){document.getElementById("p1").style.display="none";document.getElementById("p2").style.display="none";document.getElementById("p3").style.display="block";drw();}

function saveP(){
  d.w=+document.getElementById("iw").value||35;
  d.m=+document.getElementById("im").value||85;
  d.h=+document.getElementById("ih").value||180;
  d.p=+document.getElementById("ip").value||95;
  d.lv=document.getElementById("ilv").value;
  d.gl=document.getElementById("igl").value;
  d.mj=document.getElementById("imj").value;
  d.eq=getSel("eq-box");
  d.days=getSel("day-box");
  if(!d.days.length)d.days=["Pn","Śr","Pt"];
  d.trg=document.getElementById("itrg").value||"17:00";
  d.crd=document.getElementById("icrd").value;
  d.lk=getSel("lk-box");
  if(!d.lk.length)d.lk=["Jajka","Kurczak/Indyk","Ziemniaki"];
  d.wk=document.getElementById("iwk").value||"07:00";
  d.s=+document.getElementById("is").value||7.5;
  d.ml=+document.getElementById("iml").value||4;
  d.med=document.getElementById("imed").value;
  var bmr=(d.g==="male")?(10*d.m+6.25*d.h-5*d.w+5):(10*d.m+6.25*d.h-5*d.w-161);
  var tdee=bmr*1.45;
  d.k=Math.round(d.gl==="cut"?tdee-350:(d.gl==="bulk"?tdee+300:tdee));
  d.bp=Math.round(d.m*2);
  d.tf=Math.round(d.m*0.85);
  d.wc=Math.max(50,Math.round((d.k-d.bp*4-d.tf*9)/4));
  sv();
  showApp();
}

function getPlans(){if(d.mj==="gym")return(d.lv==="adv")?EX_DB.gym_adv:EX_DB.gym_beg;if(d.mj==="garage")return EX_DB.garage;return EX_DB.home;}
function addH(t,add){var p=t.split(":"),m=(+p[0]||7)*60+(+p[1]||0)+Math.round(add*60);m=(m+1440)%1440;var hh=Math.floor(m/60),mm=m%60;return(hh<10?"0":"")+hh+":"+(mm<10?"0":"")+mm;}

function drw(){
  var mp={gym:"Siłownia",garage:"Garaż",home:"Dom"},glM={cut:"REDUKCJA",bulk:"MASA",rec:"REKOMPOZYCJA"};
  document.getElementById("t-m").innerText="• "+(mp[d.mj]||"Siłownia")+" ("+(d.lv==="adv"?"Zaawansowany":"Początkujący")+")";
  document.getElementById("gl-b").innerText=glM[d.gl]||"PLAN";
