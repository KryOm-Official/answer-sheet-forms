const CENTRE="Shri Janraoji Kale Mahavidyalay, Sonkhas, Shahapur, TQ Mangrulpir.";
const COURSE="B.A. (Civil Services)";
const SEM=["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth"];
const YEARS=[2026,2027,2028,2029,2030];
const NR=10;
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const init=()=>({centreSel:"0",centreTxt:"",examSeason:"Winter",examYear:"2026",cpatSel:"0",cpatTxt:"",yr1:"26",yr2:"27",a5date:iso(new Date())});
let S=init();
const DEF=init();

/* ---------- widget builders ---------- */
const V=k=>`<span class="val" data-d="v:${k}"></span>`;
const T=(k,st="")=>`<span class="ctl"><input class="f" data-k="${k}" style="${st}"></span>${V(k)}`;
const N=k=>`<span class="ctl"><input type="number" min="0" class="f" data-k="${k}"></span>${V(k)}`;
const D=k=>`<span class="ctl"><input type="date" class="f" data-k="${k}"></span><span class="val" data-d="date:${k}"></span>`;
const opt=(v,t)=>`<option value="${v}">${t}</option>`;
const SEL=k=>`<span class="ctl"><select class="f" data-k="${k}">${opt("","")}${SEM.map(s=>opt(s,s)).join("")}</select></span>${V(k)}`;
const CHOICE=(sel,txt,def,d)=>`<span class="ctl"><select class="f" data-k="${sel}">${opt("0",def)}${opt("o","Other (type below)…")}</select><input class="f cust" data-k="${txt}" data-sh="${sel}" placeholder="Type here"></span><span class="val" data-d="${d}"></span>`;
const CENTREW=CHOICE("centreSel","centreTxt",CENTRE,"centre");
const CPATW=CHOICE("cpatSel","cpatTxt",COURSE,"cpat");
const EXAMW=`<span class="ctl" style="flex-direction:row"><select class="f" data-k="examSeason">${opt("Winter","Winter")}${opt("Summer","Summer")}</select><select class="f" data-k="examYear">${YEARS.map(y=>opt(y,y)).join("")}</select></span><span class="val" data-d="exam"></span>`;
const BUND=r=>`<span class="ctl"><select class="f" data-k="b${r}Sel">${opt("","–")}${opt("1","1")}${opt("o","Other…")}</select><input type="number" min="0" class="f cust" data-k="b${r}Txt" data-sh="b${r}Sel"></span><span class="val" data-d="b${r}"></span>`;
const CRS=r=>`<span class="ctl crs"><input class="f" data-k="cr${r}" placeholder="click → ${COURSE}"><button class="x" data-clr="${r}" title="clear">×</button></span>${V("cr"+r)}`;

/* ---------- pages ---------- */
let rows="";
for(let r=1;r<=NR;r++) rows+=`<tr><td>${r}</td><td class="cc">${CRS(r)}</td><td>${SEL("s"+r)}</td><td>${SEL("p"+r)}</td><td>${N("n"+r)}</td><td>${BUND(r)}</td></tr>`;

const A5=`<section class="page"><div class="tag">A5</div>
<div class="row" style="margin-top:14mm"><span>पत्र क्र. ${T("patra","width:32mm")}</span><span>दिनांक : ${D("a5date")}</span></div>
<p style="margin:3mm 0 0">प्रति,</p>
<div class="ind">मुल्यांकन केंद्राधिकारी,<br>Mahatma Phule Senior College Ghatpuri, Khamgaon – 444303 Taluka: Khamgaon, District: Buldhana<br>क. का. संस्कृत विश्वविद्यालय, रामटेक</div>
<p class="subj"><b>विषयः</b> परीक्षा हिवाळी/उन्हाळी 20<span class="ctl"><input class="f yr" maxlength="2" data-k="yr1"></span>${V("yr1")}–20<span class="ctl"><input class="f yr" maxlength="2" data-k="yr2"></span>${V("yr2")} परीक्षा केंद्रावरील उत्तर पत्रिका आणि इतर साहित्य जमा करणेबाबत.. परीक्षा केंद्राचे नाव ${CENTREW}</p>
<p class="mh">महोदय/महोदया,</p>
<p class="body5">परीक्षा हिवाळी/उन्हाळी 20<span class="ctl"><input class="f yr" maxlength="2" data-k="yr1"></span>${V("yr1")}–20<span class="ctl"><input class="f yr" maxlength="2" data-k="yr2"></span>${V("yr2")} खाली नमूद केलेल्या तपशीलानुसार परीक्षांच्या उत्तर पत्रिकांचे सील बंद लिफाफे सादर करण्यात येत आहेत.</p>
<table>
<colgroup><col style="width:8%"><col style="width:26%"><col style="width:20%"><col style="width:20%"><col style="width:12%"><col style="width:14%"></colgroup>
<tr><th>अ.क्र.</th><th>अभ्यासक्रमाचे नाव</th><th>सेमिस्टर/वार्षिक<br>प्रथम, द्वितीय, तृतीय, चतुर्थ व पंचम,षष्ठ, सप्तम, अष्ट.</th><th>पेपर<br>प्रथम, द्वितीय, तृतीय, चतुर्थ व पंचम,षष्ठ, सप्तम, अष्ट.</th><th>विद्यार्थी संख्या</th><th>उत्तरपत्रिका लिफाफे/बंडल</th></tr>
${rows}
<tr><td colspan="5" style="text-align:right;font-weight:bold;height:7mm">एकूण लिफाफे/बंडल</td><td><span class="val always" data-d="tot"></span></td></tr>
</table>
<div class="foot"><p>वरीलप्रमाणे सपूर्ण उत्तर पत्रिकांचे सील बंद लिफाफे व इतर साहित्य सोबत जमा करण्यात येत आहे.</p>
<p>(अधीक तपशील असल्यास स्वतंत्र तक्ता जोडावा)</p>
<p style="text-align:right;margin:6mm 6mm 0 0">परीक्षा केंद्राधिकारी</p>
<p style="margin-top:4mm">प्रत – परीक्षा नियंत्रक, क.का.सं.वि. रामटेक</p></div>
</section>`;

const FR=(l,w)=>`<div class="fr"><span>${l}</span><span>:–</span><span class="ln">${w}</span></div>`;
const C1C=`<div class="c1c"><div class="hd">कविकुलगुरु–कालिदास–संस्कृत–विश्वविद्यालय,रामटेक</div>
<div class="sub">(उत्तरपत्रिकेच्या सिल्ड लिफाफयावर एक प्रत चिकटवावी)</div><div class="hr"></div>
${FR("परीक्षा",EXAMW)}${FR("केंद्राचे नाव",CENTREW)}${FR("प्रश्नपत्र क्रमांक",T("qp"))}${FR("दिनांक",D("c1date"))}${FR("एकूण विद्यार्थी",N("tot1"))}${FR("हजर विद्यार्थी",N("pres"))}${FR("गैरहजर विद्यार्थी",N("abs"))}${FR("(बैठक क्रमांक )",T("seat"))}${FR("पुरवणी उत्तरपत्रिकांचा वापर",T("supp"))}
<div class="sig"><span>पर्यवेक्षक</span><span>केंद्रप्रमुख</span><span>परीक्षा अधिकारी</span></div></div>`;
const C1=`<section class="page"><div class="tag">C1</div>${C1C}${C1C}</section>`;

const C2C=l=>`<div class="c2c"><div class="hd2">KAVIKULAGURU KALIDAS SANSKRIT VISHWAVIDYALAYA, RMATEK<br>(${l})</div>
<div class="fr"><span class="lb">Name of the Centre :</span><span>${CENTREW}</span></div>
<div class="fr"><span class="lb">Course Pattern :-</span><span>${CPATW}</span></div>
<div class="fr"><span class="lb">Examination Winter/Summer :</span><span>${EXAMW}</span></div>
<div class="two"><div><span>Total No. of Answer sheets<br>in Bundle :-</span><span class="ln">${N("c2n")}</span></div><div><span>Date of Examination :-</span><span class="ln">${D("c2date")}</span></div></div>
<div class="rm"><span class="lb">Remark:-</span><span><span class="ctl"><textarea class="f rule" data-k="remark" rows="2"></textarea></span><span class="val rule" data-d="v:remark"></span></span></div>
<div class="sg"><span>Sign of Co-Centre In charge</span><span style="margin-right:12mm">Sign of Centre In charge</span></div></div>`;
const C2=`<section class="page c2p"><div class="tag">C2</div>${C2C("Valuation Centre Copy")}${C2C("University Copy")}${C2C("College Copy")}</section>`;

document.getElementById("doc").innerHTML=A5+C1+C2;

/* ---------- logic ---------- */
const fmt=s=>s?s.split("-").reverse().join("/"):"";
const bund=r=>S["b"+r+"Sel"]==="o"?S["b"+r+"Txt"]||"":S["b"+r+"Sel"]||"";
function derived(d){
 if(d==="centre")return S.centreSel==="o"?S.centreTxt||"":CENTRE;
 if(d==="cpat")return S.cpatSel==="o"?S.cpatTxt||"":COURSE;
 if(d==="exam")return S.examSeason+" "+S.examYear;
 if(d==="tot"){let t=0;for(let r=1;r<=NR;r++)t+=Number(bund(r))||0;return t||"";}
 if(d.startsWith("date:"))return fmt(S[d.slice(5)]);
 if(d.startsWith("v:"))return S[d.slice(2)]||"";
 const m=d.match(/^b(\d+)$/);return m?bund(m[1]):"";
}
const chg=k=>(S[k]??"")!==(DEF[k]??"");
function keysOf(d){
 if(d==="centre")return["centreSel","centreTxt"];if(d==="cpat")return["cpatSel","cpatTxt"];if(d==="exam")return["examSeason","examYear"];
 if(d.startsWith("date:"))return[d.slice(5)];if(d.startsWith("v:"))return[d.slice(2)];
 const m=d.match(/^b(\d+)$/);return m?["b"+m[1]+"Sel","b"+m[1]+"Txt"]:[];
}
function sync(){
 document.querySelectorAll("[data-k]").forEach(e=>{if(document.activeElement!==e)e.value=S[e.dataset.k]??"";});
 document.querySelectorAll(".cust").forEach(e=>e.hidden=S[e.dataset.sh]!=="o");
 document.querySelectorAll("[data-d]").forEach(e=>{const d=e.dataset.d;e.textContent=derived(d);e.classList.toggle("chg",keysOf(d).some(chg));});
 document.querySelectorAll("[data-k]").forEach(e=>e.classList.toggle("chg",chg(e.dataset.k)));
}
function autoBundle(r){if(!S["b"+r+"Sel"])S["b"+r+"Sel"]="1";}
function onEdit(e){
 const k=e.target.dataset&&e.target.dataset.k;if(!k)return;
 S[k]=e.target.value;
 const m=k.match(/^(cr|n)(\d+)$/);if(m&&S[k])autoBundle(m[2]);
 if(k==="tot1"||k==="pres"){if(!S.absManual&&S.tot1!==undefined&&S.tot1!==""&&S.pres!==undefined&&S.pres!=="")S.abs=String(S.tot1-S.pres);}
 if(k==="abs")S.absManual=true;
 sync();
}
document.addEventListener("input",onEdit);
document.addEventListener("change",onEdit);
document.addEventListener("click",e=>{
 const t=e.target;
 if(t.matches&&t.matches('input[data-k^="cr"]')&&!t.value){const r=t.dataset.k.slice(2);S["cr"+r]=COURSE;autoBundle(r);sync();}
 if(t.dataset&&t.dataset.clr){const r=t.dataset.clr;S["cr"+r]="";if(!S["n"+r])S["b"+r+"Sel"]="";sync();}
});
const mode=p=>{document.body.classList.toggle("preview",p);bEdit.classList.toggle("on",!p);bPrev.classList.toggle("on",p);};
bEdit.onclick=()=>{showDoc(true);mode(false);};
bPrev.onclick=()=>{showDoc(true);mode(true);};
const showDoc=f=>{intro.hidden=f;doc.hidden=!f;scrollTo(0,0);};
bStart.onclick=()=>showDoc(true);
bAbout.onclick=()=>showDoc(false);
bGreen.onclick=()=>{const on=document.body.classList.toggle("gprint");bGreen.textContent="Print changes in green: "+(on?"ON":"OFF");bGreen.classList.toggle("on",on);};
bPrint.onclick=()=>{showDoc(true);setTimeout(()=>window.print(),50);};
bFill.onclick=()=>{for(let r=1;r<=NR;r++){S["cr"+r]=COURSE;autoBundle(r);}sync();};
bClear.onclick=()=>{for(let r=1;r<=NR;r++){S["cr"+r]="";if(!S["n"+r])S["b"+r+"Sel"]="";}sync();};
bReset.onclick=()=>{if(confirm("सर्व बदल पुसून पुन्हा सुरुवात करायची?")){S=init();sync();}};
sync();
