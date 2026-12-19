/* ---- script 1 ---- */
(function(){
var T=[
{c:"p",i:"i-users",t:"ASHA worker",d:"Your village or ward health worker. She helps with check-ups in pregnancy, safe delivery, vaccines for your baby and family planning, and links you to government schemes.",a:"Ask for the ASHA of your area at the nearest Anganwadi or sub-centre.",m:"primary health centre",n:[["104","State health helpline, in many states"]],k:["Is my pregnancy registered, and when is my next check-up?","Where can I get iron and folic acid tablets, and how should I take them?","Which hospital should I plan to deliver in, and how will I get there?","Which schemes can I apply for, such as JSY and PMMVY, and what papers do I need?","Which vaccines do I need, and when are my baby’s vaccines due?","Which warning signs mean I must go to hospital straight away?","Will you visit me and my baby at home after the birth?"]},
{c:"b",i:"i-bottle",t:"Anganwadi centre",d:"Free nutrition support, take-home rations and health check-ups for pregnant and breastfeeding women and young children.",a:"Ask for your ASHA or ANM, and for the Poshan (nutrition) benefits.",m:"Anganwadi centre"},
{c:"p",i:"i-steth",t:"Sub-centre, PHC and CHC",d:"Government health centres for antenatal check-ups, tests, vaccines and delivery care, free or low cost.",a:"Ask about the PMSMA check-up on the 9th of every month and Janani Suraksha Yojana.",m:"primary health centre"},
{c:"b",i:"i-steth",t:"Government hospital for delivery and emergencies",d:"District and women’s hospitals with doctors and operation theatres for complicated pregnancy, delivery and newborn care.",a:"Under JSSK, delivery, medicines and transport are free in government hospitals.",m:"government maternity hospital",n:[["102","Free ambulance for mothers and babies, in many states"],["108","Emergency ambulance"]]},
{c:"p",i:"i-shield",t:"One Stop Centre (Sakhi)",d:"Support for women facing violence or abuse in one place: medical help, police help, legal aid, counselling and a temporary stay.",a:"You can go on your own or call the Women Helpline first.",m:"One Stop Centre Sakhi",n:[["181","Women Helpline"]]},
{c:"b",i:"i-alert",t:"Women police station or help desk",d:"Police officers trained to register complaints about harassment, domestic violence and other crimes against women.",a:"You can also dial 112 from any phone for immediate help.",m:"women police station",n:[["112","Emergency"],["1091","Women in distress, in many states"]]},
{c:"p",i:"i-landmark",t:"Women’s shelter home",d:"A safe place to stay for women who have left an unsafe home, with food, counselling and help to rebuild.",a:"The Women Helpline or the One Stop Centre can arrange a place for you.",m:"women shelter home Swadhar Greh",n:[["181","Women Helpline"]]},
{c:"b",i:"i-clip",t:"Free legal aid",d:"The District Legal Services Authority gives free legal advice and a lawyer to women, whatever their income.",a:"Ask for the legal aid clinic or the secretary of the DLSA.",m:"District Legal Services Authority",n:[["15100","NALSA legal aid helpline"]]},
{c:"p",i:"i-heart",t:"Counselling and mental health",d:"Talk to a counsellor about low mood, anxiety, stress after birth or trouble at home. Tele-MANAS gives free phone counselling.",a:"District hospitals also have mental health services.",m:"mental health counselling centre",n:[["14416","Tele-MANAS, free and 24 hours"]]}
];
function $(i){return document.getElementById(i)}
var g=$("cn-grid"),q=$("cn-q"),st=$("cn-st"),clr=$("cn-clr"),ll=null,links=[],shares=[],KEY="hh-area";
function sv(v){try{if(v)localStorage.setItem(KEY,v);else localStorage.removeItem(KEY)}catch(e){}clr.hidden=!v}
function ld(){try{return localStorage.getItem(KEY)||""}catch(e){return""}}
function surl(m){/* never share the sender's GPS point: use the typed area, else "near me" */
 var typed=q.value.trim();
 return"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(m+(typed?" near "+typed:" near me"))}
function wa(x){
 var t=x.t+"\n"+x.d+"\n";
 if(x.k)t+="\nAsk your ASHA:\n"+x.k.map(function(i){return"• "+i}).join("\n")+"\n";
 t+="\n"+x.a;
 (x.n||[]).forEach(function(n){t+="\nCall "+n[0]+": "+n[1]});
 t+="\n\nFind it on the map: "+surl(x.m)+"\nShared from Femcura";
 return"https://wa.me/?text="+encodeURIComponent(t)}
function url(m){
 var typed=q.value.trim();
 if(typed)return"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(m+" near "+typed);
 if(ll)return"https://www.google.com/maps/search/"+encodeURIComponent(m)+"/@"+ll[0].toFixed(5)+","+ll[1].toFixed(5)+",14z";
 return"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(m+" near me");
}
function upd(){links.forEach(function(x){x[0].href=url(x[1])});shares.forEach(function(x){x[0].href=wa(x[1])})}
T.forEach(function(x){
 var c=document.createElement("div");c.className="card "+x.c;
 c.innerHTML='<span class="ic'+(x.c==="p"?" p":"")+'"><svg aria-hidden="true"><use href="#'+x.i+'"/></svg></span><h3>'+x.t+'</h3><p>'+x.d+'</p><p class="cn-ask">'+x.a+'</p>'+(x.k?'<details class="cn-ck" open><summary>What to ask your ASHA</summary><ul>'+x.k.map(function(i){return"<li>"+i+"</li>"}).join("")+'</ul></details>':"")+'<div class="cn-act"></div>';
 var act=c.querySelector(".cn-act"),a=document.createElement("a");
 a.className="btn";a.target="_blank";a.rel="noopener noreferrer";a.textContent="Find on map";
 act.appendChild(a);links.push([a,x.m]);
 (x.n||[]).forEach(function(n){var t=document.createElement("a");t.className="btn ol";t.href="tel:"+n[0];t.title=n[1];t.textContent="Call "+n[0];act.appendChild(t)});
 var w=document.createElement("a");w.className="btn ol";w.target="_blank";w.rel="noopener noreferrer";w.textContent="Share on WhatsApp";act.appendChild(w);shares.push([w,x]);
 g.appendChild(c);
});
var saved=ld();if(saved){q.value=saved;clr.hidden=false;st.textContent="Maps will search near: "+saved}
upd();
q.addEventListener("input",function(){ll=null;upd();sv(q.value.trim());st.textContent=q.value.trim()?"Maps will search near: "+q.value.trim():"Type your area, or tap Use my location."});
clr.addEventListener("click",function(){sv("");q.value="";ll=null;upd();st.textContent="Saved area removed. Type your area, or tap Use my location."});
$("cn-gps").addEventListener("click",function(){
 if(!navigator.geolocation){st.textContent="Your browser cannot share location. Please type your area or PIN code.";return}
 st.textContent="Finding your location…";
 navigator.geolocation.getCurrentPosition(function(p){
  ll=[p.coords.latitude,p.coords.longitude];q.value="";upd();
  st.textContent="Using your current location. Tap “Find on map” on any card below."
 },function(){
  st.textContent="We could not get your location. Please allow location access, or type your area or PIN code."
 },{enableHighAccuracy:false,timeout:10000,maximumAge:300000});
});
})();
;

/* ---- script 2 ---- */
window.HHResolve=(function(){
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fd(t){try{return new Date(t).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}catch(e){return""}}
var refocus=false;
function ask(d,ref,when){
 if(!d||!ref)return null;
 var answered=d.resolved===true||d.stillNeeds===true;
 if(!answered&&when.indexOf(d.status)<0)return null;
 var w=h("div","rv"+(d.resolved?" ok":""));
 w.appendChild(h("b",null,"Was your problem solved?"));
 var l=h("label"),c=h("input");c.type="checkbox";c.checked=d.resolved===true;
 l.appendChild(c);l.appendChild(h("span",null,"Yes, my problem is solved"));w.appendChild(l);
 var m=h("p","rv-m");m.setAttribute("role","status");
 if(d.resolved)m.textContent="Thank you. You marked this as solved on "+fd(d.resolvedAt)+".";
 else if(d.stillNeeds)m.textContent="Thank you for telling us. We have told the team that you still need help. Tick the box above once you have been helped.";
 else m.textContent="Tick the box once you have got the help you needed. This tells us the work was really done.";
 w.appendChild(m);
 var er=h("p","err");er.setAttribute("role","alert");
 function save(p){refocus=true;ref.update(p).catch(function(){refocus=false;c.checked=d.resolved===true;er.textContent="Could not save. Please try again."})}
 c.addEventListener("change",function(){er.textContent="";
  if(c.checked)save({resolved:true,resolvedAt:Date.now(),stillNeeds:false,stillNeedsAt:0});
  else save({resolved:false,resolvedAt:0})});
 if(!d.resolved&&!d.stillNeeds){var n=h("button","btn ol","No, I still need help");n.type="button";
  n.addEventListener("click",function(){er.textContent="";save({resolved:false,resolvedAt:0,stillNeeds:true,stillNeedsAt:Date.now()})});w.appendChild(n)}
 w.appendChild(er);
 if(refocus){refocus=false;setTimeout(function(){if(c.isConnected)c.focus()},0)}
 return w}
function line(d,when){
 if(!d)return null;var p=h("p","rv-s");
 if(d.resolved===true){p.className="rv-s ok";p.textContent="✓ She marked this as solved on "+fd(d.resolvedAt)+"."}
 else if(d.stillNeeds===true){p.className="rv-s bad";p.textContent="⚠ She says she still needs help ("+fd(d.stillNeedsAt)+"). Please follow up."}
 else if(when.indexOf(d.status)>-1)p.textContent="Not yet confirmed as solved by her."
 else return null;
 return p}
function cnt(docs){var a=0,b=0;docs.forEach(function(s){var d=s.data();if(d.resolved===true)a++;else if(d.stillNeeds===true)b++});
 return(a?" · "+a+" confirmed solved":"")+(b?" · "+b+" still need help":"")}
return{ask:ask,line:line,cnt:cnt}})();
;

/* ---- script 3 ---- */
(function(){
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var ST={"new":"Waiting for a psychologist",scheduled:"Appointment set",completed:"Session completed","no-answer":"The psychologist could not reach you",closed:"Closed"};
var form=$("mh-form"),mine=$("mh-mine"),err=$("mh-err"),ref=null,db=null;
function off(t){$("mh-msg").textContent=t;form.querySelectorAll("input,select,textarea,button").forEach(function(d){d.disabled=true})}
if(typeof claude==="undefined"||!claude.use){off("Booking works after you sign in with Google.");return}
function showMine(d){form.hidden=true;mine.hidden=false;mine.textContent="";
 mine.appendChild(h("b",null,"Your counselling request"));mine.appendChild(h("div","pill",ST[d.status]||d.status));
 mine.appendChild(h("p",null,d.topic+" · "+d.mode+" in "+d.lang+", "+d.time));
 if(d.appt)mine.appendChild(h("p",null,"Appointment: "+d.appt));
 if(d.notes)mine.appendChild(h("p",null,"Psychologist’s note: "+d.notes));var rv=HHResolve.ask(d,ref,["completed","closed"]);if(rv)mine.appendChild(rv);
 var b=h("button","btn",d.resolved?"Start a new request":"Cancel this request");b.type="button";b.style.marginTop="14px";b.addEventListener("click",function(){ref.delete().catch(function(){})});mine.appendChild(b)}
function card(id,d){var c=h("div","req");c.appendChild(h("b",null,d.name+" · "+d.age+" years"));
 var p=h("p");var a=h("a",null,d.phone);a.href="tel:"+String(d.phone).replace(/[^\d+]/g,"");p.appendChild(a);c.appendChild(p);
 c.appendChild(h("p",null,d.topic+" · "+d.mode+" · "+d.lang+" · "+d.time));var rl=HHResolve.line(d,["completed","closed"]);if(rl)c.appendChild(rl);
 if(d.concern)c.appendChild(h("p",null,"“"+d.concern+"”"));
 var s=h("select");[["new","New"],["scheduled","Appointment set"],["completed","Completed"],["no-answer","No answer"],["closed","Closed"]].forEach(function(o){var op=h("option",null,o[1]);op.value=o[0];s.appendChild(op)});s.value=d.status||"new";s.setAttribute("aria-label","Status");c.appendChild(s);
 var ap=h("input");ap.value=d.appt||"";ap.placeholder="Appointment date and time";ap.maxLength=80;ap.setAttribute("aria-label","Appointment");ap.style.cssText="display:block;width:100%;margin-top:10px;padding:12px 14px;font:inherit;border:1.5px solid var(--line);border-radius:12px;background:var(--surf);color:inherit";c.appendChild(ap);
 var t=h("textarea");t.value=d.notes||"";t.placeholder="Note for her (next steps)";t.maxLength=500;c.appendChild(t);
 var b=h("button","btn b","Save");b.type="button";b.style.marginTop="12px";
 b.addEventListener("click",function(){db.doc("mh/"+id).update({status:s.value,appt:ap.value.trim(),notes:t.value.trim()}).then(function(){b.textContent="Saved"}).catch(function(){b.textContent="Could not save"})});
 c.appendChild(b);return c}
function desk(){$("mhd").hidden=false;var list=$("mhd-list");
 db.collection("mh").orderBy("created","desc").onSnapshot(function(q){$("mhd-n").textContent=q.size+" request"+(q.size==1?"":"s")+HHResolve.cnt(q.docs);
  if(list.contains(document.activeElement))return;list.textContent="";
  if(q.empty){list.appendChild(h("p","note","No requests yet."));return}
  q.docs.forEach(function(s){list.appendChild(card(s.id,s.data()))})},function(){list.textContent="Could not load requests."})}
$("mh-go").addEventListener("click",function(){err.textContent="";
 var ph=$("mh-phone").value.replace(/[^\d+]/g,""),dg=ph.replace(/\D/g,""),age=+$("mh-age").value;
 var d={name:$("mh-name").value.trim(),phone:ph,age:age,lang:$("mh-lang").value,topic:$("mh-topic").value,mode:$("mh-mode").value,time:$("mh-time").value,concern:$("mh-note").value.trim()};
 if(!d.name){err.textContent="Enter your name.";return}
 if(dg.length<10||dg.length>13){err.textContent="Enter a valid phone number.";return}
 if(!(age>=10&&age<=80)){err.textContent="Enter your age (10 to 80).";return}
 if(!$("mh-ok").checked){err.textContent="Please tick the box to agree.";return}
 if(!ref){err.textContent="Booking is not ready. Open this page while signed in.";return}
 d.status="new";d.appt="";d.notes="";d.created=Date.now();
 ref.set(d).catch(function(){err.textContent="Could not send. Please sign in with Google and try again."})});
(async function(){var user=null;try{db=await claude.use("db");user=await claude.use("user")}catch(e){}
 if(!db||!user){off("Please sign in with Google to use this.");return}
 var uid=await user.id();ref=db.doc("mh/"+uid);
 ref.onSnapshot(function(s){if(s.exists)showMine(s.data());else{mine.hidden=true;form.hidden=false}},function(){$("mh-msg").textContent="Could not load your request."});
 var doc=false;try{doc=await user.canEdit()}catch(e){}if(doc)desk()})();
})();
;

/* ---- script 4 ---- */
(function(){
var V=[
{n:"PCOS and periods",y:[["34syY5N5ZQA","PCOS and menstrual health"],["ABi1nCHorBY","PCOS and menstrual health"]],l:[["Patient.info: PCOS videos","https://patient.info/video/pcos-videos","Short doctor-led videos on PCOS"]]},
{n:"Breast awareness",y:[["xcg7jWrlLJ8","Breast awareness and self-examination"],["ojddACFfVa8","Breast awareness and self-examination"]],l:[["Medanta: Jaanta Hai Medanta","https://www.medanta.org/cancer-care/breast-cancer/self-care/jaanta-hai-medanta","Breast cancer self-care from Medanta"],["Max Healthcare: breast self-exam","https://www.maxhealthcare.in/videos/cancer-care-oncology/breast-self-exam-detect-changes-in-breast-at-home","How to check for changes at home"]]},
{n:"Tests and procedures",y:[["OU7fZb_sTus","Medical tests and procedures"],["Afdmh8E5K6M","Medical tests and procedures"]],l:[["Pennine Care NHS: cervical screening videos","https://www.penninecare.nhs.uk/cervical-screening-videos","What to expect at a cervical screening"],["Royal Devon NHS: cervical smear","https://videos.royaldevon.nhs.uk/cervical-smear","A step-by-step video of the test"],["NHS: what happens at cervical screening","https://www.nhs.uk/tests-and-treatments/cervical-screening/what-happens/","Plain-language guide"]]},
{n:"Pregnancy",y:[],l:[["Preeclampsia Foundation: video library","https://www.preeclampsia.org/video-library","Signs of preeclampsia and when to get help"],["MedlinePlus: anatomy video","https://www.medlineplus.gov/ency/anatomyvideos/000102.htm","Animated anatomy video"]]},
{n:"Menopause",y:[["ddzdgEUOGlk","Menopause and hormonal health"],["Pm4LLz8Yhss","Menopause and hormonal health"],["OO-1VRd6pRA","Menopause and hormonal health"],["CeTb-A6jjgw","Menopause and hormonal health"]],l:[["Menopause resources (NHS, Hampshire and Isle of Wight)","https://www.hiowpeople.nhs.uk/resources/menopause/","Videos, leaflets and guides"]]},
{n:"General women’s health",y:[],l:[["NHS: women’s health","https://www.nhs.uk/womens-health/","Overview of conditions, tests and advice"],["Patient.info: women’s health video library","https://patient.info/video/library-womens-health","Doctor-led videos on many topics"],["University of Edinburgh: animations","https://reproductive-health.ed.ac.uk/our-learning-zone/animations","Reproductive health animations"],["NHS Herefordshire and Worcestershire: women’s health videos","https://videos.herefordshireandworcestershire.icb.nhs.uk/womens-health?videoId=3525","Video library"]]}
];
var tabs=document.getElementById("vd-tabs"),pan=document.getElementById("vd-pan");
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function card(id,t){
 var c=h("div","vc"),b=h("button","vt");b.type="button";b.setAttribute("aria-label","Play video: "+t);
 var im=h("img");im.src="https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";im.alt="";im.loading="lazy";im.addEventListener("error",function(){im.hidden=true});
 b.appendChild(im);b.appendChild(h("span","pl"));
 b.addEventListener("click",function(){
  var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0";f.title=t;
  f.allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
  c.replaceChild(f,b)});
 c.appendChild(b);
 var p=h("p",null,t);var s=h("small");var a=h("a",null,"Open on YouTube");a.href="https://www.youtube.com/watch?v="+id;a.target="_blank";a.rel="noopener noreferrer";a.style.color="var(--rose)";s.appendChild(a);p.appendChild(s);c.appendChild(p);return c}
function draw(i){
 [].forEach.call(tabs.children,function(b,j){b.setAttribute("aria-selected",j===i)});
 pan.textContent="";var d=V[i];
 if(d.y.length){var g=h("div","vg");d.y.forEach(function(v){g.appendChild(card(v[0],v[1]))});pan.appendChild(g)}
 if(d.l.length){var l=h("div","vl");d.l.forEach(function(x){var a=h("a",null,x[0]);a.href=x[1];a.target="_blank";a.rel="noopener noreferrer";a.appendChild(h("small",null,x[2]));l.appendChild(a)});pan.appendChild(l)}
}
V.forEach(function(d,i){var b=h("button",null,d.n);b.type="button";b.setAttribute("role","tab");b.addEventListener("click",function(){draw(i)});tabs.appendChild(b)});
draw(0);
})();
;

/* ---- script 5 ---- */
(function(){
var D={
p:[["Heavy bleeding from the vagina",2],["Fits (convulsions) or fainting",2],["Severe headache with blurred vision or seeing spots",2],["Severe pain in the belly",2],["Water breaks, or fluid leaks, before labour pains start",2],["The baby moves much less than usual, or not at all",2],["Trouble breathing or chest pain",2],["Thoughts of harming myself",2,1],["Fever",1],["Sudden swelling of the face, hands or feet",1],["Vomiting so much that I cannot keep food or water down",1],["Burning or pain when passing urine",1],["Feeling very weak, pale or dizzy",1]],
m:[["Soaking a pad in an hour, or bleeding that is getting heavier",2],["Fits (convulsions) or fainting",2],["Trouble breathing or chest pain",2],["Severe headache with blurred vision",2],["Thoughts of harming myself or my baby",2,1],["Fever or chills",1],["Foul-smelling discharge from the vagina",1],["Pain, redness or swelling in one leg",1],["Hard, red, painful breast with fever",1],["Stitches or a wound that is red, swollen or leaking",1],["Feeling very sad, hopeless or unable to cope for more than 2 weeks",1,1]],
n:[["Not feeding, or very sleepy and hard to wake",2],["Fast or difficult breathing",2],["Fits (convulsions)",2],["Blue lips or skin, or very pale",2],["Fever, or the body feels cold",2],["Yellow skin or eyes in the first 24 hours of life",2],["Yellow skin or eyes after the first day",1],["Red, swollen or pus-filled cord stump",1],["Feeding less than usual",1],["Loose, watery stools",1]]};
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function link(c,t,href,call){var a=h("a","btn"+(call?"":" ol"),t);a.href=href;return a}
var who=$("sg-who"),list=$("sg-list"),out=$("sg-out");
function draw(){
 list.textContent="";out.hidden=true;
 D[who.value].forEach(function(x,i){
  var l=h("label"),c=h("input");c.type="checkbox";c.value=i;l.appendChild(c);l.appendChild(h("span",null,x[0]));list.appendChild(l)})}
function result(){
 var rows=D[who.value],e=[],s=[],mh=false;
 list.querySelectorAll("input:checked").forEach(function(c){var r=rows[+c.value];(r[1]===2?e:s).push(r[0]);if(r[2])mh=true});
 out.textContent="";out.hidden=false;
 var act=h("div","sg-act");
 if(e.length){
  out.className="sg-out e";
  out.appendChild(h("h3",null,"Go to the nearest hospital now"));
  out.appendChild(h("p",null,"What you ticked can be dangerous for "+(who.value==="n"?"the baby":who.value==="p"?"you and the baby":"you")+". Do not wait for it to get better."));
  var u=h("ul");u.style.cssText="margin:0 0 8px;padding-left:20px";e.concat(s).forEach(function(t){u.appendChild(h("li",null,t))});out.appendChild(u);
  out.appendChild(h("p",null,"Call 108 for an ambulance. In many states 102 is a free ambulance for mothers and babies. Take your Mother and Child Protection (MCP) card and any reports, and go with a family member."));
  act.appendChild(link(0,"Call 108","tel:108",1));act.appendChild(link(0,"Call 102","tel:102",1));
  if(mh){act.appendChild(link(0,"Call Tele-MANAS 14416","tel:14416",1));act.appendChild(link(0,"Call 112","tel:112",1))}
  act.appendChild(link(0,"Find a hospital near me","#centers"));
  if(mh)out.insertBefore(h("p",null,"If you are thinking of harming yourself or your baby, stay with someone you trust and call Tele-MANAS (free, 24 hours) or 112 now."),act);
 }else if(s.length){
  out.className="sg-out s";
  out.appendChild(h("h3",null,"See a doctor or health centre today"));
  out.appendChild(h("p",null,"These signs need to be checked soon. Do not wait for them to go away. Go to your nearest health centre or hospital, or tell your ASHA or ANM today."));
  var u2=h("ul");u2.style.cssText="margin:0 0 8px;padding-left:20px";s.forEach(function(t){u2.appendChild(h("li",null,t))});out.appendChild(u2);
  out.appendChild(h("p",null,"If it gets worse, or you also have any danger sign above, go to hospital or call 108 right away."));
  act.appendChild(link(0,"Book a free doctor call","#medical",1));act.appendChild(link(0,"Find a centre near me","#centers"));act.appendChild(link(0,"Call 108","tel:108"));
  if(mh)act.appendChild(link(0,"Call Tele-MANAS 14416","tel:14416"));
 }else{
  out.className="sg-out n";
  out.appendChild(h("h3",null,"No danger signs ticked"));
  out.appendChild(h("p",null,"That is good to hear. Keep going to all your check-ups and keep your MCP card with you. If you feel something is wrong, get help even if it is not on this list."));
  act.appendChild(link(0,"Book a free doctor call","#medical"));
 }
 out.appendChild(act);out.scrollIntoView({behavior:"smooth",block:"nearest"})}
who.addEventListener("change",draw);$("sg-go").addEventListener("click",result);$("sg-clear").addEventListener("click",draw);
draw();
})();
;

/* ---- script 6 ---- */
(function(){
var D=864e5;
function $(i){return document.getElementById(i)}
function pd(s){var a=s.split("-");return new Date(+a[0],+a[1]-1,+a[2])}
function add(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
function diff(a,b){return Math.round((b-a)/D)}
function fm(d){return d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}
function fs(d){return d.toLocaleDateString("en-IN",{day:"numeric",month:"short"})}
function now(){var t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate())}
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
function stat(l,v,h){return '<div class="stat'+(h?' hl':'')+'"><span>'+l+'</span><b>'+v+'</b></div>'}

function cyc(){
 var e=$("c-err"),o=$("c-out");e.textContent="";
 var v=$("c-lmp").value,cl=+$("c-len").value,pl=+$("c-per").value,lp=+$("c-lut").value;
 if(!v){e.textContent="Pick the first day of your last period.";return}
 if(!(cl>=20&&cl<=45)){e.textContent="Cycle length should be between 20 and 45 days.";return}
 if(!(pl>=1&&pl<=10)){e.textContent="Period length should be between 1 and 10 days.";return}
 if(!(lp>=10&&lp<=16)){e.textContent="Luteal phase should be between 10 and 16 days.";return}
 if(cl-lp<=pl){e.textContent="Your period length and luteal phase leave no room for ovulation. Check the numbers.";return}
 var l=pd(v),t=now(),s=diff(l,t);
 if(s<0){e.textContent="That date is in the future. Pick the day your last period began.";return}
 save("hh-c",[v,cl,pl,lp].join(","));
 var n=Math.floor(s/cl),st=add(l,n*cl),day=s-n*cl+1,next=add(st,cl),ov=add(st,cl-lp),ovd=cl-lp+1;
 var fd=Math.max(pl+1,ovd-5),f0=add(st,fd-1);
 var ph=day<=pl?"Menstruation":day<fd?"Follicular phase":day<=ovd?"Fertile window":"Luteal phase";
 var seg=[[pl,"#c93a74"],[fd-1-pl,"#f4b6cf"],[ovd-fd+1,"#0f766e"],[cl-ovd,"#8fd3cb"]],bar="";
 seg.forEach(function(x){bar+='<i style="width:'+(x[0]/cl*100)+'%;background:'+x[1]+'"></i>'});
 var left=diff(t,next),late="";
 if(left<0)late="Your period may be late by "+(-left)+" day"+(left==-1?"":"s")+".";
 var h=stat("Next period expected",fm(next)+'<small style="font:500 14px Plus Jakarta Sans;display:block;color:var(--mute)">'+(left>=0?(left==0?"today":"in "+left+" day"+(left==1?"":"s")):late)+'</small>',1)
 +stat("Likely ovulation",fm(ov))+stat("Fertile window",fs(f0)+" – "+fs(ov))+stat("Today","Day "+day+" · "+ph);
 h='<div class="stats">'+h+'</div><b>Your cycle at a glance (day 1 to day '+cl+')</b><div class="pbar" role="img" aria-label="Cycle phases">'+bar+'</div>'
 +'<p class="lg"><span><u style="background:#c93a74"></u>Period</span><span><u style="background:#f4b6cf"></u>Follicular</span><span><u style="background:#0f766e"></u>Fertile window</span><span><u style="background:#8fd3cb"></u>Luteal</span></p>'
 +'<h3>Next three periods</h3><ul><li>'+fs(next)+'</li><li>'+fs(add(next,cl))+'</li><li>'+fs(add(next,2*cl))+'</li></ul>'
 +'<p class="note">Ovulation is estimated as your next period minus the luteal phase. The fertile window is the 5 days before ovulation plus ovulation day. These are estimates, not exact dates. Do not use this to prevent pregnancy.</p>'
 +'<div class="warn"><b>Talk to a doctor if:</b><ul><li>Your cycles are shorter than 21 or longer than 35 days, or very irregular</li><li>Bleeding is very heavy (soaking a pad every hour) or lasts more than 7 days</li><li>You miss 3 periods in a row and are not pregnant</li><li>You have severe pain during periods</li></ul></div>';
 o.innerHTML=h;
}

var MS=[[4,"Conception and implantation. A missed period is often the first sign. Start folic acid if your doctor advises it."],
[8,"The baby’s heart begins to beat. Nausea, tiredness and tender breasts are common. Book your first antenatal visit."],
[12,"Major organs are forming. A first-trimester scan can confirm your due date. Small, frequent meals can ease nausea."],
[16,"Second trimester: energy often returns. Take iron and calcium as prescribed and keep up antenatal checkups."],
[20,"You may feel first flutters. An anomaly scan is usually done around 18–22 weeks."],
[24,"The baby responds to sound, so talk or sing to them. Ask your doctor about blood sugar and anaemia tests."],
[28,"Growth is steady and movements are stronger. Watch for swelling of the face or hands and report it."],
[32,"Third trimester: the baby’s kicks become regular. Start counting movements daily."],
[36,"The baby gains weight quickly. Plan your hospital, transport and an emergency contact."],
[40,"Full term from week 37. Pack your hospital bag and know the signs of labour."],
[44,"You are past your estimated due date. Contact your doctor or hospital for advice."]];

function preg(){
 var e=$("p-err"),o=$("p-out");e.textContent="";
 var v=$("p-lmp").value,cl=+$("p-len").value,cm=$("p-mode").value==="c";
 if(!v){e.textContent=cm?"Pick the date of physical relations.":"Pick the first day of your last period.";return}
 if(!cm&&!(cl>=21&&cl<=45)){e.textContent="Cycle length should be between 21 and 45 days.";return}
 var l=pd(v),a=cm?0:cl-28,cl0=cm?add(l,-14):add(l,a),t=now(),d=diff(cl0,t);
 if(d<0){e.textContent=cm?"That date is in the future. Pick the day you had physical relations.":"That date is in the future. Pick the day your last period began.";return}
 if(d>301){e.textContent="That is more than 43 weeks ago. Please check the date or ask your doctor.";return}
 save("hh-p",v+","+cl+","+(cm?"c":"l"));
 var w=Math.floor(d/7),r=d%7,tri=w<14?1:w<28?2:3,edd=add(cl0,280),left=diff(t,edd),m="";
 for(var i=0;i<MS.length;i++){if(w<=MS[i][0]){m=MS[i][1];break}}
 if(!m)m=MS[MS.length-1][1];
 var pct=Math.min(100,d/280*100).toFixed(0);
 var h='<div class="stats">'+stat("Estimated due date",fm(edd),1)+stat("You are",w+" weeks "+r+" day"+(r==1?"":"s"))+stat("Trimester",["","First","Second","Third"][tri])
 +stat("Time to go",left>=0?Math.floor(left/7)+" weeks "+left%7+" days":"Past due date")+'</div>'
 +'<b>Progress: '+pct+'% of 40 weeks</b><div class="track" role="img" aria-label="'+pct+' percent of pregnancy"><i style="width:'+pct+'%"></i></div>'
 +'<div class="warn" style="border-color:#0f766e;background:var(--blue-l)"><b>This week (week '+(w+1)+')</b>'+m+'</div>'
 +'<h3>Key dates</h3><ul><li>First trimester ends: '+fm(add(cl0,98))+'</li><li>Third trimester begins (week 28): '+fm(add(cl0,196))+'</li><li>Full term (week 37): '+fm(add(cl0,259))+'</li><li>Due date (week 40): '+fm(edd)+'</li></ul>'
 +'<div class="warn"><b>Go to a hospital or call 108 right away if you have:</b><ul><li>Heavy vaginal bleeding or leaking fluid</li><li>Severe headache, blurred vision or fits</li><li>Severe belly pain, or fever with chills</li><li>The baby moving much less than usual</li><li>Swelling of the face or hands with dizziness</li></ul></div>'
 +'<p class="note">'+(cm?'Your due date is an estimate counted 266 days from the day of physical relations. Sperm can live for up to 5 days, so the true day of conception may differ a little. ':'Your due date is an estimate using your last period (280 days, adjusted for your cycle length). ')+'An early ultrasound is the most accurate dating method, and only your doctor can confirm your due date.</p>';
 o.innerHTML=h;
}

$("c-go").addEventListener("click",cyc);
function pm(){var c=$("p-mode").value==="c";
 $("p-ll").textContent=c?"Date of physical relations":"First day of your last period";
 $("p-lh").textContent=c?"The day the couple had physical relations that led to this pregnancy. If there were several days, pick the most likely one.":"Day 1 of your most recent period before pregnancy.";
 $("p-cl").style.display=c?"none":""}
$("p-mode").addEventListener("change",pm);
$("p-go").addEventListener("click",preg);
var a=load("hh-c");if(a){a=a.split(",");$("c-lmp").value=a[0];$("c-len").value=a[1];$("c-per").value=a[2];$("c-lut").value=a[3];cyc()}
var b=load("hh-p");if(b){b=b.split(",");$("p-lmp").value=b[0];$("p-len").value=b[1];if(b[2])$("p-mode").value=b[2];pm();preg()}
})();
;

/* ---- script 7 ---- */
(function(){
var P=["about","library","partner","login","patient","founder","doctor","ngo","join","voice","lifecycle","cycle","pregnancy","medical","mental","centers","vault","guide","family","aid","tech","impact","vision"],H=["foryou","app","problem"],all=P.concat(H,["signs","book","schemes","schemelist","programs","aidreq","nutrition","teens"]),last="";
function route(){
 var h=location.hash.slice(1),p=P.indexOf(h)>-1?h:(h==="care"||h==="book")?"medical":(h==="schemes"||h==="schemelist"||h==="aidreq")?"aid":h==="signs"?"guide":"home",show=p==="home"?H:p==="medical"?["medical","book"]:p==="aid"?["aid","schemes","schemelist","programs","aidreq"]:p==="guide"?["guide","nutrition","teens","signs"]:[p];
 all.forEach(function(id){var e=document.getElementById(id);if(e)e.hidden=show.indexOf(id)<0});
 document.querySelector(".hero").hidden=p!=="home";
 var ws=document.querySelector(".wstats");if(ws)ws.hidden=p!=="home";
 document.getElementById("back").hidden=p==="home";
 document.querySelectorAll("nav a").forEach(function(a){var on=a.getAttribute("href")==="#"+p;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 if(p!==last){window.scrollTo(0,0);last=p}
 if(h==="signs"){var sg=document.getElementById("signs");if(sg)setTimeout(function(){sg.scrollIntoView()},60)}
}
document.querySelector("nav b").addEventListener("click",function(){location.hash="home"});
window.addEventListener("hashchange",route);route();
var abc=document.getElementById("ab-contact");if(abc)abc.addEventListener("click",function(){var f=document.getElementById("ft-contact");if(f)f.click()});
})();
;

/* ---- script 8 ---- */
(function(){
var CONDS=["No concern found","Irregular periods","Painful or heavy periods","PCOS suspected","Anaemia","High blood pressure","Gestational diabetes","Postpartum depression","Breastfeeding problem","High risk: go to hospital","Needs follow-up call"];
var ST={"new":"Waiting for a doctor to call","called":"A doctor has called you","no-answer":"The doctor could not reach you","closed":"Closed"};
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var form=$("bk-form"),mine=$("bk-mine"),err=$("bk-err"),ref=null,db=null;
function off(t){$("bk-msg").textContent=t;form.querySelectorAll("input,select,textarea,button").forEach(function(d){d.disabled=true})}
if(typeof claude==="undefined"||!claude.use){off("Booking works after you sign in with Google.");return}

function showMine(d){
 form.hidden=true;mine.hidden=false;mine.textContent="";
 mine.appendChild(h("b",null,"Your request"));
 mine.appendChild(h("div","pill",ST[d.status]||d.status));
 mine.appendChild(h("p",null,d.stage+" · call in "+d.lang+", "+d.time));
 if(d.conditions&&d.conditions.length){mine.appendChild(h("p",null,"The doctor selected:"));var u=h("ul");d.conditions.forEach(function(c){u.appendChild(h("li",null,c))});mine.appendChild(u)}
 if(d.notes)mine.appendChild(h("p",null,"Doctor’s notes: "+d.notes));var rv=HHResolve.ask(d,ref,["called","closed"]);if(rv)mine.appendChild(rv);
 var b=h("button","btn",d.resolved?"Start a new request":"Cancel this request");b.type="button";b.style.marginTop="14px";
 b.addEventListener("click",function(){ref.delete().catch(function(){})});
 mine.appendChild(b);
}

function card(id,d){
 var c=h("div","req");
 c.appendChild(h("b",null,d.name+" · "+d.age+" years"));
 var p=h("p");var a=h("a",null,d.phone);a.href="tel:"+String(d.phone).replace(/[^\d+]/g,"");p.appendChild(a);c.appendChild(p);
 c.appendChild(h("p",null,d.stage+" · "+d.lang+" · "+d.time));var rl=HHResolve.line(d,["called","closed"]);if(rl)c.appendChild(rl);
 if(d.concern)c.appendChild(h("p",null,"“"+d.concern+"”"));
 var ch=h("div","chips");
 CONDS.forEach(function(n){var l=h("label");var i=h("input");i.type="checkbox";i.value=n;i.checked=(d.conditions||[]).indexOf(n)>-1;l.appendChild(i);l.appendChild(h("span",null,n));ch.appendChild(l)});
 c.appendChild(ch);
 var s=h("select");[["new","New"],["called","Called"],["no-answer","No answer"],["closed","Closed"]].forEach(function(o){var op=h("option",null,o[1]);op.value=o[0];s.appendChild(op)});s.value=d.status||"new";s.setAttribute("aria-label","Status");c.appendChild(s);
 var t=h("textarea");t.value=d.notes||"";t.placeholder="Notes and next steps for her";t.maxLength=600;c.appendChild(t);
 var b=h("button","btn b","Save");b.type="button";b.style.marginTop="12px";
 b.addEventListener("click",function(){
  var sel=[];ch.querySelectorAll("input:checked").forEach(function(i){sel.push(i.value)});
  db.doc("requests/"+id).update({status:s.value,conditions:sel,notes:t.value.trim(),calledAt:Date.now()}).then(function(){b.textContent="Saved"}).catch(function(){b.textContent="Could not save"});
 });
 c.appendChild(b);docAsk(id,d,c);return c;
}

var DT=["Ultrasound scan","Blood or urine test","Prescription","Antenatal (MCP) card","Vaccination record","Other"],askOpen={};
function fdt(t){return new Date(t).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
function okU(u){return typeof u==="string"&&(u.indexOf("/_blob/")===0||u.indexOf("https://")===0)}
function gv(v){return v===""||v==null?"not given":v}
function profD(p){var a=[];
 if(p.lmp){var l=new Date(p.lmp+"T00:00:00");a.push("Last period began "+fdt(l)+". Due about "+fdt(l.getTime()+280*864e5)+".")}
 a.push("Earlier pregnancies: "+gv(p.prev)+". Children living: "+gv(p.live)+".");
 a.push("Miscarriages: "+gv(p.miss)+". Abortions: "+gv(p.abort)+". Stillbirths: "+gv(p.still)+".");
 if(p.deliv)a.push("Earlier deliveries: "+p.deliv+".");
 a.push("Blood group: "+(p.blood||"not given")+".");
 a.push("Conditions: "+((p.conds&&p.conds.length)?p.conds.join(", "):"none ticked")+".");
 if(p.other)a.push("Other conditions: "+p.other);
 if(p.allergy)a.push("Allergies: "+p.allergy);if(p.meds)a.push("Medicines: "+p.meds);
 if(p.ec||p.ecp)a.push("Emergency contact: "+(p.ec||"")+" "+(p.ecp||""));if(p.notes)a.push("Notes: "+p.notes);
 return a}
/* Ask the patient for documents from her vault. She chooses what to share and until which date. */
function docAsk(id,d,c){
 var q=d.docAsk||null,box=h("div");
 box.style.cssText="margin:18px 0 6px;padding:14px 16px;border-radius:14px;background:var(--blue-l)";
 function put(x,b,fail){return db.doc("requests/"+id).update({docAsk:x}).catch(function(){if(b)b.textContent=fail||"Could not save"})}
 function btn(t,cls,fn){var b=h("button","btn "+cls,t);b.type="button";b.style.cssText="margin:10px 10px 0 0";b.addEventListener("click",fn);return b}
 function draw(){
  box.textContent="";box.appendChild(h("b",null,"Documents from her vault"));
  var live=q&&q.status==="approved"&&q.expires>Date.now();
  if(q&&q.status==="pending"){
   box.appendChild(h("p",null,"Asked on "+fdt(q.asked)+": “"+(q.needs||(q.types||[]).join(", "))+"”. Waiting for her to choose."));
   box.appendChild(btn("Withdraw request","ol",function(){put(null,this)}));return}
  if(live){
   box.appendChild(h("p",null,"She shared these with you. You can view them until "+fdt(q.expires)+"."));
   var u=h("ul");u.style.cssText="margin:8px 0;padding-left:20px";
   (q.items||[]).forEach(function(i){var li=h("li");if(okU(i.url)){var a=h("a",null,i.title);a.href=i.url;a.target="_blank";a.rel="noopener";li.appendChild(a);li.appendChild(document.createTextNode(" ("+i.type+")"))}else li.textContent=i.title+" ("+i.type+")";u.appendChild(li)});
   if((q.items||[]).length)box.appendChild(u);
   if(q.profileData){var pb=h("div");pb.style.cssText="margin:10px 0;padding:12px 14px;border-radius:12px;background:#fff";pb.appendChild(h("b",null,"Health profile"));profD(q.profileData).forEach(function(x){pb.appendChild(h("p",null,x))});box.appendChild(pb)}
   box.appendChild(btn("Done, close this","ol",function(){put(null,this)}));return}
  if(q){
   var t=q.status==="declined"?"She declined this request.":q.status==="ended"?"She stopped sharing.":"Access ended on "+fdt(q.expires)+".";
   box.appendChild(h("p",null,t))}
  if(!askOpen[id]){
   box.appendChild(btn(q?"Ask again":"Ask for documents","b",function(){askOpen[id]=true;draw()}));
   if(q)box.appendChild(btn("Clear","ol",function(){put(null,this)}));return}
  box.appendChild(h("p",null,"Write which documents you need. She will see this in her document vault and can approve or decline."));
  var m=h("textarea");m.maxLength=400;m.placeholder="For example: latest ultrasound report and blood test results";m.setAttribute("aria-label","Documents you need");box.appendChild(m);
  var e=h("p","err");e.setAttribute("role","alert");
  box.appendChild(btn("Send request","b",function(){
   var t=m.value.trim();
   if(!t){e.textContent="Write which documents you need.";return}
   askOpen[id]=false;put({needs:t,types:[],profile:false,message:"",status:"pending",asked:Date.now(),items:[],profileData:null,expires:0,responded:0},e,"Could not send")}));
  box.appendChild(btn("Cancel","ol",function(){askOpen[id]=false;draw()}));box.appendChild(e)}
 draw();c.appendChild(box)}

function desk(){
 $("dr").hidden=false;var list=$("dr-list");
 db.collection("requests").orderBy("created","desc").onSnapshot(function(q){
  $("dr-n").textContent=q.size+" request"+(q.size==1?"":"s")+HHResolve.cnt(q.docs);
  if(list.contains(document.activeElement))return;
  list.textContent="";
  if(q.empty){list.appendChild(h("p","note","No requests yet."));return}
  q.docs.forEach(function(s){list.appendChild(card(s.id,s.data()))});
 },function(){list.textContent="Could not load requests."});
}

$("bk-go").addEventListener("click",function(){
 err.textContent="";
 var ph=$("bk-phone").value.replace(/[^\d+]/g,""),dg=ph.replace(/\D/g,""),age=+$("bk-age").value;
 var d={name:$("bk-name").value.trim(),phone:ph,age:age,lang:$("bk-lang").value,stage:$("bk-stage").value,time:$("bk-time").value,concern:$("bk-note").value.trim()};
 if(!d.name){err.textContent="Enter your name.";return}
 if(dg.length<10||dg.length>13){err.textContent="Enter a valid phone number.";return}
 if(!(age>=10&&age<=60)){err.textContent="Enter your age (10 to 60).";return}
 if(!$("bk-ok").checked){err.textContent="Please tick the box to agree.";return}
 if(!ref){err.textContent="Booking is not ready. Open this page while signed in.";return}
 d.status="new";d.conditions=[];d.notes="";d.created=Date.now();
 ref.set(d).catch(function(){err.textContent="Could not send. Please sign in with Google and try again."});
});

(async function(){
 var user=null;
 try{db=await claude.use("db");user=await claude.use("user")}catch(e){}
 if(!db||!user){off("Please sign in with Google to use this.");return}
 var uid=await user.id();
 ref=db.doc("requests/"+uid);
 ref.onSnapshot(function(s){if(s.exists)showMine(s.data());else{mine.hidden=true;form.hidden=false}},function(){$("bk-msg").textContent="Could not load your request."});
 var doc=false;try{doc=await user.canEdit()}catch(e){}
 if(doc)desk();
})();
})();
;

/* ---- script 9 ---- */
(function(){
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function li(a){return "<ul>"+a.map(function(x){return "<li>"+x+"</li>"}).join("")+"</ul>"}
$("sc-go").addEventListener("click",function(){
 var age=$("sc-age").value,ch=$("sc-ch").value,pl=$("sc-pl").value,dl=$("sc-dl").value,s=[],x="";
 if(age==="u")s.push("<b>PMMVY</b> is for women aged 19 or older, so you may not qualify yet. Ask your ASHA or Anganwadi worker about other support.");
 else if(pl==="y")s.push("<b>PMMVY</b> is not given to women who already get paid maternity leave.");
 else if(ch==="1")s.push("<b>PMMVY: ₹5,000</b> for your first living child, in two instalments. ₹3,000 after pregnancy registration and an antenatal check-up. ₹2,000 after the birth is registered and the baby has the first vaccines (by 14 weeks).");
 else if(ch==="2")s.push("<b>PMMVY: ₹6,000</b> in one instalment, only if your second child is a girl. It is paid after the birth is registered and the baby has her vaccines (by 14 weeks).");
 else s.push("<b>PMMVY</b> covers the first child, and the second child if she is a girl. It does not cover a third child or later.");
 if(dl==="g")s.push("<b>JSY</b> gives cash support for delivering in a government or accredited hospital. For a first child, PMMVY and JSY together are meant to average about ₹6,000. The JSY amount differs by state and by rural or urban area.");
 else if(dl==="o")s.push("<b>JSY</b> needs delivery in a government or accredited hospital. Delivering there also keeps you and your baby safer if something goes wrong.");
 else s.push("<b>JSY</b> needs delivery in a government or accredited hospital. Ask your ASHA which hospital is near you.");
 x='<div class="stats" style="grid-template-columns:1fr"><div class="stat hl"><span>Benefits you may get</span>'+li(s)+'</div></div>'
 +'<h3>Keep these ready</h3>'+li(["Aadhaar card","A bank or post office account linked to Aadhaar","Mother and Child Protection (MCP) card and your pregnancy registration","Your phone number"])
 +'<h3>Where to apply</h3>'+li(["Your nearest Anganwadi centre or government health facility","Your ASHA or Anganwadi worker can fill the form with you","You can apply up to 270 days after the birth"])
 +'<p class="note">This is a guide, not an official decision. Rules and amounts can change and differ by state, so confirm with your ASHA, Anganwadi worker or the official myScheme portal.</p>';
 $("sc-out").innerHTML=x;
});

var form=$("ar-form"),mine=$("ar-mine"),err=$("ar-err"),ref=null,db=null;
var ST={"new":"Waiting for an NGO partner","matched":"An NGO partner is arranging help","delivered":"Help delivered","closed":"Closed"};
function off(t){$("ar-msg").textContent=t;form.querySelectorAll("input,button").forEach(function(d){d.disabled=true})}
if(typeof claude==="undefined"||!claude.use){off("Help requests work after you sign in with Google.");return}
function showMine(d){
 form.hidden=true;mine.hidden=false;mine.textContent="";
 mine.appendChild(h("b",null,"Your help request"));mine.appendChild(h("div","pill",ST[d.status]||d.status));
 mine.appendChild(h("p",null,(d.items||[]).join(", ")));
 if(d.notes)mine.appendChild(h("p",null,"NGO note: "+d.notes));var rv=HHResolve.ask(d,ref,["delivered","closed"]);if(rv)mine.appendChild(rv);
 var b=h("button","btn",d.resolved?"Start a new request":"Cancel this request");b.type="button";b.style.marginTop="14px";
 b.addEventListener("click",function(){ref.delete().catch(function(){})});mine.appendChild(b);
}
function card(id,d){
 var c=h("div","req");c.appendChild(h("b",null,d.name));
 var p=h("p");var a=h("a",null,d.phone);a.href="tel:"+String(d.phone).replace(/[^\d+]/g,"");p.appendChild(a);c.appendChild(p);
 c.appendChild(h("p",null,d.place));c.appendChild(h("p",null,"Needs: "+(d.items||[]).join(", ")));var rl=HHResolve.line(d,["delivered","closed"]);if(rl)c.appendChild(rl);
 var s=h("select");[["new","New"],["matched","Matched to partner"],["delivered","Delivered"],["closed","Closed"]].forEach(function(o){var op=h("option",null,o[1]);op.value=o[0];s.appendChild(op)});s.value=d.status||"new";s.setAttribute("aria-label","Status");c.appendChild(s);
 var t=h("textarea");t.value=d.notes||"";t.placeholder="Note for her (what will be delivered, when)";t.maxLength=400;c.appendChild(t);
 var b=h("button","btn b","Save");b.type="button";b.style.marginTop="12px";
 b.addEventListener("click",function(){db.doc("aid/"+id).update({status:s.value,notes:t.value.trim()}).then(function(){b.textContent="Saved"}).catch(function(){b.textContent="Could not save"})});
 c.appendChild(b);return c;
}
function desk(){
 $("ng").hidden=false;var list=$("ng-list");
 db.collection("aid").orderBy("created","desc").onSnapshot(function(q){
  $("ng-n").textContent=q.size+" request"+(q.size==1?"":"s")+HHResolve.cnt(q.docs);
  if(list.contains(document.activeElement))return;
  list.textContent="";
  if(q.empty){list.appendChild(h("p","note","No requests yet."));return}
  q.docs.forEach(function(s){list.appendChild(card(s.id,s.data()))});
 },function(){list.textContent="Could not load requests."});
}
$("ar-go").addEventListener("click",function(){
 err.textContent="";
 var ph=$("ar-phone").value.replace(/[^\d+]/g,""),dg=ph.replace(/\D/g,""),it=[];
 $("ar-items").querySelectorAll("input:checked").forEach(function(i){it.push(i.value)});
 var d={name:$("ar-name").value.trim(),phone:ph,place:$("ar-place").value.trim(),items:it};
 if(!d.name){err.textContent="Enter your name.";return}
 if(dg.length<10||dg.length>13){err.textContent="Enter a valid phone number.";return}
 if(!d.place){err.textContent="Enter your village or town and district.";return}
 if(!it.length){err.textContent="Choose at least one kind of help.";return}
 if(!$("ar-ok").checked){err.textContent="Please tick the box to agree.";return}
 if(!ref){err.textContent="Requests are not ready. Open this page while signed in.";return}
 d.status="new";d.notes="";d.created=Date.now();
 ref.set(d).catch(function(){err.textContent="Could not send. Please sign in with Google and try again."});
});
(async function(){
 var user=null;
 try{db=await claude.use("db");user=await claude.use("user")}catch(e){}
 if(!db||!user){off("Please sign in with Google to ask for help.");return}
 var uid=await user.id();ref=db.doc("aid/"+uid);
 ref.onSnapshot(function(s){if(s.exists)showMine(s.data());else{mine.hidden=true;form.hidden=false}},function(){$("ar-msg").textContent="Could not load your request."});
 var doc=false;try{doc=await user.canEdit()}catch(e){}
 if(doc)desk();
})();
})();
;

/* ---- script 10 ---- */
(function(){
var Q=["Little interest or pleasure in doing things","Feeling down, sad or hopeless","Trouble falling or staying asleep, or sleeping too much","Feeling tired or having little energy","Poor appetite or eating too much","Feeling bad about yourself, or that you have let your family down","Trouble concentrating on things","Moving or speaking so slowly that others notice, or feeling restless","Thoughts that you would be better off dead, or of hurting yourself"];
var O=["Not at all","Several days","More than half the days","Nearly every day"];
var L=[[4,"Few signs of low mood","You may be doing okay right now. Keep resting, eating well and talking to people you trust. Check in again if things change."],[9,"Mild low mood","You have some signs of low mood. Small steps and support can help. If it lasts more than 2 weeks, talk to a doctor."],[14,"Moderate low mood","Your answers suggest moderate low mood. Please talk to a doctor or counsellor soon. It is common and treatable."],[27,"Significant low mood","Your answers suggest significant low mood. Please speak to a doctor or counsellor as soon as you can. You do not have to cope alone."]];
var box=document.getElementById("mc-q"),wiz=document.getElementById("mc-wiz"),done=document.getElementById("mc-done"),out=document.getElementById("mc-out"),err=document.getElementById("mc-err"),nx=document.getElementById("mc-go"),bk=document.getElementById("mc-back"),st=document.getElementById("mc-step"),fl=document.getElementById("mc-fill"),bar=document.getElementById("mc-bar");
var intro=out.innerHTML,ans=[],cur=0,N=Q.length,pend=false;
function draw(focus){
 err.textContent="";box.innerHTML="";
 var f=document.createElement("fieldset");f.className="q";
 var l=document.createElement("legend");l.textContent=Q[cur];l.tabIndex=-1;f.appendChild(l);
 O.forEach(function(o,v){var lb=document.createElement("label");var r=document.createElement("input");r.type="radio";r.name="mc";r.value=v;if(ans[cur]===v)r.checked=true;lb.appendChild(r);lb.appendChild(document.createTextNode(o));f.appendChild(lb)});
 box.appendChild(f);
 st.textContent="Question "+(cur+1)+" of "+N;
 fl.style.width=((cur+1)/N*100)+"%";
 bar.setAttribute("aria-valuenow",cur+1);
 bk.hidden=cur===0;
 nx.textContent=cur===N-1?"See my result":"Next";
 nx.disabled=ans[cur]===undefined;
 if(focus)l.focus();
}
function finish(){
 var s=0,q9=ans[N-1];for(var i=0;i<N;i++)s+=ans[i];
 var lv=L[0];for(var j=0;j<L.length;j++){if(s<=L[j][0]){lv=L[j];break}}
 var h='<div class="stats" style="grid-template-columns:1fr"><div class="stat hl"><span>Your score</span><b>'+s+' of 27: '+lv[1]+'</b></div></div><p>'+lv[2]+'</p>';
 if(q9>0)h+='<div class="warn"><b>You are not alone, and help is available right now.</b>You said you have had thoughts of being better off dead or of hurting yourself. Please call <a href="tel:14416">Tele-MANAS 14416</a> (free, 24 hours) or 112 if you are in danger. Tell someone near you how you feel and stay with them.</div>';
 if(s>=10||q9>0)h+='<a class="btn lnk" href="#medical">Book a free doctor call</a>';
 h+='<a class="btn b lnk" href="tel:14416">Call Tele-MANAS 14416</a><p class="note">Your answers are not saved or sent anywhere.</p>';
 out.innerHTML=h;wiz.hidden=true;done.hidden=false;
 out.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function next(focus){if(ans[cur]===undefined)return;if(cur<N-1){cur++;draw(focus)}else finish()}
box.addEventListener("change",function(e){if(e.target.name!=="mc")return;ans[cur]=+e.target.value;nx.disabled=false;err.textContent=""});
box.addEventListener("click",function(e){
 if(!e.target.closest("label")||e.detail<1||cur>=N-1||pend)return;
 pend=true;setTimeout(function(){pend=false;if(ans[cur]!==undefined)next(true)},300);
});
nx.addEventListener("click",function(){if(ans[cur]===undefined){err.textContent="Please choose an answer.";return}next(true)});
bk.addEventListener("click",function(){if(cur>0){cur--;draw(true)}});
document.getElementById("mc-edit").addEventListener("click",function(){out.innerHTML=intro;done.hidden=true;wiz.hidden=false;cur=N-1;draw(true)});
document.getElementById("mc-again").addEventListener("click",function(){ans=[];cur=0;out.innerHTML=intro;done.hidden=true;wiz.hidden=false;draw(true)});
draw(false);
})();
;

/* ---- script 11 ---- */
(function(){
var bar=document.getElementById("sch-f");if(!bar)return;
var items=document.querySelectorAll("#schemelist .sch");
bar.addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;var g=b.getAttribute("data-g");
 bar.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
 items.forEach(function(d){d.hidden=g!=="all"&&d.getAttribute("data-g")!==g});
});
})();
;

/* ---- script 12 ---- */
(function(){
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function safe(u){return typeof u==="string"&&(u.indexOf("/_blob/")===0||u.indexOf("https://")===0)}
function fd(t){return new Date(t).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
function off(t){$("v-msg").textContent=t;document.querySelectorAll("#v-add input,#v-add select,#v-add button").forEach(function(d){d.disabled=true})}
if(typeof claude==="undefined"||!claude.use){off("The vault works after you sign in with Google.");return}
var db,assets,col,shRef,docs=[],sh=null,sel={};
var prof=null,pcol=null,filled=false;
function pn(id){var v=$(id).value;return v===""?"":Math.max(0,Math.min(30,+v))}
function g(v){return v===""||v==null?"not given":v}
function profLines(p){var a=[];
 if(p.lmp){var l=new Date(p.lmp+"T00:00:00"),e=new Date(l.getTime()+280*864e5);a.push("Last period began "+fd(l)+". Due about "+fd(e)+".")}
 a.push("Earlier pregnancies: "+g(p.prev)+". Children living: "+g(p.live)+".");
 a.push("Miscarriages: "+g(p.miss)+". Abortions: "+g(p.abort)+". Stillbirths: "+g(p.still)+".");
 if(p.deliv)a.push("Earlier deliveries: "+p.deliv+".");
 a.push("Blood group: "+(p.blood||"not given")+".");
 a.push("Conditions: "+((p.conds&&p.conds.length)?p.conds.join(", "):"none ticked")+".");
 if(p.other)a.push("Other conditions: "+p.other);
 if(p.allergy)a.push("Allergies: "+p.allergy);
 if(p.meds)a.push("Medicines: "+p.meds);
 if(p.ec||p.ecp)a.push("Emergency contact: "+(p.ec||"")+" "+(p.ecp||""));
 if(p.notes)a.push("Notes: "+p.notes);
 return a}
function profBox(p){var b=h("div");b.style.cssText="margin:10px 0;padding:12px 14px;border-radius:12px;background:var(--blue-l)";b.appendChild(h("b",null,"Health profile"));profLines(p).forEach(function(x){b.appendChild(h("p",null,x))});return b}
function fill(p){
 $("pf-lmp").value=p.lmp||"";["prev","live","miss","abort","still"].forEach(function(k){$("pf-"+k).value=p[k]===""||p[k]==null?"":p[k]});
 $("pf-deliv").value=p.deliv||"";$("pf-blood").value=p.blood||"";
 document.querySelectorAll("#pf-conds input").forEach(function(i){i.checked=(p.conds||[]).indexOf(i.value)>-1});
 $("pf-other").value=p.other||"";$("pf-allergy").value=p.allergy||"";$("pf-meds").value=p.meds||"";$("pf-ecn").value=p.ec||"";$("pf-ecp").value=p.ecp||"";$("pf-notes").value=p.notes||"";
 $("pf-info").textContent="Saved on "+fd(p.saved)+".";
}
$("pf-save").addEventListener("click",function(){
 var e=$("pf-err");e.textContent="";
 if(!pcol){e.textContent="Open this page while signed in to save your profile.";return}
 var lm=$("pf-lmp").value;if(lm&&new Date(lm+"T00:00:00")>new Date()){e.textContent="The last period date cannot be in the future.";return}
 var cs=[];document.querySelectorAll("#pf-conds input:checked").forEach(function(i){cs.push(i.value)});
 var p={lmp:lm,prev:pn("pf-prev"),live:pn("pf-live"),miss:pn("pf-miss"),abort:pn("pf-abort"),still:pn("pf-still"),deliv:$("pf-deliv").value,blood:$("pf-blood").value,conds:cs,other:$("pf-other").value.trim(),allergy:$("pf-allergy").value.trim(),meds:$("pf-meds").value.trim(),ec:$("pf-ecn").value.trim(),ecp:$("pf-ecp").value.trim(),notes:$("pf-notes").value.trim(),saved:Date.now()};
 pcol.doc("main").set(p).then(function(){$("pf-info").textContent="Saved on "+fd(p.saved)+"."}).catch(function(){e.textContent="Could not save. Please sign in with Google and try again."});
});

function mine(){
 var list=$("v-list");list.textContent="";
 $("v-share").hidden=!(docs.length||prof);
 if(!docs.length){list.appendChild(h("p","note","Nothing added yet."));}
 var shared={};if(sh&&sh.expires>Date.now())(sh.items||[]).forEach(function(i){shared[i.id]=1});
 docs.forEach(function(d){
  var c=h("div","req");
  var l=h("label");l.style.cssText="display:flex;gap:10px;align-items:center;font-weight:600";
  var cb=h("input");cb.type="checkbox";cb.checked=!!sel[d.id];cb.setAttribute("aria-label","Select to share");cb.addEventListener("change",function(){sel[d.id]=cb.checked});
  l.appendChild(cb);l.appendChild(h("span",null,d.title));c.appendChild(l);
  c.appendChild(h("p",null,d.type+" · added "+fd(d.added)+(shared[d.id]?" · shared with doctors":"")));
  var p=h("p");if(safe(d.url)){var a=h("a","btn ol","Open document");a.style.cssText="padding:8px 16px;font-size:14px;margin-right:12px";a.href=d.url;a.target="_blank";a.rel="noopener";p.appendChild(a)}
  var x=h("button",null,"Delete");x.type="button";x.style.cssText="background:none;border:0;color:var(--rose);font:600 15px inherit;cursor:pointer;padding:0";
  x.addEventListener("click",function(){del(d)});p.appendChild(x);c.appendChild(p);list.appendChild(c);
 });
 var st=$("v-status");st.textContent="";
 if(sh){
  var live=sh.expires>Date.now(),w=h("div","req");
  w.appendChild(h("b",null,live?"Shared with doctors until "+fd(sh.expires):"Sharing ended on "+fd(sh.expires)));
  if(live&&sh.seen)w.appendChild(h("p",null,"A doctor has viewed your documents."));
  if(sh.doctorNote)w.appendChild(h("p",null,"Doctor’s note: "+sh.doctorNote));
  var b=h("button","btn",live?"Stop sharing now":"Clear this");b.type="button";b.style.marginTop="10px";
  b.addEventListener("click",function(){shRef.delete().catch(function(){})});w.appendChild(b);st.appendChild(w);
 }
 dqRender();
}
async function del(d){
 if(!confirmDel(d))return;
 try{await col.doc(d.id).delete();try{await assets.delete(d.id)}catch(e){}
  if(sh){var it=(sh.items||[]).filter(function(i){return i.id!==d.id});if(it.length!==(sh.items||[]).length){if(it.length||sh.profile)await shRef.update({items:it});else await shRef.delete()}}
  if(dq&&dq.status==="approved"&&rqRef){var di=(dq.items||[]).filter(function(i){return i.id!==d.id});if(di.length!==(dq.items||[]).length)await rqRef.update({docAsk:Object.assign({},dq,{items:di})})}
 }catch(e){$("v-err").textContent="Could not delete. Try again."}
}
function confirmDel(d){return true}

$("v-up").addEventListener("click",async function(){
 var e=$("v-err");e.textContent="";
 var f=$("v-file").files[0];
 if(!f){e.textContent="Choose a photo or PDF first.";return}
 if(f.size>10*1048576){e.textContent="That file is over 10 MB.";return}
 if(["image/jpeg","image/png","image/webp","application/pdf"].indexOf(f.type)<0){e.textContent="Only JPG, PNG, WebP or PDF files can be added.";return}
 if(!assets||!col){e.textContent="The vault is not ready. Open this page while signed in.";return}
 var b=$("v-up");b.disabled=true;b.textContent="Adding…";
 try{
  var cf;try{b.textContent="Compressing…";cf=await HH_toJpeg(f)}catch(z){e.textContent="Could not read that file. Try a clearer photo or another PDF.";b.disabled=false;b.textContent="Add to vault";return}
  b.textContent="Adding…";var r=await assets.upload(cf);
  await col.doc(r.id).set({title:$("v-title").value.trim()||f.name,type:$("v-type").value,ct:r.contentType||cf.type,url:r.url,added:Date.now()});
  if(sh&&sh.code&&sh.expires>Date.now())shRef.update({items:(sh.items||[]).concat([{id:r.id,url:r.url,title:$("v-title").value.trim()||f.name,type:$("v-type").value}])}).catch(function(){});
  $("v-title").value="";$("v-file").value="";
 }catch(x){e.textContent="Could not add the file. Please sign in with Google and try again."}
 b.disabled=false;b.textContent="Add to vault";
});

$("v-sh").addEventListener("click",function(){
 var e=$("v-err2");e.textContent="";
 var items=docs.filter(function(d){return sel[d.id]}).map(function(d){return {id:d.id,url:d.url,title:d.title,type:d.type}});
 var nm=$("v-name").value.trim();
 var wp=$("v-pf").checked;
 if(!items.length&&!wp){e.textContent="Tick a document or the health profile to share.";return}
 if(wp&&!prof){e.textContent="Save your health profile first.";return}
 if(!nm){e.textContent="Enter your name so the doctor knows who you are.";return}
 if(!$("v-ok").checked){e.textContent="Please tick the box to give permission.";return}
 shRef.set({name:nm,items:items,profile:(wp?prof:null),sharedAt:Date.now(),expires:Date.now()+(+$("v-days").value)*864e5,seen:false,doctorNote:""}).then(function(){sel={};$("v-ok").checked=false;mine()}).catch(function(){e.textContent="Could not share. Please sign in with Google and try again."});
});

/* A doctor asks for documents: the patient picks what to share and until which date */
var rqRef=null,dq=null,dqId=0,dqSel={},dqProf=false;
function dstr(n){var t=new Date(Date.now()+n*864e5);return t.getFullYear()+"-"+("0"+(t.getMonth()+1)).slice(-2)+"-"+("0"+t.getDate()).slice(-2)}
function dqBadge(on){
 var a=document.querySelector('.menu a[href="#vault"]');
 if(a){var b=a.querySelector(".dq-badge");if(on&&!b){b=h("span","dq-badge","1");b.setAttribute("aria-label","1 new doctor request");a.appendChild(b)}else if(!on&&b)b.remove()}
 var m=document.querySelector("details.more>summary");if(m)m.classList.toggle("dq-dot",!!on)}
function dqPut(patch,e,ok){if(!rqRef||!dq)return;
 rqRef.update({docAsk:Object.assign({},dq,patch)}).then(function(){if(ok)ok()}).catch(function(){e.textContent="Could not save. Please sign in with Google and try again."})}
function dqRender(){
 var wrap=$("v-dr");if(!wrap)return;
 var ask=$("v-dr-ask"),st=$("v-dr-st"),pend=!!(dq&&dq.status==="pending");
 st.textContent="";st.hidden=true;ask.hidden=true;wrap.hidden=!dq;dqBadge(pend);
 if(!dq)return;
 if(pend){
  if(dqId!==dq.asked){dqId=dq.asked;dqSel={};dqProf=false;$("v-dr-ok").checked=false;$("v-dr-err").textContent="";$("v-dr-date").value=dstr(7)}
  ask.hidden=false;
  $("v-dr-what").textContent="The doctor wrote: “"+(dq.needs||(dq.types||[]).join(", ")||"your documents")+"”";
  $("v-dr-note").textContent=dq.message?"Doctor’s message: "+dq.message:"";
  var dl=$("v-dr-docs");dl.textContent="";
  if(!docs.length)dl.appendChild(h("p","note","You have not added any documents yet. Add them with “Add to vault” below, then come back here."));
  docs.forEach(function(d){var l=h("label","dq-it"),cb=h("input");cb.type="checkbox";cb.checked=!!dqSel[d.id];cb.addEventListener("change",function(){dqSel[d.id]=cb.checked});l.appendChild(cb);l.appendChild(h("span",null,d.title+" · "+d.type));dl.appendChild(l)});
  if(prof){var pl=h("label","dq-it"),pc=h("input");pc.type="checkbox";pc.checked=dqProf;pc.addEventListener("change",function(){dqProf=pc.checked});pl.appendChild(pc);pl.appendChild(h("span",null,"Also share my health profile"));dl.appendChild(pl)}
  var dt=$("v-dr-date");dt.min=dstr(0);dt.max=dstr(30);if(!dt.value)dt.value=dstr(7);
  return}
 st.hidden=false;
 var live=dq.status==="approved"&&dq.expires>Date.now(),n=(dq.items||[]).length+(dq.profileData?1:0);
 if(live){
  st.appendChild(h("b",null,"Shared with a doctor until "+fd(dq.expires)));
  st.appendChild(h("p",null,n+(n===1?" item is":" items are")+" shared. Access ends on its own after that date."));
  var x=h("button","btn","Stop sharing now");x.type="button";x.style.marginTop="10px";
  x.addEventListener("click",function(){dqPut({status:"ended",items:[],profileData:null,responded:Date.now()},$("v-msg"))});st.appendChild(x)}
 else{
  var t=dq.status==="declined"?"You declined the doctor’s request.":dq.status==="ended"?"You stopped sharing with the doctor.":"Sharing with the doctor ended on "+fd(dq.expires)+".";
  st.appendChild(h("b",null,t));
  var c=h("button","btn ol","Clear this");c.type="button";c.style.marginTop="10px";
  c.addEventListener("click",function(){if(rqRef)rqRef.update({docAsk:null}).catch(function(){})});st.appendChild(c)}
}
$("v-dr-yes").addEventListener("click",function(){
 var e=$("v-dr-err");e.textContent="";
 if(!dq||dq.status!=="pending")return;
 var items=docs.filter(function(d){return dqSel[d.id]}).map(function(d){return {id:d.id,url:d.url,title:d.title,type:d.type}});
 var wp=dqProf&&!!prof;
 if(!items.length&&!wp){e.textContent="Tick at least one document or your health profile.";return}
 var v=$("v-dr-date").value;if(!v){e.textContent="Pick the last day the doctor can view them.";return}
 var ex=new Date(v+"T23:59:59").getTime();
 if(!(ex>Date.now())){e.textContent="Choose today or a later day.";return}
 if(ex>Date.now()+31*864e5){e.textContent="Choose a day within the next 30 days.";return}
 if(!$("v-dr-ok").checked){e.textContent="Please tick the box to give permission.";return}
 dqPut({status:"approved",items:items,profileData:(wp?prof:null),expires:ex,responded:Date.now()},e,function(){$("v-dr-ok").checked=false});
});
$("v-dr-no").addEventListener("click",function(){var e=$("v-dr-err");e.textContent="";dqPut({status:"declined",items:[],profileData:null,responded:Date.now()},e)});

/* Emergency QR: one tap shares everything with a short code that a doctor scans */
function qrlib(){return window.qrcode?Promise.resolve():new Promise(function(ok,no){var t=document.createElement("script");t.src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";t.onload=ok;t.onerror=no;document.head.appendChild(t)})}
function qrImg(text){var q=qrcode(0,"M");q.addData(text);q.make();var n=q.getModuleCount(),z=8,m=4,w=(n+2*m)*z,c=document.createElement("canvas");c.width=c.height=w;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,w);x.fillStyle="#26172f";for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+m)*z,(r+m)*z,z,z);return c.toDataURL("image/png")}
function qcode(){var A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",b=new Uint8Array(8),o="";crypto.getRandomValues(b);for(var i=0;i<8;i++)o+=A[b[i]%32];return o}
function fcode(c){return c.slice(0,4)+"-"+c.slice(4)}
var lastTok=null,curQ=null;
function qtok(){var A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",b=new Uint8Array(24),o="";crypto.getRandomValues(b);for(var i=0;i<24;i++)o+=A[b[i]%32];return o}
function qrUrl(d){return d.tok?location.origin+location.pathname+"#v="+d.tok+"&c="+d.code:"FEMCURA:"+d.code}
function pubSync(d){if(!window.HH_SB)return;
 if(d&&d.tok&&d.expires>Date.now()){lastTok=d.tok;HH_SB.from("public_shares").upsert({token:d.tok,data:{name:d.name,items:(d.items||[]).map(function(i){return{title:i.title||"",type:i.type||"",url:i.url}}),profile:d.profile||null,expires:d.expires},expires_at:new Date(d.expires).toISOString()}).then(function(){})}
 else if(lastTok){HH_SB.from("public_shares").delete().eq("token",lastTok).then(function(){});lastTok=null}}
function sendMsg(){var d=curQ;return "Hello, this is "+(d.name||"a Femcura user")+". Here is my health profile and documents on Femcura. The secure link works until "+fd(d.expires)+": "+qrUrl(d)}
function sendGo(){var d=curQ,o=$("q-sendout"),v=$("q-to").value.trim();o.textContent="";if(!d||!d.tok){o.textContent="Create the QR first.";return}
 var msg=sendMsg();
 if(v.indexOf("@")>0){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){o.textContent="Enter a valid email address.";return}location.href="mailto:"+encodeURIComponent(v)+"?subject="+encodeURIComponent("Health profile from "+(d.name||"Femcura"))+"&body="+encodeURIComponent(msg);o.textContent="Your email app should open. Press send there.";return}
 var n=v.replace(/[^\d+]/g,"");if(n.charAt(0)==="+")n=n.slice(1);else if(n.length===10)n="91"+n;else if(n.length===11&&n.charAt(0)==="0")n="91"+n.slice(1);
 if(!/^\d{11,15}$/.test(n)){o.textContent="Enter a valid email or mobile number.";return}
 window.open("https://wa.me/"+n+"?text="+encodeURIComponent(msg),"_blank");
 o.textContent="WhatsApp should open. ";var a=h("a",null,"Send by SMS instead");a.href="sms:+"+n+"?body="+encodeURIComponent(msg);o.appendChild(a)}
$("q-sendgo").addEventListener("click",sendGo);
$("q-copy").addEventListener("click",function(){var o=$("q-sendout");if(!curQ||!curQ.tok){o.textContent="Create the QR first.";return}var u=qrUrl(curQ);if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){o.textContent="Link copied."},function(){o.textContent=u});else o.textContent=u});
function qrShow(d){var o=$("q-out");if(!o)return;pubSync(d);curQ=d||null;
 if(!d||!d.code||!(d.expires>Date.now())){o.hidden=true;return}
 o.hidden=false;$("q-code").textContent=fcode(d.code);$("q-exp").textContent=fd(d.expires);
 qrlib().then(function(){var w=$("q-img");w.textContent="";var im=h("img");im.alt="Emergency QR code";im.src=qrImg(qrUrl(d));w.appendChild(im)}).catch(function(){$("q-img").textContent="The QR picture could not load. Show the code below instead."})}
$("q-stop").addEventListener("click",function(){shRef.delete().catch(function(){})});
function qrCard(){
 var im=$("q-img").querySelector("img");if(!im||!sh)return null;
 var c=document.createElement("canvas");c.width=560;c.height=720;var x=c.getContext("2d");
 x.fillStyle="#fff";x.fillRect(0,0,560,720);x.textAlign="center";
 x.fillStyle="#c93a74";x.fillRect(0,0,560,16);
 x.fillStyle="#26172f";x.font="700 30px Georgia,serif";x.fillText("Femcura emergency health QR",280,70);
 x.font="600 24px sans-serif";x.fillText(sh.name||"",280,112);
 var q=new Image();q.src=im.src;
 return new Promise(function(ok){q.onload=function(){
  x.drawImage(q,60,140,440,440);
  x.font="700 34px monospace";x.fillText(fcode(sh.code),280,626);
  x.font="16px sans-serif";x.fillStyle="#555";
  x.fillText("Doctors: scan this on the Femcura doctor dashboard.",280,662);
  x.fillText("Valid until "+fd(sh.expires),280,688);
  ok(c.toDataURL("image/png"))}})}
$("q-dl").addEventListener("click",function(){qrCard().then(function(u){var a=document.createElement("a");a.href=u;a.download="femcura-emergency-qr.png";document.body.appendChild(a);a.click();a.remove()})});
$("q-pr").addEventListener("click",function(){qrCard().then(function(u){var w=window.open("","_blank");if(!w){$("q-err").textContent="Allow pop-ups to print, or use Save QR to my phone.";return}w.document.write('<title>Femcura emergency QR</title><body style="margin:0;text-align:center"><img src="'+u+'" style="max-width:100%"><script>onload=function(){print()}<\/script></body>');w.document.close()})});
$("q-go").addEventListener("click",function(){
 var e=$("q-err");e.textContent="";
 var items=docs.map(function(d){return {id:d.id,url:d.url,title:d.title,type:d.type}});
 var nm=$("q-name").value.trim();
 if(!items.length&&!prof){e.textContent="Add a document or save your health profile first.";return}
 if(!nm){e.textContent="Enter your name so the doctor knows who you are.";return}
 if(!$("q-ok").checked){e.textContent="Please tick the box to give permission.";return}
 var code=(sh&&sh.code&&sh.expires>Date.now())?sh.code:qcode();
 shRef.set({name:nm,items:items,profile:prof||null,sharedAt:Date.now(),expires:Date.now()+(+$("q-days").value)*864e5,seen:false,doctorNote:"",code:code,tok:(sh&&sh.tok&&sh.expires>Date.now())?sh.tok:qtok(),qr:true}).then(function(){$("q-ok").checked=false}).catch(function(){e.textContent="Could not create the QR. Please sign in with Google and try again."});
});

function card(id,d){
 var c=h("div","req");
 c.appendChild(h("b",null,d.name));
 c.appendChild(h("p",null,"Shared "+fd(d.sharedAt)+" · access until "+fd(d.expires)+(d.seen?" · seen":"")));
 var u=h("ul");u.style.cssText="margin:8px 0;padding-left:20px";
 (d.items||[]).forEach(function(i){var li=h("li");if(safe(i.url)){var a=h("a",null,i.title);a.href=i.url;a.target="_blank";a.rel="noopener";li.appendChild(a);li.appendChild(document.createTextNode(" ("+i.type+")"))}else li.textContent=i.title+" ("+i.type+")";u.appendChild(li)});
 c.appendChild(u);if(d.profile)c.appendChild(profBox(d.profile));
 var t=h("textarea");t.value=d.doctorNote||"";t.placeholder="Note for her (what you found, what to do next)";t.maxLength=500;c.appendChild(t);
 var b=h("button","btn b","Mark as seen and save");b.type="button";b.style.marginTop="12px";
 b.addEventListener("click",function(){db.doc("shares/"+id).update({seen:true,doctorNote:t.value.trim()}).then(function(){b.textContent="Saved"}).catch(function(){b.textContent="Could not save"})});
 c.appendChild(b);return c;
}
function desk(){
 $("vd").hidden=false;var list=$("vd-list");$("vd-cam").addEventListener("click",startCam);$("vd-open").addEventListener("click",function(){openCode($("vd-code").value)});$("vd-code").addEventListener("keydown",function(ev){if(ev.key==="Enter")openCode($("vd-code").value)});
 db.collection("shares").orderBy("sharedAt","desc").onSnapshot(function(q){
  deskDocs=q.docs;var live=q.docs.filter(function(s){return s.data().expires>Date.now()});
  $("vd-n").textContent=live.length+" patient"+(live.length==1?"":"s")+" sharing now. Access ends on its own at the expiry date.";
  if(list.contains(document.activeElement))return;
  list.textContent="";
  if(!live.length){list.appendChild(h("p","note","No one is sharing documents right now."));return}
  live.forEach(function(s){list.appendChild(card(s.id,s.data()))});
 },function(){list.textContent="Could not load shared documents."});
}

/* Doctor: open a patient's documents from the QR code */
var deskDocs=[],cam=null;
function normc(t){t=String(t||"").toUpperCase();var m=t.match(/(?:FEMCURA|WISH):([A-Z0-9-]+)/)||t.match(/[#&]C=([A-Z0-9-]+)/);if(m)t=m[1];return t.replace(/[^A-Z0-9]/g,"")}
function openCode(t){var e=$("vd-err"),res=$("vd-res");e.textContent="";res.textContent="";var c=normc(t);
 if(c.length<8){e.textContent="Enter the 8-character code shown under the QR.";return}
 var m=deskDocs.filter(function(x){var d=x.data();return d.code===c&&d.expires>Date.now()})[0];
 if(!m){e.textContent="No active QR found for that code. It may have expired or the patient stopped sharing.";return}
 res.appendChild(card(m.id,m.data()));res.scrollIntoView({behavior:"smooth",block:"nearest"})}
function stopCam(){if(cam){cam.getTracks().forEach(function(t){t.stop()});cam=null}var v=$("vd-vid");if(v){v.srcObject=null;v.hidden=true}}
function jsqrlib(){return window.jsQR?Promise.resolve():new Promise(function(ok,no){var t=document.createElement("script");t.src="https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js";t.onload=ok;t.onerror=no;document.head.appendChild(t)})}
async function startCam(){var e=$("vd-err");e.textContent="";if(cam){stopCam();return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){e.textContent="This browser cannot open the camera. Type the code instead.";return}
 try{cam=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}})}catch(x){e.textContent="Camera permission was denied. Type the code instead.";return}
 var v=$("vd-vid");v.srcObject=cam;v.hidden=false;try{await v.play()}catch(x){}
 var det=null;if(window.BarcodeDetector){try{det=new BarcodeDetector({formats:["qr_code"]})}catch(x){}}
 if(!det){try{await jsqrlib()}catch(x){e.textContent="Could not start the scanner. Type the code instead.";stopCam();return}}
 var cv=document.createElement("canvas"),cx=cv.getContext("2d");
 (async function loop(){if(!cam)return;var txt=null;
  try{if(det){var r=await det.detect(v);if(r.length)txt=r[0].rawValue}else if(v.videoWidth){cv.width=v.videoWidth;cv.height=v.videoHeight;cx.drawImage(v,0,0);var im=cx.getImageData(0,0,cv.width,cv.height),q=jsQR(im.data,im.width,im.height);if(q)txt=q.data}}catch(x){}
  if(txt&&/(?:FEMCURA|WISH):|[#&]c=[A-Z0-9]/i.test(txt)){stopCam();$("vd-code").value=normc(txt);openCode(txt);return}
  setTimeout(loop,det?150:250)})()}
window.addEventListener("hashchange",stopCam);

(async function(){
 var user=null;
 try{db=await claude.use("db");assets=await claude.use("assets");user=await claude.use("user")}catch(e){}
 if(!db||!user||!assets){off("Please sign in with Google to use your vault.");return}
 var uid=await user.id();
 col=db.collection("data/users/"+uid);shRef=db.doc("shares/"+uid);
 pcol=db.collection("data/users/"+uid+"/lists/profile");
 pcol.doc("main").onSnapshot(function(s){prof=s.exists?s.data():null;if(prof&&!filled){fill(prof);filled=true}if(prof&&sh&&sh.code&&sh.expires>Date.now())shRef.update({profile:prof}).catch(function(){});mine()},function(){});
 col.orderBy("added","desc").onSnapshot(function(q){docs=q.docs.map(function(s){return Object.assign({id:s.id},s.data())});mine()},function(){$("v-msg").textContent="Could not load your documents."});
 shRef.onSnapshot(function(s){sh=s.exists?s.data():null;mine();qrShow(sh)},function(){});
 rqRef=db.doc("requests/"+uid);rqRef.onSnapshot(function(s){var r=s.exists?s.data():null;dq=(r&&r.docAsk)?r.docAsk:null;dqRender()},function(){});
 var doc=false;try{doc=await user.canEdit()}catch(e){}
 if(doc)desk();
})();
})();
;

/* ---- script 13 ---- */
(function(){
var D=[
["diet","Diet plans","Eat a variety of local foods. Small, regular meals work best.",[
["Every day in pregnancy","Eat 3 meals and 2 or 3 small snacks|Include dal or pulses, eggs, milk, curd or paneer if you eat them|Eat green leafy vegetables and one or two seasonal fruits daily|Choose whole grains like roti, millets and brown rice|Add roasted chana or groundnuts as snacks|Drink plenty of clean water through the day"],
["Iron, folic acid and calcium","Take your iron and folic acid tablet and calcium exactly as your ANM, ASHA or doctor gives them|Eat vitamin C foods like lemon, amla or guava with meals to help iron absorb|Keep tea and coffee away from meal times, as they block iron|Tell your doctor if tablets upset your stomach. Do not stop on your own"],
["First trimester: nausea","Eat small meals every 2 to 3 hours|Try a dry snack like roasted chana or a biscuit before getting out of bed|Ginger or lemon water may help|Drink fluids between meals rather than with them"],
["Second and third trimester","You need only a little extra food, about one extra small meal a day|Add protein at every meal|Eat fibre and drink water to ease constipation|Eat smaller meals if you get heartburn"],
["Foods to avoid or limit","No tobacco, gutka or alcohol|Limit tea and coffee to 1 or 2 cups a day|Avoid raw or undercooked meat and eggs, and unpasteurised milk|Wash fruit and vegetables well|Do not take herbal medicines or home remedies without asking your doctor"],
["If you eat little or no animal food","Pair dal with rice or roti for better protein|Eat milk, curd, paneer, sprouts and soya|Eat iron-rich greens, dates and a little jaggery|Ask your doctor about vitamin B12"],
["After birth, while breastfeeding","Eat one extra meal or two extra snacks each day|Keep eating dal, vegetables, fruit, grains and milk products. No healthy food needs to be avoided because it is called hot or cold|Drink water every time you feed|Keep taking iron and folic acid for at least 3 months after birth, or as your doctor says"]]],
["myths","Myths and facts","Many old beliefs can harm mothers and babies. Here is what is true.",[
["“Eat for two”","You need only a little extra food, not double|Good quality food matters more than large amounts"],
["“Papaya and pineapple cause miscarriage”","Ripe papaya and normal amounts of pineapple are safe|Raw or half-ripe papaya is best avoided|Miscarriage is not caused by normal work or by what you ate"],
["“Some foods are too hot or cold in pregnancy”","No healthy food is harmful because of a hot or cold label|Cutting out foods can cause anaemia and a small baby"],
["“The first yellow milk is dirty”","Colostrum protects the baby against infection|Feed it within the first hour. Never throw it away"],
["“Newborns need honey, ghutti or water”","Breast milk alone is enough for 6 months, even in summer|Honey is unsafe for babies under 1 year|Other things by mouth can cause infection"],
["“The mother decides if it is a boy or a girl”","The baby’s sex depends on the father’s sperm|No mother should be blamed. Girls and boys are equally precious"],
["“A new mother must not bathe or go out for 40 days”","Wash daily with clean warm water|Gentle walking helps healing|She needs rest, but her food and hygiene should not be restricted"],
["“Feeling sad after birth means you are weak or ungrateful”","Postpartum depression is a common medical condition|It is treatable. Talk to a doctor or call Tele-MANAS on 14416"],
["“Ultrasound harms the baby”","Scans done as advised by your doctor are safe|They find problems early"],
["“Small breasts or little milk in the first days means you cannot feed”","Breast size does not decide milk supply|A newborn needs only small amounts of colostrum at first|The more the baby feeds, the more milk you make"]]],
["family","Family and gender","A healthy pregnancy is a family effort. Here is how husbands and elders can help.",[
["For husbands and in-laws","Go with her to check-ups and listen to the doctor|Take over heavy work, fetching water and cooking when she needs rest|Make sure she eats good food and not last|Hold, change and care for the baby. Caring is not only the mother’s job"],
["Equal value for girls and boys","The baby’s sex is never the mother’s fault|Finding out the baby’s sex before birth is against the law in India (PCPNDT Act)|Welcome a girl with the same joy as a boy|Feed and educate girls and boys equally"],
["Respect her decisions","Let her choose when to see a doctor and where to deliver, with medical advice|Decide together about family size and the gap between children|Do not shame her for mood changes, tiredness or crying|Listen first"],
["A safe home","No hitting, shouting or threats, especially during pregnancy|If a woman is being hurt, the Women Helpline is 181. In an emergency call 112"],
["Talking to elders","Share this guide and the myth cards with elders|Ask your ASHA or ANM to explain the doctor’s advice to the family|Change takes time. Start with one small step at home"]]],
["habits","Habits to carry","Small habits that protect you and your baby, in pregnancy and after.",[
["In pregnancy","Go for at least 4 antenatal check-ups, and more if your doctor says|Free check-ups are held at government facilities on the 9th of every month (PMSMA)|Take your iron, folic acid and calcium daily|Take the Td injections as advised|Walk 20 to 30 minutes a day if your doctor allows|Sleep 8 hours and rest in the afternoon. Lie on your left side in late pregnancy|Notice your baby’s movements every day in the third trimester"],
["Clean and safe habits","Wash hands with soap before eating, cooking and feeding|Drink boiled or filtered water and use a toilet|Sleep under a mosquito net|Keep smoke from the chulha out of the house with a chimney or open windows|Keep tobacco and alcohol away from you and your baby"],
["Be ready for delivery","Keep your MCP card and phone numbers of your ASHA and the ambulance (108) together|Plan the hospital, transport and money in advance|Keep an emergency contact and a blood donor ready|Pack a bag by week 36"],
["After birth","Go for a check-up in the first week and again at about 6 weeks|Follow your baby’s vaccine schedule on the MCP card and register the birth|Rest, eat well and accept help|Talk to your doctor about family planning and wait at least 2 years before the next pregnancy|Clean your stitches or wound gently and keep it dry"]]],
["after","After-birth precautions","Most mothers and babies do well. Know the warning signs so you can act fast.",[
["Mother: go to a hospital now or call 108 if you have","Heavy bleeding, soaking a pad in an hour, or large clots|Fever or shivering|Foul-smelling discharge|Severe headache with blurred vision, or fits|Chest pain or trouble breathing|Pain, redness or swelling in one leg|Severe belly pain|Pus or opening of stitches or a C-section wound|Thoughts of harming yourself or your baby. Call 112 or Tele-MANAS 14416",1],
["Baby: go to a hospital now if","The baby stops feeding well|Fast breathing or the chest pulls in with each breath|Fever, or the body feels very cold|Fits or very little movement|Yellow skin in the first 24 hours, or yellow palms and soles at any age|The cord stump is red, swollen or has pus",1],
["Caring for yourself","Rest when the baby rests|Do not lift heavy things for the first 6 weeks, longer after a C-section|Change pads often and wash with clean water|Wait for sex until bleeding has stopped and you feel ready, and ask at your 6 week check-up|Keep taking your iron and folic acid"],
["Caring for the baby","Keep the baby warm and close, skin to skin|Wash your hands before touching the baby|Keep the cord stump clean and dry. Put nothing on it|Lay the baby on the back to sleep|Do not put oil, kajal or anything else in the eyes, ears or nose"]]],
["feed","Breastfeeding","Breast milk is the best food for your baby. Most mothers can do it with a little help.",[
["Starting well","Start within the first hour after birth, skin to skin|Give the yellow first milk (colostrum)|Feed only breast milk for 6 months. No water, honey or formula unless a doctor advises|From 6 months add soft home foods and keep breastfeeding up to 2 years or more"],
["How often","Feed whenever the baby shows hunger, at least 8 to 12 times in 24 hours, day and night|Hunger signs: putting hands to the mouth, turning the head, smacking lips. Crying comes late|Let the baby finish the first breast, then offer the other"],
["A good latch","The baby’s mouth is wide open|The chin touches the breast and the lips turn outward|More of the dark area shows above the mouth than below|It may pinch at the start but should not keep hurting. If it does, ask your ASHA or doctor to check the latch"],
["Is the baby getting enough?","About 6 or more wet nappies a day after the first week|The baby is calm after feeds and gaining weight|Soft yellow stools|Weight is checked at your health visits"],
["Common problems","Sore nipples: fix the latch, and put a little breast milk on the nipple after feeds|Full, hard breasts: feed often and use a warm cloth before feeding|Red, painful breast with fever: keep feeding and see a doctor the same day|Ask a doctor before taking any medicine while breastfeeding"],
["Going back to work","Hand-express milk into a clean, covered steel or glass container|Use within 4 hours at room temperature, or 24 hours in a fridge|Feed with a clean cup and spoon|Feed on demand when you are home"]]],
["periods", "Periods and PCOS", "Your cycle is a monthly health report. Knowing what is usual for you helps you spot problems early.", [["Note these things each cycle", "The first day of each period|How heavy it was (pads used a day, clots) and how many days it lasted|Pain, mood or sleep changes|Spotting between periods or after sex|Take this record to your doctor. It is more useful than memory."], ["Get checked if", "Your cycle is shorter than 21 days or longer than 35 days, or you have fewer than 9 periods in a year|You have not had a period for 3 months and are not pregnant|You soak a pad every hour for several hours, or pass clots bigger than a coin|You bleed between periods, after sex or after menopause|Pain stops you from working, studying or sleeping|You have new acne, dark patches on the neck, or thick hair on the face, chest or tummy", 1], ["Living well with PCOS", "Even a 5 to 10 percent weight loss can help periods and ovulation return if you are overweight|Aim for 30 minutes of movement on most days. Walking, cycling, yoga and strength work all help|Choose whole grains, dal, vegetables and protein. Cut down on sugary drinks, sweets and maida|Sleep 7 to 8 hours and manage stress|Get blood sugar, blood pressure and cholesterol checked regularly, because PCOS raises the risk of diabetes|If you have fewer than 4 periods a year, see a doctor, because the womb lining can thicken|Low mood and anxiety are more common with PCOS. Ask for support"], ["Period pain: normal or not?", "Mild to moderate cramps in the first 1 to 3 days that ease with a warm compress and simple pain relief are common|Ask a pharmacist or doctor which pain medicine is safe for you before taking any|Pain that is getting worse over the years, starts before bleeding and lasts after it, or comes with pain in sex, bowel or bladder pain may be endometriosis or adenomyosis|Do not accept severe pain as just part of being a woman. Treatment exists"]]],
["breast", "Breast awareness", "Checking your breasts once a month helps you notice a change early. Most changes are not cancer, but early care gives the best result.", [["Know what is normal for you", "Breasts feel different at different times of the cycle|Check at the same time each month, a few days after your period ends|After menopause or if you do not have periods, pick a fixed date, like the 1st of each month|Check both breasts and both armpits"], ["How to check, step by step", "Look in a mirror with your arms down, then raised. Look for changes in size, shape, skin or nipple|Lie down with a pillow under one shoulder. Use the flat pads of your three middle fingers|Press in small circles, with light, medium and then firm pressure|Cover the whole breast from the collarbone down to the bra line, and from the armpit to the breastbone|Check again while standing or in the shower, when skin is wet and slippery|Gently squeeze each nipple and note any discharge"], ["See a doctor within a week or two if you notice", "A new lump or thickened area that does not go away after your period|A change in the size or shape of one breast|Dimpling, puckering or skin like an orange peel|Redness, rash or scaling of the breast or nipple|A nipple that turns inward, or discharge, especially blood-stained|A lump or swelling in the armpit or near the collarbone|Early breast cancer often does not hurt, so do not wait for pain", 1], ["Beyond self-checks", "Self-checking does not replace screening. A trained health worker can do a clinical breast examination|Government health centres offer free screening for breast, cervical and oral cancers to women aged 30 and above. Ask your ASHA or ANM|Ask your doctor about a mammogram from about age 40, or earlier if a mother, sister or daughter had breast or ovarian cancer|Staying active, limiting alcohol, avoiding tobacco and breastfeeding all lower the risk"]]],
["meno", "Menopause", "Menopause is a natural stage, not a disease. You can feel well through it with the right information and support.", [["What to expect", "Perimenopause can start in the mid-40s, with irregular periods and hot flushes|Menopause is confirmed after 12 months without a period|Common signs are hot flushes, night sweats, poor sleep, vaginal dryness, mood changes, joint aches and passing urine more often|These changes can last for several years and then ease"], ["Easing hot flushes and poor sleep", "Wear light cotton layers you can remove, and keep your bedroom cool|Note what triggers flushes. Spicy food, alcohol, tobacco and late tea or coffee are common ones|Try slow, deep breathing when a flush starts|Keep regular sleep and wake times and avoid screens before bed|Talk therapy (CBT) helps sleep and mood"], ["Protect your bones and heart", "Aim for about 1,000 mg of calcium a day from food and supplements together. Milk, curd, ragi, til and green leafy vegetables help|Sunlight and vitamin D matter. Ask your doctor about a test or supplement|Do weight-bearing exercise like brisk walking, climbing stairs or dancing|Do not smoke or chew tobacco|Check blood pressure, sugar and cholesterol every year"], ["Treatments to ask about", "Menopausal hormone therapy (MHT or HRT) is the most effective treatment for hot flushes. It suits many women who start before 60 or within 10 years of menopause|It is not suitable for everyone, for example after breast cancer, unexplained bleeding or a blood clot. Your doctor will check|Vaginal oestrogen cream, tablets or rings treat dryness and burning when passing urine, with very little going into the blood|Vaginal moisturisers and lubricants help with comfortable sex|Non-hormonal medicines are available for hot flushes if you cannot take MHT"], ["See a doctor if", "You bleed, even a little, after 12 months with no periods|Perimenopause bleeding is very heavy, lasts long, or comes more often than every 21 days|You bleed after sex or have a new bloody or smelly discharge|You feel very low, hopeless or cannot cope. Call Tele-MANAS on 14416|Your periods stop before age 40", 1]]],
["screen", "Check-ups and tests", "Regular check-ups can find problems before they cause symptoms. Ask your doctor what is right for your age and health.", [["Check-ups to ask about by age", "From 30: cervical screening and clinical breast examination|From about 40: ask about a mammogram, with blood sugar, cholesterol and blood pressure every year|Around 45 to 55 or after menopause: ask about bone health, especially if you had early menopause, take steroids or have a family history of fractures|At any age: tell your doctor early about a lump, unusual bleeding or long-lasting pain"], ["Before a cervical screening test", "Book when you do not have your period|Do not use vaginal creams, medicines or douches for 2 days before|Wear loose clothing and ask for a woman examiner if you prefer|Tell the nurse if you are nervous. You can ask her to stop at any time|Relax your thighs and breathe slowly, which makes it more comfortable"], ["Understanding the result", "Most results are normal. You will be told when to come again|HPV positive means you carry a virus that is very common. It does not mean you have cancer|Abnormal cells are usually early changes. They are easy to treat and prevent cancer|If you are asked to come back for a colposcopy, go. Early treatment works"], ["The HPV vaccine", "The HPV vaccine protects against the virus that causes nearly all cervical cancer|It works best before first sexual contact, which is why it is advised for girls in their early teens|Ask your doctor whether it is right for you or your daughter. You still need screening later"]]]
];
var tabs=document.getElementById("g-tabs"),pan=document.getElementById("g-pan"),speaking=false;
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function draw(i){
 var d=D[i];
 [].forEach.call(tabs.children,function(b,j){b.setAttribute("aria-selected",j===i)});
 if(window.speechSynthesis){speechSynthesis.cancel()}
 pan.textContent="";
 pan.appendChild(h("p",null,d[2]));
 if(window.speechSynthesis){var s=h("button","say","Read aloud");s.insertAdjacentHTML("afterbegin",'<svg class="si" aria-hidden="true"><use href="#i-speaker"/></svg>');s.type="button";s.addEventListener("click",function(){
  if(speechSynthesis.speaking||(window.HH_speaking&&HH_speaking())){speechSynthesis.cancel();return}
  var t=[].map.call(pan.querySelectorAll("summary,li"),function(n){return n.textContent}).join(". ");
  HH_say(t);});pan.appendChild(s)}
 d[3].forEach(function(it,k){
  var dt=h("details",it[2]?"alert":"");if(k===0)dt.open=true;
  dt.appendChild(h("summary",null,it[0]));
  var u=h("ul");it[1].split("|").forEach(function(x){u.appendChild(h("li",null,x))});dt.appendChild(u);pan.appendChild(dt);
 });
}
D.forEach(function(d,i){var b=h("button",null,d[1]);b.type="button";b.setAttribute("role","tab");b.addEventListener("click",function(){draw(i)});tabs.appendChild(b)});
draw(0);
window.addEventListener("hashchange",function(){if(window.speechSynthesis)speechSynthesis.cancel()});
})();
;

/* ---- script 14 ---- */
window.gtranslateSettings={"default_language":"en","native_language_names":true,"languages":["en","hi","bn","mr","ta","te","gu","kn","ml","pa"],"wrapper_selector":".gtranslate_wrapper"};
;

/* ---- script 15 ---- */
(function(){
var sel=document.getElementById("lang"),tm=0;
sel.classList.add("notranslate");
function msg(t){var m=document.getElementById("tr-msg");
 if(!m){m=document.createElement("div");m.id="tr-msg";m.setAttribute("role","status");m.className="notranslate";m.setAttribute("translate","no");
  m.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:50;background:#2b1740;color:#fff;padding:10px 18px;border-radius:999px;font:600 14px 'Plus Jakarta Sans',system-ui,sans-serif;max-width:90vw;text-align:center";document.body.appendChild(m)}
 m.textContent=t;m.hidden=!t;clearTimeout(tm);if(t)tm=setTimeout(function(){m.hidden=true},6000)}
/* show the language GTranslate remembered (googtrans cookie) */
var c=document.cookie.match(/(?:^|;\s*)googtrans=\/[^\/]*\/([^;]+)/),l=c?decodeURIComponent(c[1]):"en";
if(!sel.querySelector('option[value="'+l+'"]'))l="en";sel.value=l;
function go(code,n){n=n||0;
 if(typeof window.doGTranslate==="function"){window.doGTranslate("en|"+code);return}
 var g=document.querySelector(".gtranslate_wrapper select");
 if(g){g.value=code;g.dispatchEvent(new Event("change"));return}
 if(n<40)setTimeout(function(){go(code,n+1)},250);
 else msg("Translation could not load. Check your internet connection and try again.")}
sel.addEventListener("change",function(){go(sel.value)});
})();
;

/* ---- script 16 ---- */
(function(){
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var form=$("jn-form"),mine=$("jn-mine"),err=$("jn-err"),ref=null,db=null;
var ST={"new":"Received. We will check your registration","verified":"Accepted. Welcome aboard","declined":"We could not verify this application","closed":"Closed"};
function off(t){$("jn-msg").textContent=t;form.querySelectorAll("input,textarea,button").forEach(function(d){d.disabled=true})}
if(typeof claude==="undefined"||!claude.use){off("Applications work after you sign in with Google.");return}
function showMine(d){form.hidden=true;mine.hidden=false;mine.textContent="";mine.appendChild(h("b",null,"Your application"));mine.appendChild(h("div","pill",ST[d.status]||d.status));mine.appendChild(h("p",null,d.role+(d.org?" · "+d.org:"")));if(d.notes)mine.appendChild(h("p",null,"Team note: "+d.notes));if(d.status==="verified"){mine.appendChild(h("p",null,"You are in. Your dashboard is ready for this Google account."));var o=h("button","btn b","Open my dashboard");o.type="button";o.addEventListener("click",function(){location.hash="login";location.reload()});mine.appendChild(o)}var b=h("button","btn","Withdraw application");b.type="button";b.style.marginTop="14px";b.addEventListener("click",function(){ref.delete().catch(function(){})});mine.appendChild(b)}
function card(id,d){var c=h("div","req");c.appendChild(h("b",null,d.name+" · "+d.role));c.appendChild(h("p",null,(d.org||"")+(d.spec?" · "+d.spec:"")));c.appendChild(h("p",null,"Registration no. "+d.reg));
var p=h("p");var a=h("a",null,d.phone);a.href="tel:"+String(d.phone).replace(/[^\d+]/g,"");p.appendChild(a);p.appendChild(document.createTextNode("   "));var m=h("a",null,d.email);m.href="mailto:"+d.email;p.appendChild(m);c.appendChild(p);
c.appendChild(h("p",null,d.place+" · "+(d.langs||[]).join(", ")));if(d.note)c.appendChild(h("p",null,"“"+d.note+"”"));
var s=h("select");[["new","New"],["verified","Verified"],["declined","Declined"],["closed","Closed"]].forEach(function(o){var op=h("option",null,o[1]);op.value=o[0];s.appendChild(op)});s.value=d.status||"new";s.setAttribute("aria-label","Status");c.appendChild(s);
var t=h("textarea");t.value=d.notes||"";t.placeholder="Note for the applicant (next steps)";t.maxLength=400;c.appendChild(t);
var b=h("button","btn b","Save");b.type="button";b.style.marginTop="12px";b.addEventListener("click",function(){db.doc("partners/"+id).update({status:s.value,notes:t.value.trim()}).then(function(){b.textContent="Saved"}).catch(function(){b.textContent="Could not save"})});c.appendChild(b);return c}
function desk(){$("jd").hidden=false;var list=$("jd-list");db.collection("partners").orderBy("created","desc").onSnapshot(function(q){$("jd-n").textContent=q.size+" application"+(q.size==1?"":"s");if(list.contains(document.activeElement))return;list.textContent="";if(q.empty){list.appendChild(h("p","note","No applications yet."));return}q.docs.forEach(function(s){list.appendChild(card(s.id,s.data()))})},function(){list.textContent="Could not load applications."})}
$("jn-go").addEventListener("click",function(){err.textContent="";
var role=document.querySelector('input[name="jn-role"]:checked').value,ph=$("jn-phone").value.replace(/[^\d+]/g,""),dg=ph.replace(/\D/g,""),lg=[];
$("jn-langs").querySelectorAll("input:checked").forEach(function(i){lg.push(i.value)});
var d={role:role,name:$("jn-name").value.trim(),org:$("jn-org").value.trim(),spec:$("jn-spec").value.trim(),reg:$("jn-reg").value.trim(),phone:ph,email:$("jn-email").value.trim(),place:$("jn-place").value.trim(),langs:lg,note:$("jn-note").value.trim()};
if(!d.name){err.textContent="Enter your name.";return}
if(role==="NGO"&&!d.org){err.textContent="Enter your organisation's name.";return}
if(!d.reg){err.textContent="Enter your registration number.";return}
if(dg.length<10||dg.length>13){err.textContent="Enter a valid phone number.";return}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)){err.textContent="Enter a valid email address.";return}
if(!d.place){err.textContent="Enter your city or district, and state.";return}
if(!lg.length){err.textContent="Choose at least one language.";return}
if(!$("jn-ok").checked){err.textContent="Please tick the box to agree.";return}
if(!ref){err.textContent="Applications are not ready. Open this page while signed in.";return}
d.status="new";d.notes="";d.created=Date.now();
(window.HH_SB?HH_SB.auth.getSession().then(function(r){var u=r.data.session&&r.data.session.user;if(u&&u.email)d.googleEmail=u.email}).catch(function(){}):Promise.resolve()).then(function(){return ref.set(d)}).catch(function(){err.textContent="Could not send. Please sign in with Google and try again."})});
(async function(){var user=null;try{db=await claude.use("db");user=await claude.use("user")}catch(e){}
if(!db||!user){off("Please sign in with Google to apply.");return}
var uid=await user.id();ref=db.doc("partners/"+uid);
ref.onSnapshot(function(s){if(s.exists)showMine(s.data());else{mine.hidden=true;form.hidden=false}},function(){$("jn-msg").textContent="Could not load your application."});
var doc=false;try{doc=await user.canEdit()}catch(e){}if(doc)desk()})();
})();
;

/* ---- script 17 ---- */
(function(){var d=document.querySelector("nav .more");if(!d)return;function c(){d.open=false}d.addEventListener("click",function(e){if(e.target.closest(".menu a"))setTimeout(c,0)});document.addEventListener("click",function(e){if(!d.contains(e.target))c()});document.addEventListener("keydown",function(e){if(e.key==="Escape")c()});window.addEventListener("hashchange",c)})();
;

/* ---- script 18 ---- */
(function(){
var K="hh-docreq",OK=/^data:(image\/(jpeg|png|webp)|application\/pdf);base64,/,MT=["image/jpeg","image/png","image/webp","application/pdf"],AC=MT.join(",");
var DOC={doctor:["Pregnancy proof (scan or test report)","Antenatal (MCP) card","Latest blood test report","Current prescription","Vaccination record","Photo ID"],
ngo:["Pregnancy proof (MCP card or doctor’s letter)","Aadhaar or other ID","Address proof","Ration or BPL card","Bank passbook (first page)","Income certificate"]};
var PT=[["asha@femcura.test","Asha"]];
var CS={"new":"Waiting for a doctor to call",called:"A doctor has called you","no-answer":"The doctor could not reach you",closed:"Closed"};
var AS={"new":"Waiting for an NGO partner",matched:"An NGO partner is arranging help",delivered:"Help delivered",closed:"Closed"};
var live={call:null,aid:null,mh:null};
var MS={"new":"Waiting for a psychologist",scheduled:"Appointment set",completed:"Session completed","no-answer":"The psychologist could not reach you",closed:"Closed"};
function $(s,r){return(r||document).querySelector(s)}
function E(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]})}
function ld(){try{var v=localStorage.getItem(K);return v?JSON.parse(v):[]}catch(e){return[]}}
function sv(a){try{localStorage.setItem(K,JSON.stringify(a));return true}catch(e){return false}}
try{if(localStorage.getItem(K)===null)sv([{id:"sample1",to:PT[0][0],toName:"Asha",by:"dr.meera@femcura.test",byName:"Dr. Meera",role:"doctor",docs:[DOC.doctor[0],DOC.doctor[1]],note:"Sample request, so you can try the flow. Needed before your first antenatal visit.",status:"pending",created:Date.now()-36e5}])}catch(e){}
function me(){return window.HHD_me?window.HHD_me():null}
function rd(){if(window.HHD_redraw)window.HHD_redraw()}
function fd(t){return new Date(t).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
function pill(t,c){return"<span class=\"pill "+(c||"")+"\">"+E(t)+"</span>"}
function ul(a){return"<ul style=\"margin:8px 0;padding-left:20px;color:var(--mute)\">"+a.map(function(x){return"<li>"+E(x)+"</li>"}).join("")+"</ul>"}
function st(l,v,hl){return"<div class=\"stat"+(hl?" hl":"")+"\"><span>"+l+"</span><b>"+v+"</b></div>"}
function upd(id,fn){var a=ld();a.forEach(function(x){if(x.id===id)fn(x)});return sv(a)}
function files(x){var r=x.resp;if(!r||!r.files||!r.files.length)return"";var on=r.until>Date.now();
 return"<p style=\"margin-top:10px\"><b>Documents</b> · "+(on?"access until "+fd(r.until):"access ended "+fd(r.until))+"</p><ul style=\"margin:8px 0;padding-left:20px\">"+r.files.map(function(f){return"<li>"+(on&&OK.test(f.data)?"<a download=\""+E(f.name)+"\" href=\""+E(f.data)+"\">"+E(f.title)+"</a>":E(f.title))+"</li>"}).join("")+"</ul>"}

/* Doctor and NGO: ask for documents */
var SL={pending:["Waiting for patient","n"],sent:["Documents received",""],received:["Marked received","g"],declined:["Patient declined","g"]};
function sentCard(x){var s=SL[x.status]||SL.pending;
 var h="<div class=\"req\"><b>"+E(x.toName)+"</b>"+pill(s[0],s[1])+"<p>Asked "+fd(x.created)+"</p>"+ul(x.docs);
 if(x.note)h+="<p>“"+E(x.note)+"”</p>";
 h+=files(x);
 if(x.resp&&x.resp.note)h+="<p>Patient’s note: "+E(x.resp.note)+"</p>";
 if(x.status==="sent")h+="<div class=\"row\"><button class=\"btn b\" type=\"button\" data-h=\"recv\" data-id=\""+E(x.id)+"\">Mark received</button></div>";
 return h+"</div>"}
function panel(r){var m=me(),mine=ld().filter(function(x){return x.by===m.email}).sort(function(a,b){return b.created-a.created});
 var h="<h3 class=\"dt\">Ask a patient for documents</h3><div class=\"panel p\" id=\"hh-ask\" style=\"max-width:720px\"><label>Patient<select id=\"ha-to\">"+PT.map(function(p){return"<option value=\""+p[0]+"\">"+E(p[1])+"</option>"}).join("")+"</select></label>"
 +"<b style=\"font-size:15px\">Documents you need</b><div class=\"chips\" id=\"ha-docs\">"+DOC[r].map(function(d){return"<label><input type=\"checkbox\" value=\""+E(d)+"\">"+E(d)+"</label>"}).join("")+"</div>"
 +"<label>Another document that is not listed<small>Optional. Separate with commas.</small><input id=\"ha-other\" maxlength=\"160\"></label>"
 +"<label>Why do you need them?<textarea id=\"ha-note\" maxlength=\"300\"></textarea></label>"
 +"<button class=\"btn\" type=\"button\" data-h=\"send\">Send request</button><p class=\"err\" id=\"ha-err\" role=\"alert\"></p></div>"
 +"<h3 class=\"dt\">Document requests you sent</h3>";
 return h+(mine.length?"<div class=\"dgrid\">"+mine.map(sentCard).join("")+"</div>":"<p class=\"note\">None yet.</p>")}

/* Patient: request tracker */
function RL(x){return x&&x.resolved===true?" ✓ You marked this as solved.":(x&&x.stillNeeds===true?" You told us you still need help.":"")}
function liveCard(t,s,map,line,note){return"<div class=\"req\"><b>"+t+"</b>"+pill(map[s]||s,s==="new"?"n":(s==="closed"||s==="delivered"||s==="completed")?"g":"")+"<p>"+E(line)+"</p>"+(note?"<p>"+E(note)+"</p>":"")+"</div>"}
function form(x){var id=E(x.id);
 return"<div class=\"panel b\" style=\"padding:20px;margin-top:12px\" data-f=\"1\">"+x.docs.map(function(d){return"<label>"+E(d)+"<small>Skip it if you do not have it.</small><input type=\"file\" data-t=\""+E(d)+"\" accept=\""+AC+"\"></label>"}).join("")
 +"<div class=\"xs\"></div><button class=\"btn ol\" type=\"button\" data-h=\"add\" style=\"width:auto;margin-bottom:18px\">+ Add another document</button>"
 +"<label>Share for<select class=\"fd\"><option value=\"1\">1 day</option><option value=\"7\" selected>7 days</option><option value=\"30\">30 days</option></select></label>"
 +"<label>Message to "+E(x.byName)+"<small>Optional. Also used as your reason if you decline.</small><textarea class=\"fn\" maxlength=\"300\"></textarea></label>"
 +"<label class=\"ck\"><input type=\"checkbox\" class=\"fo\"><span>I agree to share the documents I add with "+E(x.byName)+" for the time I chose.</span></label>"
 +"<div class=\"row\"><button class=\"btn b\" type=\"button\" data-h=\"yes\" data-id=\""+id+"\">Accept and send</button><button class=\"btn ol\" type=\"button\" data-h=\"no\" data-id=\""+id+"\">Decline</button></div><p class=\"err\" role=\"alert\"></p></div>"}
function docCard(x){var r=x.resp,on=r&&r.until>Date.now(),s;
 if(x.status==="pending")s=["Waiting for your reply","n"];else if(x.status==="declined")s=["You declined","g"];else s=on?[x.status==="received"?"Received by "+x.byName:"Documents shared",""]:["Sharing ended","g"];
 var h="<div class=\"req"+(x.status==="pending"?" wide":"")+"\"><b>"+E(x.byName)+" ("+(x.role==="ngo"?"NGO":"Doctor")+") asked for documents</b>"+pill(s[0],s[1])+"<p>Asked "+fd(x.created)+"</p>"+ul(x.docs);
 if(x.note)h+="<p>“"+E(x.note)+"”</p>";
 if(x.status==="pending")return h+form(x)+"</div>";
 if(x.status==="declined"&&r&&r.note)h+="<p>Your reason: "+E(r.note)+"</p>";
 h+=files(x);
 if(on)h+="<div class=\"row\"><button class=\"btn ol\" type=\"button\" data-h=\"stop\" data-id=\""+E(x.id)+"\">Stop sharing now</button></div>";
 return h+"</div>"}
function patient(){var m=me(),a=ld().filter(function(x){return x.to===m.email}),it=[],c=live.call,g=live.aid;
 a.forEach(function(x){it.push({t:x.created,p:x.status==="pending",h:docCard(x)})});
 if(c)it.push({t:c.created||0,p:c.status==="new"||c.status==="no-answer",h:liveCard("Doctor call request",c.status,CS,c.stage+" · call in "+c.lang+", "+c.time,(c.notes?"Doctor’s notes: "+c.notes:"")+RL(c))});
 if(g)it.push({t:g.created||0,p:g.status==="new"||g.status==="matched",h:liveCard("Help request to an NGO",g.status,AS,"Needs: "+(g.items||[]).join(", "),(g.notes?"NGO note: "+g.notes:"")+RL(g))});
 var q=live.mh;if(q)it.push({t:q.created||0,p:q.status==="new"||q.status==="scheduled",h:liveCard("Psychologist session request",q.status,MS,q.topic+" · "+q.mode+" in "+q.lang+", "+q.time,(q.appt?"Appointment: "+q.appt+". ":"")+(q.notes?"Psychologist’s note: "+q.notes:"")+RL(q))});
 it.sort(function(x,y){return(y.p-x.p)||(y.t-x.t)});
 var w=a.filter(function(x){return x.status==="pending"}).length,open=it.filter(function(x){return x.p}).length;
 return"<div class=\"stats\">"+st("Open requests",open,1)+st("Asking you for documents",w)+st("All requests",it.length)+"</div>"
 +"<div class=\"row\" style=\"margin:0 0 22px\"><a class=\"btn\" href=\"#medical\">Book a doctor call</a><a class=\"btn b\" href=\"#aid\">Ask for help</a><a class=\"btn ol\" href=\"#vault\">Open my vault</a></div>"
 +"<h3 class=\"dt\">Request tracker</h3>"+(it.length?"<div class=\"dgrid\">"+it.map(function(x){return x.h}).join("")+"</div>":"<p class=\"note\">Nothing here yet. Doctor calls, help requests and document requests from doctors or NGOs will show up here.</p>")}

function send(m){var er=$("#ha-err"),to=$("#ha-to"),d=[];
 document.querySelectorAll("#ha-docs input:checked").forEach(function(i){d.push(i.value)});
 $("#ha-other").value.split(",").forEach(function(s){s=s.trim();if(s)d.push(s.slice(0,60))});
 if(!d.length){er.textContent="Choose or add at least one document.";return}
 var a=ld();a.push({id:"r"+Date.now().toString(36),to:to.value,toName:to.options[to.selectedIndex].text,by:m.email,byName:m.name,role:m.role,docs:d,note:$("#ha-note").value.trim(),status:"pending",created:Date.now()});
 if(!sv(a)){er.textContent="Could not save the request.";return}rd()}
async function reply(k,id,box){var er=$(".err",box),out=[];er.textContent="";
 var note=$(".fn",box).value.trim();
 if(k==="no"){upd(id,function(x){x.status="declined";x.resp={note:note,at:Date.now()}});return rd()}
 try{for(var inp of box.querySelectorAll("input[type=file]")){var f=inp.files[0];if(!f)continue;
  var ex=inp.closest(".ex"),t=inp.dataset.t||(ex&&$("input[type=text]",ex).value.trim())||f.name;
  if(MT.indexOf(f.type)<0){er.textContent="Only JPG, PNG, WebP or PDF files can be added.";return}
  if(f.size>1048576){er.textContent=f.name+" is over 1 MB.";return}
  out.push({title:t,name:f.name,data:await new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(r.result)};r.onerror=rej;r.readAsDataURL(f)})})}}
 catch(x){er.textContent="Could not read a file.";return}
 if(!out.length){er.textContent="Add at least one document, or choose Decline.";return}
 if(!$(".fo",box).checked){er.textContent="Please tick the box to agree to share.";return}
 var days=+$(".fd",box).value;
 if(!upd(id,function(x){x.status="sent";x.resp={files:out,note:note,at:Date.now(),until:Date.now()+days*864e5}})){er.textContent="Browser storage is full. Try smaller files.";return}rd()}
document.addEventListener("click",function(e){var b=e.target.closest("button[data-h]"),m=me();if(!b||!m)return;
 var k=b.dataset.h,id=b.dataset.id,box=b.closest("[data-f]");
 if(k==="send")send(m);
 else if(k==="recv"){upd(id,function(x){x.status="received"});rd()}
 else if(k==="stop"){upd(id,function(x){if(x.resp)x.resp.until=Date.now()});rd()}
 else if(k==="add"){var d=document.createElement("div");d.className="ex";d.innerHTML="<label>Other document name<input type=\"text\" maxlength=\"80\" placeholder=\"For example, discharge summary\"></label><label>File<input type=\"file\" accept=\""+AC+"\"></label>";$(".xs",box).appendChild(d)}
 else if(k==="yes"||k==="no")reply(k,id,box)});
function soft(){var f=document.activeElement;if(f&&f.closest&&f.closest("[data-f],#hh-ask"))return;rd()}
window.addEventListener("storage",function(e){if(e.key===K)soft()});
(async function(){try{if(typeof claude==="undefined"||!claude.use)return;
 var db=await claude.use("db"),u=await claude.use("user"),id=await u.id();
 db.doc("requests/"+id).onSnapshot(function(s){live.call=s.exists?s.data():null;soft()},function(){});
 db.doc("aid/"+id).onSnapshot(function(s){live.aid=s.exists?s.data():null;soft()},function(){});
 db.doc("mh/"+id).onSnapshot(function(s){live.mh=s.exists?s.data():null;soft()},function(){})}catch(e){}})();
window.HHD={patient:patient,panel:panel};
})();
;

/* ---- script 19 ---- */
(function(){
var COLS=[["partners","Join requests"],["requests","Doctor calls"],["aid","NGO aid"],["mh","Psychologist"],["contact","Messages"]],rows={},cur="partners",term="",box=null,ch=null,styled=false,cerr="";
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function css(){if(styled)return;styled=true;var s=document.createElement("style");s.textContent=".fl-tabs{display:flex;gap:12px;flex-wrap:wrap;margin:6px 0 18px}.fl-tab{border:0;border-radius:18px;background:#fff;color:#2b1740;padding:14px 22px;text-align:left;min-width:160px;cursor:pointer;font:inherit;box-shadow:0 1px 0 #e4d4df}.fl-tab small{display:block;font-weight:600;color:#6b5a78}.fl-tab strong{font-size:28px}.fl-tab[aria-selected=true]{background:#c93a74;color:#fff}.fl-tab[aria-selected=true] small{color:#ffe3ef}.fl-bar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}.fl-bar input{flex:1;min-width:220px;height:48px;border-radius:14px;border:1.5px solid #e4d4df;padding:0 16px;font:inherit;background:#fff;color:#2b1740}.fl-item{background:#fff;color:#2b1740;border-radius:18px;padding:20px 24px;margin-bottom:14px;box-shadow:0 1px 0 #e4d4df}.fl-top{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline;margin-bottom:12px}.fl-top h3{margin:0;font-size:19px}.fl-when{color:#8a7a96;font-size:13px}.fl-pill{display:inline-block;border-radius:999px;background:#f4dbe8;color:#8d2a56;font-weight:700;font-size:12px;padding:4px 12px;margin-left:8px}.fl-kv{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px 24px}.fl-kv div{font-size:14px;overflow-wrap:anywhere}.fl-kv b{display:block;font-size:12px;color:#8a7a96;text-transform:uppercase;letter-spacing:.04em;margin-bottom:2px}.fl-empty{text-align:center;color:#6b5a78;padding:48px 0}";document.head.appendChild(s)}
function when(r){return r.data.created||r.data.updated||Date.parse(r.updated_at)||0}
function human(k){return k.replace(/([A-Z])/g," $1").replace(/[_-]/g," ").replace(/^./,function(c){return c.toUpperCase()})}
function val(v){if(v==null||v==="")return "";if(typeof v==="object")v=Array.isArray(v)&&v.every(function(x){return typeof x!=="object"})?v.join(", "):JSON.stringify(v);v=String(v);if(v.indexOf("data:")===0)return "[file attached]";return v.length>300?v.slice(0,300)+"...":v}
var HID={created:1,updated:1,status:1};
function title(r){var d=r.data,k=["name","n","fullName","org","organisation","orgName","clinic"];for(var i=0;i<k.length;i++)if(d[k[i]])return String(d[k[i]]);return r.path.split("/").pop().slice(0,8)}
async function load(){for(var i=0;i<COLS.length;i++){if(COLS[i][0]==="contact"){var cm=await HH_SB.from("contact_messages").select("id,name,contact,message,created_at");cerr=cm.error?cm.error.message:"";rows.contact=(cm.data||[]).map(function(m){return{path:"contact/"+m.id,updated_at:m.created_at,data:{name:m.name,contact:m.contact,message:m.message,created:Date.parse(m.created_at)}}});continue}var r=await HH_SB.from("docs").select("path,data,updated_at").eq("coll",COLS[i][0]);rows[COLS[i][0]]=r.data||[]}}
function csv(){var rs=rows[cur]||[],keys=[];rs.forEach(function(r){Object.keys(r.data).forEach(function(k){if(keys.indexOf(k)<0)keys.push(k)})});
 function q(v){return '"'+val(v).replace(/"/g,'""')+'"'}
 var out=[keys.map(q).join(",")];rs.forEach(function(r){out.push(keys.map(function(k){return q(r.data[k])}).join(","))});
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+out.join("\n")],{type:"text/csv"}));a.download="femcura-"+cur+".csv";a.click()}
function actions(r){var w=el("div","fl-act"),m=el("p","err"),uid=r.path.split("/").pop(),st=r.data.status||"new",role=/doctor/i.test(r.data.role||"")?"doctor":"ngo";
w.style.cssText="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px";
function mk(t,c,fn){var b=el("button","btn"+c,t);b.type="button";b.style.cssText="width:auto;padding:9px 18px;font-size:14px";b.addEventListener("click",async function(){b.disabled=true;m.textContent="";var x=await fn();if(x&&x.error){m.textContent="Could not save: "+x.error.message;b.disabled=false}else{await load();draw()}});w.appendChild(b)}
if(st!=="verified")mk("Accept as "+(role==="doctor"?"doctor":"NGO partner"),"",function(){return HH_SB.rpc("accept_partner",{p_user:uid,p_role:role,p_name:r.data.name||""})});
if(st==="new")mk("Decline"," ol",function(){return HH_SB.rpc("decline_partner",{p_user:uid})});
if(st==="verified")mk("Remove access"," ol",function(){return HH_SB.rpc("remove_partner",{p_user:uid})});
w.appendChild(m);return w}
function draw(){if(!box||!box.isConnected)return;var tabs=box.querySelector(".fl-tabs"),list=box.querySelector(".fl-list");tabs.textContent="";list.textContent="";
 COLS.forEach(function(c){var b=el("button","fl-tab");b.type="button";b.setAttribute("aria-selected",c[0]===cur);b.appendChild(el("small",null,c[1]));b.appendChild(el("strong",null,String((rows[c[0]]||[]).length)));b.addEventListener("click",function(){cur=c[0];draw()});tabs.appendChild(b)});
 var rs=(rows[cur]||[]).slice().sort(function(a,b){return when(b)-when(a)});
 if(term)rs=rs.filter(function(r){return JSON.stringify(r.data).toLowerCase().indexOf(term)>-1});
 if(!rs.length){list.appendChild(el("div","fl-empty",cur==="contact"&&cerr?"Messages could not be loaded ("+cerr+"). Run messages-setup.sql in Supabase.":term?"Nothing matches your search.":"Nothing here yet."));return}
 rs.forEach(function(r){var it=el("div","fl-item"),top=el("div","fl-top"),h=el("h3",null,title(r));
  if(r.data.status)h.appendChild(el("span","fl-pill",String(r.data.status)));top.appendChild(h);
  var w=when(r);top.appendChild(el("span","fl-when",w?new Date(w).toLocaleString():""));it.appendChild(top);
  var kv=el("div","fl-kv");Object.keys(r.data).forEach(function(k){if(HID[k])return;var raw=r.data[k],v=val(raw);if(!v)return;var d=el("div");d.appendChild(el("b",null,human(k)));
   if(typeof raw==="string"&&(raw.indexOf("data:")===0||/^https?:\/\//.test(raw))){var vb=el("button","btn ol","View document");vb.type="button";vb.addEventListener("click",function(){if(raw.indexOf("data:")!==0){window.open(raw,"_blank","noopener");return}var w=window.open("","_blank");fetch(raw).then(function(x){return x.blob()}).then(function(b){var u=URL.createObjectURL(b);if(w)w.location=u;else location.href=u})});d.appendChild(vb)}
   else d.appendChild(document.createTextNode(v));kv.appendChild(d)});
  it.appendChild(kv);if(cur==="partners")it.appendChild(actions(r));list.appendChild(it)})}
window.HHFounder=function(c){box=c;term="";css();c.textContent="";
 if(!window.HH_SB){c.appendChild(el("p","note","The backend is not connected."));return}
 c.appendChild(el("p","note","Signed in as the owner. These are the real submissions from your site, updated live. Open Join requests to accept doctors and NGOs."));
 c.appendChild(el("div","fl-tabs"));
 var bar=el("div","fl-bar"),q=el("input");q.type="search";q.placeholder="Search name, city, status, anything...";q.addEventListener("input",function(){term=q.value.trim().toLowerCase();draw()});
 var b=el("button","btn ol","Download CSV");b.type="button";b.addEventListener("click",csv);bar.appendChild(q);bar.appendChild(b);c.appendChild(bar);c.appendChild(el("div","fl-list"));
 load().then(draw);if(ch)HH_SB.removeChannel(ch);
 ch=HH_SB.channel("fl-"+Date.now()).on("postgres_changes",{event:"*",schema:"public",table:"docs"},function(){load().then(draw)}).on("postgres_changes",{event:"*",schema:"public",table:"contact_messages"},function(){load().then(draw)}).subscribe()}
})();
;

/* ---- script 20 ---- */
(function(){
function $(i){return document.getElementById(i)}
var U={};
var cur=null;try{cur=sessionStorage.getItem("hh-user");var su=JSON.parse(sessionStorage.getItem("hh-u")||"null");if(cur&&su)U[cur]=su}catch(e){}if(!U[cur])cur=null;
var LBL={patient:"My profile",founder:"Founder dashboard",doctor:"Doctor dashboard",ngo:"NGO dashboard"};
var ST={new:"New",called:"Called",noans:"No answer",closed:"Closed",matched:"Matched",delivered:"Delivered",verified:"Verified",declined:"Declined"},CL={new:"n",noans:"g",closed:"g",delivered:"g",declined:"g"};
var APP=[{n:"Dr. Kavita Rao",r:"Doctor",o:"City Hospital, Pune",g:"SAMPLE-001",s:"new"},{n:"Dr. Arjun Menon",r:"Doctor",o:"Community clinic, Kochi",g:"SAMPLE-002",s:"new"},{n:"Seva Foundation",r:"NGO",o:"Delhi",g:"SAMPLE-003",s:"new"},{n:"Asha Jyoti Trust",r:"NGO",o:"Lucknow",g:"SAMPLE-004",s:"verified"}];
var REQ=[{n:"Sunita D.",a:"26",l:"Hindi",t:"Best time: morning",g:"Pregnant",c:"Swelling in the feet at 7 months",p:"+91 90000 00001",s:"new"},{n:"Priya M.",a:"19",l:"Marathi",t:"Best time: evening",g:"Periods and cycle",c:"Very painful periods for 3 months",p:"+91 90000 00002",s:"new"},{n:"Lakshmi R.",a:"31",l:"Tamil",t:"Best time: afternoon",g:"New mother",c:"Baby is not feeding well",p:"+91 90000 00003",s:"noans"},{n:"Fatima S.",a:"24",l:"Hindi",t:"Best time: morning",g:"Pregnant",c:"Advice on iron tablets",p:"+91 90000 00004",s:"called"}];
var AID=[{n:"Rekha P.",p:"Sitapur, Uttar Pradesh",i:["Newborn care kit","Sanitary pads"],s:"new"},{n:"Meena K.",p:"Bhilwara, Rajasthan",i:["Nutrition support"],s:"new"},{n:"Anjali T.",p:"Nashik, Maharashtra",i:["Travel help to hospital"],s:"matched"},{n:"Savita B.",p:"Gaya, Bihar",i:["Help with scheme forms"],s:"delivered"}];
var D={APP:APP,REQ:REQ,AID:AID};
function pill(s){return '<span class="pill '+(CL[s]||"")+'">'+ST[s]+"</span>"}
function stat(l,v,h){return '<div class="stat'+(h?" hl":"")+'"><span>'+l+"</span><b>"+v+"</b></div>"}
function n(a,s){return a.filter(function(x){return x.s===s}).length}
function btn(l,i,s,t,c){return '<button class="btn'+(c||"")+'" type="button" data-l="'+l+'" data-i="'+i+'" data-s="'+s+'">'+t+"</button>"}
function drawF(){return `<div class="stats">${stat("Applications waiting",n(APP,"new"),1)}${stat("Verified partners",n(APP,"verified"))}${stat("Open doctor requests",n(REQ,"new")+n(REQ,"noans"))}${stat("Open aid requests",AID.length-n(AID,"delivered"))}</div><h3 class="dt">Partner applications</h3><div class="dgrid">${APP.map((a,i)=>`<div class="req"><b>${a.n}</b>${pill(a.s)}<p>${a.r} · ${a.o}</p><p>Registration no. ${a.g}</p>${a.s==="new"?`<div class="row">${btn("APP",i,"verified","Verify")}${btn("APP",i,"declined","Decline"," ol")}</div>`:""}</div>`).join("")}</div>`}
function drawD(){return `<div class="stats">${stat("New requests",n(REQ,"new"),1)}${stat("Called",n(REQ,"called"))}${stat("No answer",n(REQ,"noans"))}${stat("Closed",n(REQ,"closed"))}</div><h3 class="dt">Callback requests</h3><div class="dgrid">${REQ.map((r,i)=>{var a=r.s==="new"||r.s==="noans"?btn("REQ",i,"called","Mark called")+btn("REQ",i,"noans","No answer"," ol"):r.s==="called"?btn("REQ",i,"closed","Mark closed"):"";return `<div class="req"><b>${r.n}</b>${pill(r.s)}<p>${r.a} years · ${r.l} · ${r.t}</p><p>${r.g}: “${r.c}”</p><p><a href="tel:${r.p.replace(/\D/g,"")}">${r.p}</a></p>${a?`<div class="row">${a}</div>`:""}</div>`}).join("")}</div>`}
function drawN(){return `<div class="stats">${stat("New requests",n(AID,"new"),1)}${stat("Matched",n(AID,"matched"))}${stat("Delivered",n(AID,"delivered"))}${stat("Total",AID.length)}</div><h3 class="dt">Aid requests</h3><div class="dgrid">${AID.map((a,i)=>`<div class="req"><b>${a.n}</b>${pill(a.s)}<p>${a.p}</p><p>Needs: ${a.i.join(", ")}</p>${a.s==="new"?`<div class="row">${btn("AID",i,"matched","Accept request")}</div>`:a.s==="matched"?`<div class="row">${btn("AID",i,"delivered","Mark delivered")}</div>`:""}</div>`).join("")}</div>`}
var DR={patient:function(){return HHD.patient()},founder:drawF,doctor:drawD,ngo:drawN};
function draw(p){
if(p==="patient"){var tp=$("d-patient");tp.textContent="";var cp=document.createElement("div");tp.appendChild(cp);if(window.HHPatient)HHPatient(cp);return}
if(p==="doctor"||p==="ngo"){var dk=document.getElementById(p==="doctor"?"dr":"ng"),tg=$("d-"+p);tg.textContent="";var ip=document.createElement("p");ip.className="note dh";ip.textContent=p==="doctor"?"Signed in as "+cur+". These are the real call requests. Call the person, tick the conditions and save.":"Signed in as "+cur+". These are the real help requests. Contact the person, update the status and save.";tg.appendChild(ip);if(dk){dk.style.marginTop="0";tg.appendChild(dk)}else{var np=document.createElement("p");np.className="note";np.textContent="Loading requests…";tg.appendChild(np)}return}
if(p==="founder"){$("d-founder").innerHTML='<div id="fl"></div>';if(window.HHFounder)HHFounder($("fl"));return}$("d-"+p).innerHTML='<p class="note dh">Signed in as '+cur+'. This dashboard shows sample records so you can test the layout.</p>'+DR[p]()+(p==="doctor"||p==="ngo"?HHD.panel(p):"")}
function bar(){var a=$("auth");a.textContent="";function el(t,x){var e=document.createElement(t);e.textContent=x;return e}
if(!cur){var l=el("a","Sign in");l.href="#login";a.appendChild(l);return}
var u=U[cur];if(LBL[u.r]){var d=el("a",LBL[u.r]);d.href="#"+u.r;a.appendChild(d)}else a.appendChild(el("span","Hi, "+u.n));
var b=el("button","Sign out");b.type="button";b.addEventListener("click",function(){cur=null;try{sessionStorage.removeItem("hh-user");sessionStorage.removeItem("hh-u")}catch(e){}if(window.HH_SB)HH_SB.auth.signOut().then(function(){location.reload()});bar();location.hash="home"});a.appendChild(b)}
function guard(){var p=location.hash.slice(1);if(LBL[p]){if(!cur||U[cur].r!==p){location.hash="login";return}draw(p)}}
function say(t){$("lg-err").textContent=t}
async function adopt(user,route){if(!user||!window.HH_SB){cur=null;bar();return}
var st=await HH_SB.from("staff").select("role,name").eq("user_id",user.id).maybeSingle(),md=user.user_metadata||{},key=user.phone?"+"+user.phone:(user.email||user.id),role=st.data?st.data.role:"patient";
U[key]={r:role,n:st.data?st.data.name:(md.full_name||md.name||"there")};cur=key;bar();
if(route)location.hash=LBL[role]?role:"mental";else guard()}
$("lg-g").addEventListener("click",async function(){say("");if(!window.HH_SB){say("Sign in is not connected yet.");return}
var r=await HH_SB.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname+"#login"}});if(r.error)say("Google sign in failed. Please try again.")});
if(window.HH_SB){HH_SB.auth.getSession().then(function(r){var u=r.data.session&&r.data.session.user;adopt(u,!!u&&location.hash==="#login")})}
document.addEventListener("click",function(e){var b=e.target.closest("button[data-l]");if(!b||!cur)return;D[b.dataset.l][+b.dataset.i].s=b.dataset.s;draw(U[cur].r)});
window.HHD_me=function(){return cur?{email:cur,role:U[cur].r,name:U[cur].n}:null};window.HHD_redraw=function(){if(cur&&LBL[U[cur].r]&&location.hash.slice(1)===U[cur].r)draw(U[cur].r)};
bar();guard();window.addEventListener("hashchange",guard);
})();
;

/* ---- script 21 ---- */
(function(){
var S=[["Childhood", "0–9", 0, 10, "#c93a74", ["Malnutrition and anaemia", "Diarrhoea and chest infections", "Missed vaccines", "Worm infections"], "Complete every vaccine on time and give balanced home-cooked food."], ["Adolescence", "10–19", 10, 10, "#f4b6cf", ["Iron-deficiency anaemia", "Irregular or painful periods", "Reproductive tract infections", "Anxiety and low mood", "Teenage pregnancy risks"], "Take iron and folic acid tablets, and learn about periods and hygiene without shame."], ["Young adulthood", "20–34", 20, 15, "#2fb3a6", ["Anaemia", "PCOS", "Thyroid problems", "Pre-eclampsia and gestational diabetes", "Postpartum depression"], "Go for regular antenatal check-ups, take iron and folic acid, and plan the gap between children."], ["Midlife", "35–49", 35, 15, "#a6e0d9", ["Fibroids and heavy periods", "Diabetes and high blood pressure", "Breast and cervical cancer", "Thyroid problems", "Early perimenopause"], "Check blood pressure and sugar every year, and get breast and cervical screening."], ["Menopause years", "50–64", 50, 15, "#c93a74", ["Hot flushes and poor sleep", "Weak bones (osteoporosis)", "Heart disease", "Diabetes", "Breast, cervical and ovarian cancer"], "Get bone, heart and cancer checks, and eat calcium and vitamin D rich foods."], ["Later life", "65+", 65, 25, "#f4b6cf", ["Fractures and weak bones", "Heart disease and stroke", "Arthritis", "Memory loss", "Cataract and hearing loss"], "Make the home fall-proof, and check eyes, heart and blood pressure every year."]],Y=565.5/90,ring=document.querySelector(".ring"),cs=ring.querySelectorAll("circle[data-i]"),dot=ring.querySelector(".dot"),sm=document.querySelector(".mid small"),mb=document.querySelector(".mid b"),ul=document.getElementById("era-l"),ed=document.getElementById("era-d"),cur=2,timer=null;
function show(i){
 cur=i;var d=S[i];
 cs.forEach(function(c,k){c.classList.toggle("on",k===i)});
 sm.textContent="Age "+d[1];mb.textContent=d[0];
 var f=(d[2]+d[3]/2)/90*2*Math.PI;
 dot.setAttribute("cx",(120+90*Math.sin(f)).toFixed(1));dot.setAttribute("cy",(120-90*Math.cos(f)).toFixed(1));
 ul.textContent="";d[5].forEach(function(x){var li=document.createElement("li");li.textContent=x;li.className="eraq";li.tabIndex=0;li.setAttribute("role","link");li.title="Read causes, precautions and treatment";var go=function(){if(window.HH_openCondition)HH_openCondition(x)};li.addEventListener("click",go);li.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}});ul.appendChild(li)});
 ed.textContent=d[6];
}
function stop(){if(timer){clearInterval(timer);timer=null}}
cs.forEach(function(c,k){
 c.addEventListener("mouseenter",function(){stop();show(k)});
 c.addEventListener("focus",function(){stop();show(k)});
 c.addEventListener("click",function(){stop();show(k)});
 c.addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key==="ArrowDown"){e.preventDefault();cs[(k+1)%cs.length].focus()}else if(e.key==="ArrowLeft"||e.key==="ArrowUp"){e.preventDefault();cs[(k+cs.length-1)%cs.length].focus()}});
});
show(2);
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)timer=setInterval(function(){show((cur+1)%S.length)},4500);
})();
;

/* ---- script 22 ---- */
(function(){
var K="hh-profile";
function $(i){return document.getElementById(i)}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var CO=["Diabetes","High blood pressure","Thyroid problem","Anaemia","PCOS","Asthma","Heart problem","Epilepsy","Depression or anxiety"];
var TIPS={"Diabetes":["Ask your doctor about regular blood sugar checks and a diet plan. Tell the doctor before you plan a pregnancy.","Go with her to check-ups, help with her food plan, and remind her about medicines and tests."],
"High blood pressure":["Check your blood pressure regularly. In pregnancy, a severe headache, blurred vision or swelling needs a hospital the same day.","Learn these warning signs. If she has them in pregnancy, take her to a hospital at once or call 108."],
"Thyroid problem":["Take thyroid medicine exactly as prescribed, and ask about thyroid tests in pregnancy.","Remind her to take her medicine daily and to keep her test dates."],
"Anaemia":["Take iron and folic acid every day, and eat iron-rich food with vitamin C.","Make sure she eats well and takes her iron tablets. Share the heavy housework."],
"PCOS":["Track your cycle, and see a doctor if periods are irregular or if you want to conceive.","Be patient and supportive. Do not blame her. Healthy food and daily walking help."],
"Asthma":["Keep your inhaler with you and tell every doctor that you have asthma.","Keep her away from smoke and dust, and make sure her inhaler is always at hand."],
"Heart problem":["Talk to a doctor before pregnancy, and plan to deliver in a hospital with a specialist.","She needs a specialist doctor before and during pregnancy. Plan a hospital delivery."],
"Epilepsy":["Never stop your medicine on your own. Talk to a doctor before pregnancy.","Make sure she never misses a dose. If she has a fit, lay her on her side, put nothing in her mouth, and call 108."],
"Depression or anxiety":["You are not alone. See Mental support, or call Tele-MANAS on 14416.","Listen without judging, never call it weakness, and help her get care. Tele-MANAS is 14416."]};
var ST={w:[["none","None of these"],["pregnant","I am pregnant"],["new","I have a baby under 1 year"],["trying","I am trying to get pregnant"]],m:[["none","None of these"],["pp","My partner is pregnant"],["nf","We have a new baby"],["pl","We are planning a baby"]]};
var C={cycle:["Period tracker","Track your cycle and see your next period."],pregnancy:["Pregnancy tracker","Due date, weekly guidance and key dates."],guide:["Health guide","Diet, myths, after-birth care and breastfeeding."],medical:["Medical support","Book a free call with a volunteer doctor."],mental:["Mental support","A private mood check and free helplines."],vault:["Document vault","Keep scans and reports safe. Share only with your permission."],aid:["Financial aid","Check PMMVY and JSY, and ask for baby essentials."],family:["Family awareness","Gender sensitisation for the whole household."],partner:["How you can help","A guide for husbands, partners and families."]};
var PT=[["Supporting her in pregnancy","Go with her to check-ups and listen to the doctor|Remind her to take iron, folic acid and calcium tablets|Take over heavy work, fetching water and cooking when she is tired|Make sure she eats good food and not last|Keep smoke, tobacco and alcohol away from her|Plan the hospital, transport, money and a blood donor in advance|Learn the warning signs: heavy bleeding, severe headache, fits, less baby movement. Take her to a hospital and call 108"],
["Never pressure her about the baby\u2019s sex","The baby\u2019s sex depends on the father\u2019s sperm, not the mother|Finding out the sex before birth is against the law in India|Welcome a girl with the same joy as a boy"],
["After the baby comes","Do night duties: burp, change, bathe and rock the baby so she can sleep|Hold the baby skin to skin|Cook, clean and look after older children|Support breastfeeding only for the first 6 months. No water, honey or formula without a doctor\u2019s advice|Watch her for heavy bleeding, fever or foul discharge. Take her to a hospital if she has them|Plan the gap before the next child together, ideally 2 years or more"],
["If she feels low or anxious","Low mood for more than 2 weeks after birth may be postpartum depression. It is common and treatable|Listen without judging. Never say it is all in her head|Go with her to a doctor. Tele-MANAS, 14416, is free and open 24 hours|If she talks about harming herself or the baby, stay with her and call 112"],
["Periods and women\u2019s health","Periods are natural. Never make her sit apart or stop her normal life because of them|Buy sanitary pads without shame and keep the house supplied|Talk openly with your daughters and sons|Take her to a doctor for very heavy, very painful or missing periods"],
["Equality at home","Share housework and childcare|Decide about family size, money and her health together|Never hit, shout at or threaten her. If a woman is being hurt, the Women Helpline is 181|Treat daughters and sons the same"]];
function load(){try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}}
function put(p){try{localStorage.setItem(K,JSON.stringify(p))}catch(e){}}
var prof=load();
var step=0,busy=false,G="",pgs=function(){return document.querySelectorAll("#ob .pg")};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
window.HH_applyBasic=function(b){prof=Object.assign({g:"",name:"",age:"",st:"none",lmp:"",conds:[],sym:"",notes:"",saved:Date.now()},prof||{},b);put(prof);render();renderPt();apply()};
function openOb(){if(window.HH_openBasic)HH_openBasic()}
window.HH_openOb=openOb;window.HH_prof=function(){return prof};window.HH_CO=CO;window.HH_ST=ST;
window.HH_setHealth=function(o){prof=Object.assign({g:"",name:"",age:"",st:"none",lmp:"",conds:[],sym:"",notes:""},prof||{},o,{saved:Date.now()});put(prof);render();renderPt();apply();guard()};
function man(){return prof&&prof.g==="man"}
function apply(){
 var ad=!!prof&&+prof.age>=20;document.documentElement.dataset.adult=ad?"1":"0";document.documentElement.dataset.known=(prof&&+prof.age>0)?"1":"0";
 var vh=$("v-h");if(vh)vh.textContent=ad?"Keep Your Pregnancy Papers Safe. Share Only When You Say.":"Keep Your Health Papers Safe. Share Only When You Say.";
 var vt=$("v-type");if(vt){[].forEach.call(vt.options,function(o){if(/Ultrasound|Antenatal/.test(o.textContent)){o.hidden=!ad;o.disabled=!ad}});if(vt.selectedOptions[0]&&vt.selectedOptions[0].disabled)vt.selectedIndex=[].findIndex.call(vt.options,function(o){return !o.disabled})}
 var m=man();
 document.querySelectorAll('a[href="#cycle"],a[href="#pregnancy"],a[href="#vault"],a[href="#lifecycle"]').forEach(function(a){a.style.display=m?"none":""});
 document.querySelectorAll("a.pl").forEach(function(a){a.style.display=m?"":"none"});
}
function tips(p){
 if(!p||!p.conds||!p.conds.length)return null;var m=p.g==="man",d=h("div","tips");
 d.appendChild(h("b",null,m?"How you can support her health conditions":"Tips for your health conditions"));
 var u=h("ul");p.conds.forEach(function(c){if(TIPS[c])u.appendChild(h("li",null,c+": "+TIPS[c][m?1:0]))});d.appendChild(u);
 d.appendChild(h("p",null,"This is general advice. Please talk to a doctor."));d.lastChild.style.cssText="margin:10px 0 0;font-size:14px";return d;
}
function render(){
 var s=$("foryou"),p=prof;s.textContent="";var w=h("div","wrap");s.appendChild(w);
 if(!p){w.appendChild(h("p","tag p","For you"));w.appendChild(h("h2",null,"Get Content Made for You"));var b=h("button","btn","Tell us about you");b.type="button";b.style.maxWidth="260px";b.addEventListener("click",openOb);w.appendChild(b);return}
 var m=p.g==="man",a=+p.age||0,k,ad=m?a>=18:a>=20,st=ad?p.st:"none";
 if(m)k=st==="nf"?["partner","mental","guide","family"]:["partner","guide","family","mental"];
 else if(st==="pregnant")k=["pregnancy","guide","medical","vault","aid","family"];
 else if(st==="new")k=["mental","guide","medical","aid","vault","family"];
 else if(st==="trying")k=["cycle","guide","medical","mental"];
 else if(a&&a<20)k=["cycle","guide","mental","medical"];
 else if(a>=45)k=["guide","medical","mental","vault"];
 else k=["cycle","medical","guide","mental"];
 if(!m&&p.conds&&p.conds.length&&k.indexOf("medical")<0)k.splice(1,0,"medical");
 w.appendChild(h("p","tag p",p.name?"Welcome, "+p.name:(m?"How you can help":"Made for you")));
 w.appendChild(h("h2",null,m?"Be a Partner in Her Health":"Your Health, Your Pages"));
 var g=h("div","grid g3");
 k.forEach(function(x,i){var c=h("a","card "+(i%2?"b":"p"));c.href="#"+x;c.appendChild(h("h3",null,C[x][0]));c.appendChild(h("p",null,C[x][1]));g.appendChild(c)});
 w.appendChild(g);var t=ad?tips(p):null;if(t)w.appendChild(t);
 if(ad&&p.lmp&&(st==="pregnant"||st==="pp")){var ld=new Date(p.lmp+"T00:00:00");if(!isNaN(ld)){var ed=new Date(ld.getTime()+280*864e5),dd=h("div","tips");dd.appendChild(h("b",null,(m?"Her due date is about ":"Your due date is about ")+ed.toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})));dd.appendChild(h("p",null,"Worked out from the last period date. Only a doctor can confirm it."));dd.lastChild.style.cssText="margin:8px 0 0;font-size:14px";w.appendChild(dd)}}
 if(p.sym){var sy=h("div","tips");sy.appendChild(h("b",null,(m?"Symptoms she has: ":"Your symptoms: ")+p.sym));var sp=h("p",null,"Please talk to a doctor about these. Heavy bleeding, fits, severe pain or trouble breathing need a hospital now. Call 108.");sp.style.cssText="margin:8px 0 0;font-size:14px";sy.appendChild(sp);var sl=h("a",null,"Book a free doctor call");sl.href="#medical";sl.style.cssText="display:inline-block;margin-top:10px;color:var(--rose);font-weight:700";sy.appendChild(sl);w.appendChild(sy)}
 var e=h("button",null,"Edit my profile");e.type="button";e.style.cssText="background:none;border:0;color:var(--rose);font:600 15px inherit;cursor:pointer;margin-top:18px;padding:0;text-decoration:underline";e.addEventListener("click",openOb);w.appendChild(e);
}
function renderPt(){
 var hl=$("pt-hl"),box=$("pt");hl.textContent="";box.textContent="";
 var p=prof,open=p&&p.st==="nf"?2:0;
 if(p&&p.g==="man"){var t=tips(p);if(t)hl.appendChild(t);var say=p.st==="pp"?"Your partner is pregnant. Start with Supporting her in pregnancy.":p.st==="nf"?"You have a new baby. Start with After the baby comes.":"";if(say){var q=h("p",null,say);q.style.fontWeight="600";hl.insertBefore(q,hl.firstChild)}}
 PT.forEach(function(d,i){var dt=h("details");if(i===open)dt.open=true;dt.appendChild(h("summary",null,d[0]));var u=h("ul");d[1].split("|").forEach(function(x){u.appendChild(h("li",null,x))});dt.appendChild(u);box.appendChild(dt)});
 var l=h("p");l.style.margin="24px 0 0";var a=h("a",null,"Read more in Family awareness");a.href="#family";a.style.cssText="color:var(--rose);font-weight:700";l.appendChild(a);box.appendChild(l);
}
function guard(){if(man()&&["cycle","pregnancy","vault","lifecycle"].indexOf(location.hash.slice(1))>-1)location.hash="partner"}
window.addEventListener("hashchange",guard);
document.addEventListener("click",function(e){var b=e.target.closest("[data-age]");if(!b)return;
 if(b.dataset.age==="u"||(prof&&prof.age&&+prof.age<20)){var u=$("ag-u");if(u)u.hidden=false;return}
 if(window.HH_openBasic){HH_openBasic();setTimeout(function(){var x=document.getElementById("bm-age");if(x)x.focus()},150)}});
render();renderPt();apply();guard();
var sk=false;try{sk=sessionStorage.getItem("hh-skip")}catch(e){}
var vis=0;try{vis=+localStorage.getItem("hh-visits")||0;if(!sessionStorage.getItem("hh-vc")){vis++;localStorage.setItem("hh-visits",String(vis));sessionStorage.setItem("hh-vc","1")}}catch(e){}
if(vis>=2&&!prof&&!sk)setTimeout(function(){var bm=document.getElementById("bm"),sk2=false;try{sk2=sessionStorage.getItem("hh-skip")}catch(e){}if(!prof&&!sk2&&!window.HH_in&&(!bm||bm.hidden))openOb()},1200);
})();
;

/* ---- script 23 ---- */
(function(){
/* ===== TESTING ONLY: paste your Gemini API key between the quotes. Anyone who opens this file or the page source can read it. Before going live, remove it and use a server-side proxy. ===== */
var GEMINI_KEY="server",AI_PROXY="/api/ai";
function $(i){return document.getElementById(i)}
/* each page: where it is, what to say, and words people might use (English, Hindi, Hinglish) */
var R=[
{id:"cycle",n:"Period tracker",k:"period periods menstru cycle pms cramp pad sanitary missed late bleeding spotting पीरियड माहवारी मासिक mahwari masik mc মাসিক পিরিয়ড ঋতুস্রাব पाळी मासिक பீரியட் மாதவிடாய் పీరియడ్ నెలసరి రుతుస్రావం માસિક પીરિયડ ಮುಟ್ಟು ಪೀರಿಯಡ್ ಋತುಸ್ರಾವ ആർത്തവം പീരിയഡ് ਮਾਹਵਾਰੀ ਪੀਰੀਅਡ"},
{id:"pregnancy",n:"Pregnancy tracker",k:"pregnan baby due trimester week kick scan expecting गर्भ गर्भवती प्रेगनेंसी बच्चा garbh pregnant bachcha গর্ভ প্রেগন্যান্সি বাচ্চা गरोदर बाळ கர்ப்ப குழந்தை గర్భ బిడ్డ ప్రెగ్నెన్సీ ગર્ભ બાળક ಗರ್ಭ ಮಗು ഗർഭ കുഞ്ഞ് ਗਰਭ ਬੱਚਾ"},
{id:"book",n:"Book a free doctor call",k:"doctor appointment book consult callback checkup gynae gynec डॉक्टर अपॉइंटमेंट daktar ডাক্তার மருத்துவர் டாக்டர் డాక్టర్ వైద్య ડૉક્ટર ડોક્ટર ವೈದ್ಯ ಡಾಕ್ಟರ್ ഡോക്ടർ ਡਾਕਟਰ"},
{id:"medical",n:"Medical support",k:"medical hospital clinic treatment medicine sick pain fever infection इलाज अस्पताल दवा बीमार ilaj dawai bimar दर्द बुखार হাসপাতাল ওষুধ ব্যথা জ্বর दवाखाना औषध दुखणे ताप மருத்துவமனை மருந்து வலி காய்ச்சல் ఆసుపత్రి మందు నొప్పి జ్వరం હોસ્પિટલ દવા દુખાવો તાવ ಆಸ್ಪತ್ರೆ ಔಷಧ ನೋವು ಜ್ವರ ആശുപത്രി മരുന്ന് വേദന പനി ਹਸਪਤਾਲ ਦਵਾਈ ਦਰਦ ਬੁਖਾਰ"},
{id:"mental",n:"Mental support",k:"stress anxiety anxious depress sad lonely cry counsel psycholog therapy mental sleep tension तनाव उदास चिंता akeli udaas मानसिक ताण দুঃখ উদ্বেগ মানসিক চাপ மன அழுத்தம் கவலை சோகம் ఒత్తిడి ఆందోళన బాధ તણાવ ચિંતા ઉદાસ ಒತ್ತಡ ಆತಂಕ ದುಃಖ സമ്മർദ്ദ ഉത്കണ്ഠ സങ്കടം ਤਣਾਅ ਚਿੰਤਾ ਉਦਾਸ"},
{id:"vault",n:"Document vault",k:"document report record prescription upload vault file scan certificate दस्तावेज़ रिपोर्ट कागज kagaz রিপোর্ট নথি कागदपत्र அறிக்கை ஆவணம் ரிப்போர்ட் రిపోర్ట్ పత్రం રિપોર્ટ દસ્તાવેજ ವರದಿ ದಾಖಲೆ ರಿಪೋರ್ಟ್ റിപ്പോർട്ട് രേഖ ਰਿਪੋਰਟ ਦਸਤਾਵੇਜ਼"},
{id:"schemes",n:"Government schemes",k:"scheme yojana government sarkari jsy pmmvy benefit योजना सरकारी প্রকল্প সরকারি திட்டம் அரசு పథకం ప్రభుత్వ યોજના સરકારી ಯೋಜನೆ ಸರ್ಕಾರ പദ്ധതി സർക്കാർ ਯੋਜਨਾ ਸਰਕਾਰੀ"},
{id:"aid",n:"Financial aid",k:"money financial fund loan cost afford fees aid paisa पैसे पैसा मदद आर्थिक kharcha টাকা আর্থিক பணம் நிதி డబ్బు ఆర్థిక પૈસા આર્થિક ಹಣ ಆರ್ಥಿಕ പണം സാമ്പത്തിക ਪੈਸੇ ਪੈਸਾ ਵਿੱਤੀ"},
{id:"guide",n:"Health guide",k:"guide learn information nutrition diet food exercise hygiene tips जानकारी खाना आहार jaankari khana খাবার পুষ্টি তথ্য माहिती जेवण உணவு சத்து தகவல் ఆహారం పోషణ సమాచారం ખોરાક પોષણ માહિતી ಆಹಾರ ಪೋಷಣೆ ಮಾಹಿತಿ ഭക്ഷണം പോഷണ വിവരം ਖਾਣਾ ਖੁਰਾਕ ਜਾਣਕਾਰੀ"},
{id:"family",n:"Family awareness",k:"family husband partner mother-in-law in-laws parents परिवार पति सास pati saas পরিবার স্বামী कुटुंब नवरा குடும்பம் கணவர் కుటుంబం భర్త પરિવાર પતિ ಕುಟುಂಬ ಗಂಡ കുടുംബം ഭർത്താവ് ਪਰਿਵਾਰ ਪਤੀ"},
{id:"join",n:"Join us",k:"join volunteer ngo partner register work with जुड़ें"},
{id:"login",n:"Sign in",k:"login log sign account password profile लॉगिन"}
];
var SOS=/emergenc|urgent|faint|unconscious|heavy bleeding|suicid|kill myself|end my life|hurt me|beats me|abuse|violence|assault|आपात|खून बहुत|मारता|मारना|marta|marte|आत्महत्या|জরুরি|আত্মহত্যা|आणीबाणी|அவசர|தற்கொலை|అత్యవసర|ఆత్మహత్య|કટોકટી|ઇમરજન્સી|આત્મહત્યા|ತುರ್ತು|ಆತ್ಮಹತ್ಯೆ|അടിയന്തര|ആത്മഹത്യ|ਐਮਰਜੈਂਸੀ|ਖੁਦਕੁਸ਼ੀ|ambulance|एम्बुलेंस/i;
var log=$("ag-log"),inp=$("ag-in"),box=$("ag"),btn=$("ag-btn");
function say(html,me){if(window.HH_chatLog)HH_chatLog(!!me,html);var p=document.createElement("p");if(me){p.className="me";p.textContent=html}else p.innerHTML=html;log.appendChild(p);log.scrollTop=log.scrollHeight;return p}
function chips(list){var d=document.createElement("div");d.className="ag-chips";list.forEach(function(r){var b=document.createElement("button");b.type="button";b.textContent=nm(r);if(HL==="hi")b.classList.add("notranslate");b.onclick=function(){go(r)};d.appendChild(b)});log.appendChild(d);log.scrollTop=log.scrollHeight}
function go(r){say(T("Taking you to","आपको ले जा रहे हैं:")+" <a href=\"#"+r.id+"\">"+nm(r)+"</a>.");location.hash=r.id;if(innerWidth<700)setTimeout(close,900)}
/* built-in answers, used when no AI is available (for example on your own hosting) */
var A={
cycle:"A usual cycle is 21 to 35 days, with bleeding for 2 to 7 days. Stress, illness, weight change or travel can make a period a few days late. If it is more than a week late and pregnancy is possible, take a home test. See a doctor for very heavy bleeding, severe pain, or periods that stop for 3 months.",
pregnancy:"Register for antenatal checkups as early as you can and attend at least 4 visits. Take the iron and folic acid tablets your health worker gives you, and eat well. Go to a hospital at once for bleeding, severe headache, blurred vision, swelling of face or hands, fits, or if the baby moves less.",
book:"You can book a free call with a doctor in your language. Choose a time and the doctor calls you back. For an emergency, don’t wait for a call: dial 108.",
medical:"Free care is available at government health centres and through doctor calls on Femcura. Keep your reports in the document vault so any doctor can see them. For sudden severe pain, high fever or heavy bleeding, go to a hospital.",
mental:"Feeling stressed, low or anxious is common, especially during pregnancy and after birth, and help works. Tele-MANAS (14416) is a free helpline, open 24 hours a day. You can also book a session with a psychologist here.",
vault:"The document vault keeps your reports, prescriptions and scans in one private place. You choose which doctors can see them.",
schemes:"Government schemes such as Janani Suraksha Yojana (JSY) and PM Matru Vandana Yojana (PMMVY) give money support for pregnancy and delivery. Ask your ASHA worker or nearest health centre, and see the details here.",
aid:"If cost is stopping you from getting care, you can ask for financial help here. NGOs that partner with Femcura review each request.",
guide:"Eat a mix of grains, pulses, green vegetables, fruit and milk or eggs if you can. Drink clean water, wash hands, and change pads every 4 to 6 hours. The health guide has more by age and stage.",
family:"Family support makes a big difference. The family awareness page has simple things partners and relatives can do to help.",
join:"Doctors and NGOs can apply to help mothers through Femcura.",
login:"Sign in to save your trackers, bookings and documents."};
var HL="en";
function T(e,h){return HL==="hi"?h:e}
var RH={cycle:"पीरियड ट्रैकर",pregnancy:"प्रेग्नेंसी ट्रैकर",book:"मुफ़्त डॉक्टर कॉल बुक करें",medical:"चिकित्सा सहायता",mental:"मानसिक सहायता",vault:"दस्तावेज़ वॉल्ट",schemes:"सरकारी योजनाएँ",aid:"आर्थिक मदद",guide:"स्वास्थ्य गाइड",family:"परिवार जागरूकता",join:"जुड़ें",login:"साइन इन"};
function nm(r){return HL==="hi"&&RH[r.id]?RH[r.id]:r.n}
var X={cycle:"पीरियड्स मासिकधर्म महावारी",pregnancy:"गर्भावस्था प्रेग्नेंट डिलीवरी प्रसव",book:"डॉक्टर से बात कॉल बुक",medical:"अस्पताल इलाज बीमारी",mental:"डिप्रेशन घबराहट उदासी",schemes:"जननी मातृ वंदना",aid:"आर्थिक खर्च",guide:"खान-पान पोषण व्यायाम सफ़ाई",family:"रिश्तेदार",vault:"पर्ची"};
R.forEach(function(r){if(X[r.id])r.k+=" "+X[r.id]});
var AH={
cycle:"आम तौर पर चक्र 21 से 35 दिन का और खून 2 से 7 दिन का होता है। तनाव, बीमारी या वज़न बदलने से पीरियड कुछ दिन लेट हो सकता है। बहुत ज़्यादा खून, तेज़ दर्द, या 3 महीने तक पीरियड बंद रहें तो डॉक्टर को दिखाएँ।",
pregnancy:"जितनी जल्दी हो सके जाँच के लिए पंजीकरण कराएँ और कम से कम 4 बार जाँच करवाएँ। आशा दीदी से मिलने वाली आयरन-फ़ोलिक एसिड की गोलियाँ लें और अच्छा खाएँ। खून बहे, तेज़ सिरदर्द हो, धुंधला दिखे, चेहरे-हाथों में सूजन हो, दौरे पड़ें या बच्चा कम हिले, तो तुरंत अस्पताल जाएँ।",
book:"आप अपनी भाषा में डॉक्टर से मुफ़्त कॉल बुक कर सकती हैं। समय चुनें, डॉक्टर आपको वापस कॉल करेंगे। आपात स्थिति में कॉल का इंतज़ार न करें, 108 डायल करें।",
medical:"सरकारी स्वास्थ्य केंद्रों में और Femcura पर डॉक्टर कॉल से मुफ़्त सलाह मिलती है। अपनी रिपोर्ट दस्तावेज़ वॉल्ट में रखें ताकि कोई भी डॉक्टर देख सके। अचानक तेज़ दर्द, तेज़ बुखार या ज़्यादा खून बहे तो अस्पताल जाएँ।",
mental:"तनाव, उदासी या घबराहट महसूस होना आम है, ख़ासकर गर्भावस्था और प्रसव के बाद, और मदद से आराम मिलता है। Tele-MANAS (14416) मुफ़्त हेल्पलाइन है, 24 घंटे चालू रहती है। आप यहाँ मनोवैज्ञानिक के साथ सत्र भी बुक कर सकती हैं।",
vault:"दस्तावेज़ वॉल्ट में आपकी रिपोर्ट, पर्चियाँ और स्कैन एक निजी जगह रहते हैं। कौन-से डॉक्टर उन्हें देखें, यह आप तय करती हैं।",
schemes:"जननी सुरक्षा योजना (JSY) और प्रधानमंत्री मातृ वंदना योजना (PMMVY) गर्भावस्था और प्रसव के लिए आर्थिक मदद देती हैं। अपनी आशा दीदी या नज़दीकी स्वास्थ्य केंद्र से पूछें, और यहाँ पात्रता व कागज़ात देखें।",
aid:"अगर खर्च की वजह से इलाज रुक रहा है, तो आप यहाँ आर्थिक मदद माँग सकती हैं। Femcura से जुड़े NGO हर अनुरोध की जाँच करते हैं।",
guide:"अनाज, दालें, हरी सब्ज़ियाँ, फल और दूध मिलाकर खाएँ। साफ़ पानी पिएँ, हाथ धोएँ और पैड हर 4 से 6 घंटे में बदलें। उम्र और अवस्था के हिसाब से और जानकारी स्वास्थ्य गाइड में है।",
family:"परिवार का साथ बहुत फ़र्क़ डालता है। परिवार जागरूकता पेज में पति और रिश्तेदारों के लिए मदद के आसान तरीके हैं।",
join:"डॉक्टर और NGO Femcura के ज़रिए माताओं की मदद के लिए आवेदन कर सकते हैं।",
login:"अपने ट्रैकर, बुकिंग और दस्तावेज़ सहेजने के लिए साइन इन करें।"};
/* topic answers: checked first, so the same careful answer comes in Hindi or English */
var F=[
{k:[/danger sign|warning sign|red flag/i,/खतरे|ख़तरे|चेतावनी/],p:["pregnancy","medical"],
en:"Go to a hospital at once or call 108 if you have heavy bleeding, severe headache or blurred vision, fits, swelling of the face or hands, high fever, severe belly pain, water leaking early, or the baby moves much less.",
hi:"इनमें से कुछ भी हो तो तुरंत अस्पताल जाएँ या 108 पर कॉल करें: बहुत ज़्यादा खून बहना, तेज़ सिरदर्द या धुंधला दिखना, दौरे, चेहरे या हाथों में सूजन, तेज़ बुखार, पेट में तेज़ दर्द, समय से पहले पानी निकलना, या बच्चे की हलचल बहुत कम होना।"},
{k:[/kick|baby (is )?(moving|movement)|fetal movement|moves less/i,/हलचल|लात मार/,/halchal/i],p:["pregnancy"],
en:"You usually feel the baby move every day from about the 5th month. Learn your baby’s usual pattern. If movement is clearly less than usual or stops, don’t wait: go to a hospital the same day.",
hi:"पाँचवें महीने के आसपास से बच्चे की हलचल रोज़ महसूस होने लगती है। अपने बच्चे की आम हलचल पहचानें। अगर हलचल सामान्य से साफ़ कम हो या बंद हो जाए, तो इंतज़ार न करें, उसी दिन अस्पताल जाएँ।"},
{k:[/late period|period.{0,12}late|missed (a )?period|irregular|periods? (is |are )?(not|hasn)/i,/पीरियड.{0,10}(लेट|देर|नहीं आया|मिस)|लेट.{0,8}पीरियड|अनियमित/,/period nahi|periods nahi|period late|mahwari nahi/i],p:["cycle","book"],
en:"A usual cycle is 21 to 35 days, and a few days’ delay from stress, illness, travel or weight change is common. If it is more than a week late and pregnancy is possible, do a home pregnancy test with the first urine of the morning. See a doctor if you miss 3 periods in a row, or your cycles are often shorter than 21 or longer than 35 days.",
hi:"21 से 35 दिन का चक्र सामान्य है। तनाव, बीमारी, सफ़र या वज़न बदलने से पीरियड कुछ दिन लेट हो सकता है। अगर एक हफ़्ते से ज़्यादा देर हो और गर्भ की संभावना हो, तो सुबह के पहले पेशाब से घर पर प्रेग्नेंसी टेस्ट करें। लगातार 3 पीरियड छूटें या चक्र अक्सर 21 दिन से छोटा या 35 दिन से बड़ा हो, तो डॉक्टर को दिखाएँ।"},
{k:[/cramp|period pain|painful period|pain.{0,12}period|period.{0,12}pain/i,/दर्द.{0,12}(पीरियड|माहवारी)|(पीरियड|माहवारी).{0,12}दर्द|पेट दर्द/,/pet dard|mahwari.{0,8}dard/i],p:["cycle","book"],
en:"Mild cramps during periods are common. A warm water bag on the lower belly, light walking, rest and warm drinks can help. Ask a doctor or pharmacist before taking a painkiller. See a doctor if the pain stops your daily work, a pad soaks through in an hour, or the pain is new after years of easy periods.",
hi:"पीरियड्स में हल्का दर्द आम है। पेट के निचले हिस्से पर गर्म पानी की थैली रखें, हल्की सैर करें, आराम करें और गुनगुना पानी पिएँ। दर्द की दवा लेने से पहले डॉक्टर या फ़ार्मासिस्ट से पूछें। दर्द रोज़ के काम रोक दे, पैड एक घंटे में भीग जाए, या सालों बाद नया दर्द शुरू हो, तो डॉक्टर को दिखाएँ।"},
{k:[/ovulat|fertile|safe days|conceive|trying for (a )?baby/i,/ओव्यूलेशन|अंडोत्सर्ज|उपजाऊ|गर्भधारण/],p:["cycle"],
en:"Ovulation usually happens about 14 days before the next period. The fertile window is about 5 days before ovulation up to the day after. Cycles vary, so the tracker gives only an estimate, and it is not a safe method of birth control.",
hi:"अंडोत्सर्जन (ओव्यूलेशन) आमतौर पर अगले पीरियड से करीब 14 दिन पहले होता है। उपजाऊ दिन उससे लगभग 5 दिन पहले से अगले दिन तक माने जाते हैं। चक्र सबका अलग होता है, इसलिए ट्रैकर सिर्फ़ अनुमान देता है। यह गर्भनिरोध का सुरक्षित तरीका नहीं है।"},
{k:[/nausea|vomit|morning sickness/i,/उल्टी|मतली|जी मिचल/,/ulti|ji michl/i],p:["pregnancy","book"],
en:"Morning sickness is common in pregnancy. Eat small meals often, have a dry snack like roti or a biscuit before getting up, and sip ginger tea or lemon water. See a doctor if you cannot keep even water down, pass very little urine, or lose weight.",
hi:"गर्भावस्था में सुबह की उल्टी-मतली आम है। थोड़ा-थोड़ा करके कई बार खाएँ, उठने से पहले रोटी या बिस्किट जैसा सूखा नाश्ता लें, और अदरक की चाय या नींबू पानी घूँट-घूँट पिएँ। पानी भी न टिके, पेशाब बहुत कम आए या वज़न घटे, तो डॉक्टर को दिखाएँ।"},
{k:[/anaemi|anemi|haemoglobin|hemoglobin|\biron\b|weakness|feel(ing)? weak|tired/i,/खून की कमी|एनीमिया|हीमोग्लोबिन|आयरन|कमज़ोरी|कमजोरी|थकान/,/khoon ki kami|kamzori|kamjori/i],p:["guide","book"],
en:"Low iron (anaemia) causes tiredness, dizziness and a pale look. Take your iron tablet every day with something sour like lemon or amla, and keep tea or coffee away for an hour. Eat green leafy vegetables, chana, dates and jaggery. Get your haemoglobin tested, and see a doctor if you feel very breathless or faint.",
hi:"खून की कमी (एनीमिया) से थकान, चक्कर और पीलापन होता है। रोज़ आयरन की गोली नींबू या आँवले जैसी खट्टी चीज़ के साथ लें, और एक घंटे तक चाय-कॉफ़ी न पिएँ। पालक-मेथी जैसी हरी सब्ज़ियाँ, चना, खजूर और गुड़ खाएँ। हीमोग्लोबिन की जाँच करवाएँ। बहुत साँस फूले या बेहोशी जैसा लगे तो डॉक्टर को दिखाएँ।"},
{k:[/\b(food|foods|eat|diet|nutrition)\b/i,/खा(एँ|एं|ना|न-पान|नपान|ने)|आहार|पोषण|भोजन/,/khana|kya khau/i],p:["guide","pregnancy"],
en:"Eat three meals and two or three healthy snacks: dal or beans, vegetables (especially green leafy ones), fruit, milk, curd or paneer, nuts, roti or rice. Dates and jaggery add iron; take them with lemon or amla. Drink plenty of clean water, limit tea and coffee, and avoid tobacco and alcohol. In pregnancy, take the iron and folic acid tablets your health worker gives you.",
hi:"दिन में तीन बार खाना और 2-3 बार हल्का नाश्ता लें: दाल या राजमा-चना, सब्ज़ियाँ (ख़ासकर हरी पत्तेदार), फल, दूध-दही या पनीर, मेवे, रोटी या चावल। खजूर और गुड़ से आयरन मिलता है; इन्हें नींबू या आँवले के साथ लें। साफ़ पानी खूब पिएँ, चाय-कॉफ़ी कम करें, तंबाकू-शराब से बचें। गर्भावस्था में आशा दीदी से मिली आयरन-फ़ोलिक एसिड की गोलियाँ लें।"},
{k:[/breast ?feed|breast milk|milk supply|latch|nursing/i,/स्तनपान|दूध पिला|माँ का दूध|मां का दूध|दूध कम/,/doodh pila|doodh kam|stanpan/i],p:["guide","book"],
en:"Start breastfeeding within the first hour after birth, and give only breast milk for the first 6 months, not even water. Feed whenever the baby asks. A good latch means a wide-open mouth with most of the dark area inside. For sore nipples, fix the latch first. If the breast is red and painful with fever, see a doctor and keep feeding.",
hi:"जन्म के पहले घंटे में स्तनपान शुरू करें और पहले 6 महीने सिर्फ़ माँ का दूध दें, पानी भी नहीं। बच्चा जब माँगे तब पिलाएँ। सही पकड़ में बच्चे का मुँह चौड़ा खुला होता है और निप्पल के आसपास का काला हिस्सा ज़्यादातर उसके मुँह में होता है। निप्पल दुखें तो पहले पकड़ ठीक करें। स्तन लाल, दर्दभरे और बुखार हो तो डॉक्टर को दिखाएँ और पिलाना जारी रखें।"},
{k:[/postpartum|after (delivery|birth|baby)|c-?section|stitches|newborn/i,/प्रसव के बाद|डिलीवरी के बाद|सिज़ेरियन|टाँके|टांके|नवजात/],p:["medical","mental"],
en:"After delivery, rest well, eat nourishing food and drink plenty of water. Do not lift heavy things for 6 weeks, longer after a C-section. Change pads often and wash with clean water. Go to a hospital at once for high fever, foul-smelling discharge, very heavy bleeding or pus from stitches.",
hi:"प्रसव के बाद खूब आराम करें, पौष्टिक खाएँ और भरपूर पानी पिएँ। 6 हफ़्ते भारी सामान न उठाएँ, सिज़ेरियन के बाद और ज़्यादा समय तक। पैड बार-बार बदलें और साफ़ पानी से सफ़ाई रखें। तेज़ बुखार, बदबूदार स्राव, बहुत ज़्यादा खून या टाँकों से मवाद आए तो तुरंत अस्पताल जाएँ।"}];
function faq(q){for(var i=0;i<F.length;i++)for(var j=0;j<F[i].k.length;j++)if(F[i].k[j].test(q))return F[i];return null}
var SOS2=/bleeding.{0,25}pregnan|pregnan.{0,25}bleeding|baby.{0,20}(not moving|stopped moving)|\bfits\b|convuls|seizure|severe headache|can.?t breathe|बहुत (ज़्यादा |ज्यादा )?खून|बच्चा.{0,10}(हिल नहीं|नहीं हिल)|हलचल (बंद|नहीं)|दौरे|बेहोश|तेज़? ?सिर ?दर्द|साँस (नहीं|लेने में)|सांस (नहीं|लेने में)|bahut khoon|zyada khoon|jyada khoon|behosh|saans nahi/i;
/* Hindi (Devanagari or Hinglish) question -> Hindi answer; everything else keeps the old behaviour */
function detect(t){if(/[\u0900-\u097F]/.test(t)&&!/[\u0980-\u0DFF]/.test(t))return(lsel&&lsel.value==="mr")?"en":"hi";
 if(/[\u0980-\u0DFF]/.test(t))return"en";
 if(/\b(kya|kaise|kyun|kyu|kab|kitna|hai|hain|nahi|nahin|mujhe|meri|mera|mere|aap|aapko|karna|kare|karu|hota|hoti|hoga|dard|garbh|garbhavastha|mahwari|doodh|bachcha|bachha|baccha|dawai|dawa|khoon|khana|khaun|chahiye|raha|rahi)\b/i.test(t))return"hi";
 if(!/[a-z]/i.test(t))return(lsel&&lsel.value==="hi")?"hi":"en";return"en"}
function disc(){say(T("This is general information, not a diagnosis.","यह सामान्य जानकारी है, इलाज की सलाह नहीं। ज़रूरत हो तो डॉक्टर से मिलें।")).style.cssText="font-size:12.5px;background:none;padding:0 4px;color:var(--mute)"}
var smp=null;
var NEW=[
{k:[/pregnancy test|am i pregnant|positive test/i,/प्रेग्नेंसी टेस्ट|गर्भ ?जाँच|गर्भवती हूँ|गर्भवती हूं/],p:["pregnancy","book"],
en:"A home pregnancy test works best on the first urine of the morning, about a week after a missed period. A second line, even a faint one, usually means positive. If it is positive, register early with your ASHA or health centre and take folic acid as advised. If it is negative but your period is still missing, repeat after a week or see a doctor.",
hi:"घर पर प्रेग्नेंसी टेस्ट पीरियड छूटने के करीब एक हफ़्ते बाद, सुबह के पहले पेशाब से सबसे सही आता है। दूसरी लाइन हल्की भी हो तो आमतौर पर पॉज़िटिव मानी जाती है। पॉज़िटिव हो तो जल्दी आशा दीदी या स्वास्थ्य केंद्र में पंजीकरण कराएँ और सलाह के अनुसार फ़ोलिक एसिड लें। नेगेटिव हो पर पीरियड न आए, तो एक हफ़्ते बाद दोबारा करें या डॉक्टर को दिखाएँ।"},
{k:[/pcos|pcod|polycystic/i,/पीसीओएस|पीसीओडी/],p:["cycle","book"],
en:"PCOS is common. It can cause irregular periods, acne, extra hair growth and weight gain. A healthy diet, daily walking or exercise and a healthy weight often help a lot. A doctor can check your hormones and suggest treatment, especially if you want to get pregnant.",
hi:"PCOS आम समस्या है। इससे पीरियड अनियमित होना, मुहाँसे, ज़्यादा बाल और वज़न बढ़ना हो सकता है। संतुलित खाना, रोज़ सैर या कसरत और सही वज़न से काफ़ी फ़ायदा होता है। डॉक्टर हार्मोन की जाँच और इलाज बता सकते हैं, ख़ासकर अगर आप गर्भधारण करना चाहती हैं।"},
{k:[/first period|menarche|puberty|started (my )?period/i,/पहला पीरियड|पहली बार पीरियड|किशोर|यौवन/],p:["cycle","guide"],
en:"The first period usually comes between 10 and 15 years of age and can be irregular for the first 1 to 2 years. Use a clean pad and change it every 4 to 6 hours. Mild cramps are common. Eat iron-rich food, and talk to a trusted adult or a doctor if the bleeding is very heavy or the pain is severe.",
hi:"पहला पीरियड आमतौर पर 10 से 15 साल की उम्र में आता है, और शुरू के 1-2 साल अनियमित हो सकता है। साफ़ पैड इस्तेमाल करें और हर 4 से 6 घंटे में बदलें। हल्का दर्द आम है। आयरन वाला खाना खाएँ, और खून बहुत ज़्यादा हो या दर्द तेज़ हो तो किसी भरोसेमंद बड़े या डॉक्टर से बात करें।"},
{k:[/white discharge|discharge|itching|vaginal infection|hygiene|menstrual cup|tampon|sanitary/i,/सफेद पानी|सफ़ेद पानी|डिस्चार्ज|खुजली|सफ़ाई|सैनिटरी/,/safed pani/i],p:["guide","book"],
en:"A little clear or whitish discharge is normal. See a doctor if it smells bad, is green or yellow, causes itching or burning, or comes with belly pain or fever. Wash only the outside with clean water, wear clean dry cotton underwear, and change pads every 4 to 6 hours. Do not use soap or any wash inside.",
hi:"थोड़ा साफ़ या सफ़ेद पानी आना सामान्य है। बदबू हो, रंग हरा या पीला हो, खुजली-जलन हो, या पेट दर्द और बुखार साथ हो, तो डॉक्टर को दिखाएँ। सिर्फ़ बाहर की जगह साफ़ पानी से धोएँ, साफ़ सूखे सूती अंडरवियर पहनें और पैड हर 4 से 6 घंटे में बदलें। अंदर साबुन या कोई घोल न लगाएँ।"},
{k:[/contracepti|birth control|condom|family planning|iucd|copper.?t/i,/गर्भनिरोध|परिवार नियोजन|कंडोम|नसबंदी|नलबंदी|कॉपर/],p:["book"],
en:"There are several safe options: condoms, pills, injections, an IUCD (copper-T) and sterilisation. Free supplies and advice are available at government health centres and from your ASHA. A doctor can help you choose what suits you.",
hi:"गर्भनिरोध के कई सुरक्षित विकल्प हैं: कंडोम, गोलियाँ, इंजेक्शन, कॉपर-टी (IUCD) और नसबंदी/नलबंदी। सरकारी स्वास्थ्य केंद्रों और आशा दीदी से मुफ़्त सामग्री और सलाह मिलती है। आपके लिए कौन-सा ठीक है, यह डॉक्टर से पूछकर तय करें।"},
{k:[/medicine.{0,25}pregnan|pregnan.{0,25}(medicine|tablet)|paracetamol|herbal/i,/गर्भावस्था.{0,15}(दवा|दवाई|गोली)|(दवा|दवाई).{0,15}गर्भ/],p:["book","medical"],
en:"In pregnancy, do not take any medicine, herbal remedy or home pill without asking a doctor or pharmacist first, even common painkillers. Take only the iron, folic acid and calcium your health worker gives you. Fever, severe vomiting or any new symptom is a reason to call a doctor the same day.",
hi:"गर्भावस्था में डॉक्टर या फ़ार्मासिस्ट से पूछे बिना कोई दवा, जड़ी-बूटी या घरेलू गोली न लें, आम दर्द की गोलियाँ भी नहीं। सिर्फ़ वही आयरन, फ़ोलिक एसिड और कैल्शियम लें जो स्वास्थ्य कार्यकर्ता दें। बुखार, ज़्यादा उल्टी या कोई नई तकलीफ़ हो तो उसी दिन डॉक्टर से बात करें।"},
{k:[/exercise|yoga|walking|travel|sleep position|sex (in|during) pregnan/i,/व्यायाम|कसरत|योग|सैर|सफ़र|यात्रा/],p:["pregnancy","guide"],
en:"In a normal pregnancy, daily walking and light household work are good. Rest when tired, sleep on your left or either side, and avoid lifting heavy things or standing very long. Travel is usually fine in the middle months, but avoid long bumpy journeys. Stop and see a doctor if you have bleeding, pain or leaking water.",
hi:"सामान्य गर्भावस्था में रोज़ की सैर और हल्का घरेलू काम अच्छा है। थकान हो तो आराम करें, बाईं या किसी भी करवट सोएँ, और भारी सामान उठाने या बहुत देर खड़े रहने से बचें। बीच के महीनों में सफ़र आमतौर पर ठीक है, पर झटकों वाले लंबे सफ़र से बचें। खून, दर्द या पानी निकले तो रुकें और डॉक्टर को दिखाएँ।"},
{k:[/vaccin|immuni[sz]|tetanus|\btd\b|injection/i,/टीका|टीकाकरण|इंजेक्शन|टेटनस/],p:["pregnancy","medical"],
en:"In pregnancy you need the tetanus (Td) vaccine as your health worker advises. Babies get free vaccines at government centres and Anganwadi on fixed days, starting at birth, so keep the vaccination card safe and do not miss a date. If a dose is missed, go to the centre and ask: it can often still be given.",
hi:"गर्भावस्था में आशा दीदी की सलाह के अनुसार टेटनस (Td) का टीका लगवाएँ। बच्चों को जन्म से ही सरकारी केंद्रों और आँगनवाड़ी में तय दिनों पर मुफ़्त टीके लगते हैं। टीकाकरण कार्ड संभालकर रखें और कोई तारीख़ न छोड़ें। कोई खुराक छूट जाए तो केंद्र जाकर पूछें, अक्सर अब भी लग सकती है।"},
{k:[/miscarr|abortion|\bmtp\b|terminate/i,/गर्भपात|मिसकैरेज|एबॉर्शन/],p:["medical","book"],
en:"Bleeding with cramps in early pregnancy needs a doctor or hospital the same day. Most miscarriages are not caused by anything you did. If you are thinking about ending a pregnancy, safe and legal abortion is available at government hospitals and registered clinics. Do not take pills or go to an unregistered place without a doctor. Ask your ASHA or a doctor.",
hi:"शुरुआती गर्भावस्था में दर्द के साथ खून आए तो उसी दिन डॉक्टर या अस्पताल जाएँ। ज़्यादातर गर्भपात आपकी किसी ग़लती से नहीं होते। अगर आप गर्भ समाप्त करने के बारे में सोच रही हैं, तो सुरक्षित और कानूनी गर्भपात सरकारी अस्पतालों और पंजीकृत क्लिनिक में उपलब्ध है। डॉक्टर के बिना गोलियाँ न लें और बिना पंजीकरण वाली जगह न जाएँ। आशा दीदी या डॉक्टर से पूछें।"},
{k:[/labou?r|contraction|when to go to (the )?hospital|delivery pain/i,/प्रसव पीड़ा|प्रसव दर्द|अस्पताल कब|संकुचन/],p:["pregnancy","medical"],
en:"Go to the hospital when pains come regularly about every 5 minutes and get stronger, when your water breaks, when there is any bleeding, or when the baby moves less. Plan ahead: choose the hospital, keep your health card and papers ready, and note the 108 ambulance number.",
hi:"जब दर्द करीब हर 5 मिनट पर नियमित आने लगे और तेज़ होता जाए, पानी की थैली फटे, कोई भी खून आए, या बच्चा कम हिले, तो अस्पताल जाएँ। पहले से तैयारी रखें: अस्पताल तय करें, हेल्थ कार्ड और कागज़ात तैयार रखें, और 108 एम्बुलेंस का नंबर नोट करें।"}];
F.splice.apply(F,[2,0].concat(NEW));
/* speak answers (Hindi voice when the answer is Hindi); the Listen button works even where browsers block auto-play */
var spOn=true;try{if(localStorage.getItem("hh-speak2")==="0")spOn=false}catch(e){}
function speak(x){if(!window.speechSynthesis)return;HH_say(x,HL==="hi"?"hi":"en")}
function sp(x){if(!window.speechSynthesis)return;var b=document.createElement("button");b.type="button";b.className="ag-say";b.textContent="🔊 "+T("Listen","सुनें");if(HL==="hi")b.classList.add("notranslate");b.onclick=function(){speak(x)};log.appendChild(b);log.scrollTop=log.scrollHeight;if(spOn)speak(x)}
var gLast=0,gCount=0,gCache={};
async function ai(q){
 var pages=R.map(function(r){return r.id+": "+r.n}).join("; ");
 var rules="You are Tara, the friendly helper on Femcura, a women's health website in India, used mostly on phones. "+(HL==="hi"?"Reply in Hindi, in Devanagari script only. ":"Reply in the same language and script as the question. ")+"Use simple everyday words and do not mix scripts. Give 2 to 5 short sentences with practical steps. Answer any question, keeping non-health answers brief. General information only: never a diagnosis or a medicine dose, and say when to see a doctor. If she describes heavy bleeding, fits, severe headache, less baby movement or any danger, tell her to go to a hospital or call 108 now. Pages on the site (id: name): "+pages+". Return ONLY JSON like {\"answer\":\"...\",\"pages\":[\"id\"]} with up to 2 related page ids.";
 if(typeof claude!=="undefined"&&claude.use){
  try{if(!smp)smp=await claude.use("sample");
   var o=await smp.json(rules+"\nQuestion: "+q,{modelTier:"quick"});
   return o&&typeof o.answer==="string"?o:null}catch(e){return null}}
 if(!GEMINI_KEY)return null;
 /* protect the free quota: cache repeats, one call per 3 seconds, at most 30 per visit */
 var ck=HL+"|"+q.toLowerCase();if(gCache[ck])return gCache[ck];
 var now=Date.now();if(now-gLast<1500||gCount>=60)return null;gLast=now;gCount++;
var body=JSON.stringify({systemInstruction:{parts:[{text:rules}]},contents:[{role:"user",parts:[{text:q}]}],generationConfig:{temperature:0.3,maxOutputTokens:900,responseMimeType:"application/json"}}),eps=[AI_PROXY];
 for(var k=0;k<eps.length;k++){
  try{var c=window.AbortController?new AbortController():null;if(c)setTimeout(function(){c.abort()},12000);
   var r=await fetch(eps[k],{method:"POST",headers:{"Content-Type":"application/json"},signal:c?c.signal:undefined,body:body});
   if(!r.ok){console.warn("Femcura AI",r.status,eps[k],await r.text().catch(function(){return""}));continue}
   var j=await r.json(),tx=(((j.candidates||[])[0]||{}).content||{}).parts;tx=tx&&tx.map(function(x){return x.text||""}).join("");
   if(!tx)continue;var o2=JSON.parse(tx.replace(/^```(?:json)?|```$/g,"").trim());
   if(o2&&typeof o2.answer==="string"){gCache[ck]=o2;return o2}
  }catch(e){console.warn("Femcura AI",e)}}
 return null}
function links(ids){var l=R.filter(function(r){return ids.indexOf(r.id)>-1});if(!l.length)return;var d=document.createElement("div");d.className="ag-chips";
 l.forEach(function(r){var a=document.createElement("a");a.href="#"+r.id;a.className="ag-link";a.textContent=nm(r);if(HL==="hi")a.classList.add("notranslate");a.onclick=function(){if(innerWidth<700)setTimeout(close,400)};d.appendChild(a)});log.appendChild(d);log.scrollTop=log.scrollHeight}
window.HHTaraHello=function(cb){taraHello(T("Hi! I’m Tara, your health friend. Ask me anything about periods, pregnancy or care.","नमस्ते! मैं तारा हूँ, आपकी सेहत की दोस्त। पीरियड, गर्भावस्था या इलाज, कुछ भी पूछिए।"),cb)};
/* Tara says hi: zooms out of the Ask Tara button, the page dims, and her top-right arm stretches and waves */
var TRH=function(x){return /(\btara\b|तारा)/i.test(x)&&/\b(hi+|hello|hey|hola|namaste|namaskar|wave|salaam)\b|हाय|हैलो|हेलो|हाई|नमस्ते|नमस्कार/i.test(x)},hello=null;
function starSvg(){
 var P=function(a){return a.map(function(p){return p[0]+","+p[1]}).join(" ")},
 B=[[0,-64],[20,-27.5],[32.3,10.5],[37.6,51.8],[0,34],[-37.6,51.8],[-32.3,10.5],[-60.9,-19.8],[-20,-27.5]],A=[[20,-27.5],[60.9,-19.8],[32.3,10.5]],
 b=[[0,-42],[13.2,-18],[21.3,6.9],[24.8,34.2],[0,22.4],[-24.8,34.2],[-21.3,6.9],[-40.2,-13],[-13.2,-18]],a=[[13.2,-18],[40.2,-13],[21.3,6.9]];
 function arm(p,c,w,x,y){return '<g transform="translate('+x+' '+y+') rotate(-18)"><g class="ta-arm"><g transform="rotate(18) translate('+(-x)+' '+(-y)+')"><polygon points="'+P(p)+'" fill="'+c+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/></g></g></g>'}
 function body(p,c,w,x,y,r){return '<polygon points="'+P(p)+'" fill="'+c+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
 var eye=function(x){return '<ellipse cx="'+x+'" cy="1" rx="5.5" ry="7.5" fill="#3b1f2e"><animate attributeName="ry" values="7.5;7.5;.8;7.5" keyTimes="0;.94;.97;1" dur="4.6s" repeatCount="indefinite"/></ellipse>'};
 var face=eye(-13)+eye(13)+'<circle cx="-11.5" cy="-2.5" r="2.3" fill="#fff"/><circle cx="14.5" cy="-2.5" r="2.3" fill="#fff"/><ellipse cx="-25" cy="14" rx="6.5" ry="4.2" fill="#f4a99a" opacity=".85"/><ellipse cx="25" cy="14" rx="6.5" ry="4.2" fill="#f4a99a" opacity=".85"/><path class="ta-mouth" d="M-11 12Q0 31 11 12Z" fill="#8a3a22"/><ellipse cx="0" cy="22" rx="4.5" ry="2.6" fill="#e0707f"/><path d="M18 -56C14 -64 6 -58 18 -48C30 -58 22 -64 18 -56Z" fill="#d63a5e"/>';
 var sp=function(x,y,k){return '<g transform="translate('+x+' '+y+') scale('+k+')"><path class="ta-sp" d="M0 -8L2.4 -2.4 8 0 2.4 2.4 0 8 -2.4 2.4 -8 0 -2.4 -2.4Z" fill="#fff"/></g>'};
 return '<svg viewBox="-100 -100 200 190" aria-hidden="true"><g class="ta-bob"><g class="ta-body"><g transform="translate(0 5)">'+body(B,"#e8a02b",12,26.2,-8.5,21)+arm(A,"#e8a02b",12,26.2,-8.5)+'</g>'+body(B,"#f6b93b",12,26.2,-8.5,21)+arm(A,"#f6b93b",12,26.2,-8.5)+body(b,"#fcd35e",9,17.3,-5.5,14)+arm(a,"#fcd35e",9,17.3,-5.5)+'<g class="ta-face">'+face+'</g></g></g>'+sp(84,-52,1)+sp(62,-84,.8)+sp(92,-18,.7)+'</svg>'}
function taraHello(msg,onClose){
 if(hello){if(onClose)onClose();return}
 var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,prev=document.activeElement,ov=document.createElement("div"),tm=[],done=false;
 ov.id="ta-hello";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Tara says hi");ov.tabIndex=-1;
 ov.innerHTML='<div class="ta-stage">'+starSvg()+'<p class="ta-say"></p><small>'+T("Tap anywhere to close","बंद करने के लिए कहीं भी टैप करें")+'</small></div>';
 var st=ov.firstChild,sv=st.querySelector("svg"),bub=st.querySelector(".ta-say");bub.textContent=msg;
 document.body.appendChild(ov);hello=ov;ov.focus({preventScroll:true});
 var b=document.getElementById("ag-btn"),r=b?b.getBoundingClientRect():null,s=st.getBoundingClientRect(),
 f0=(r&&r.width)?"translate("+(r.left+r.width/2-s.left-s.width/2)+"px,"+(r.top+r.height/2-s.top-s.height/2)+"px) scale(.1)":"scale(.1)";
 requestAnimationFrame(function(){ov.classList.add("on");if(rm)return;
  st.animate([{transform:f0,opacity:0},{opacity:1,offset:.2},{transform:"scale(1.1)",offset:.75},{transform:"none",opacity:1}],{duration:950,easing:"cubic-bezier(.2,.8,.2,1)"})});
 tm.push(setTimeout(function(){sv.classList.add("waving");bub.classList.add("talk")},rm?150:800));
 function key(e){if(e.key==="Escape")close()}
 function close(){if(done)return;done=true;tm.forEach(clearTimeout);document.removeEventListener("keydown",key);ov.classList.remove("on");
  var end=function(){ov.remove();hello=null;try{if(prev&&prev.focus)prev.focus({preventScroll:true})}catch(e){}if(onClose)try{onClose()}catch(e){}};
  if(rm){setTimeout(end,300);return}
  var an=st.animate([{transform:"none",opacity:1},{transform:f0,opacity:0}],{duration:520,easing:"cubic-bezier(.5,0,.8,.4)",fill:"forwards"});an.onfinish=end}
 document.addEventListener("keydown",key);ov.addEventListener("click",close);
 tm.push(setTimeout(close,rm?3500:5600))}
async function ask(t){t=t.trim();if(!t)return;if(window.speechSynthesis)speechSynthesis.cancel();
 if(TRH(t)){HL=detect(t);var gm=T("Hi! I’m Tara, your health friend. Ask me anything about periods, pregnancy or care.","नमस्ते! मैं तारा हूँ, आपकी सेहत की दोस्त। पीरियड, गर्भावस्था या इलाज, कुछ भी पूछिए।");
  say(t,true);inp.value="";var gp=say(gm);if(HL==="hi")gp.classList.add("notranslate");taraHello(gm);if(spOn)speak(gm);chips(R.slice(0,6));return}
 if(window.HH_guestUsed&&!HH_guestUsed()){say(t,true);inp.value="";say(T("You have used your 5 free questions. Please sign in with Google to keep asking. It is free and takes a few seconds.","आप अपने 5 मुफ़्त सवाल पूरे कर चुके हैं। पूछना जारी रखने के लिए कृपया Google से साइन इन करें। यह मुफ़्त है और कुछ ही सेकंड लगते हैं।")+' <a href="#login" onclick="document.getElementById(\'ag-x\').click()">'+T("Sign in with Google","Google से साइन इन करें")+"</a>");return}
 HL=detect(t);say(t,true);match(t);inp.value="";var q=t.toLowerCase();
 function hi(p){if(HL==="hi")p.classList.add("notranslate");return p}
 if(SOS.test(q)||SOS2.test(q)){hi(say(T("If you are in danger or this is a medical emergency, go to the nearest hospital or call now:","अगर आप ख़तरे में हैं या यह चिकित्सा आपात स्थिति है, तो नज़दीकी अस्पताल जाएँ या अभी कॉल करें:")+" <a href=\"tel:108\">108</a> "+T("ambulance","एम्बुलेंस")+", <a href=\"tel:112\">112</a> "+T("emergency","आपातकाल")+", <a href=\"tel:181\">181</a> "+T("women helpline","महिला हेल्पलाइन")+", <a href=\"tel:14416\">14416</a> Tele-MANAS."));sp(T("This may be an emergency. Go to the nearest hospital now or call 108.","यह आपातकालीन हो सकता है। अभी नज़दीकी अस्पताल जाएँ या 108 पर कॉल करें।"));return}
 var f=faq(q),useAI=(typeof claude!=="undefined"&&claude.use)||GEMINI_KEY;
 if(f&&!useAI){hi(say("")).textContent=f[HL];links(f.p);sp(f[HL]);disc();return}
 var best=[],top=0;R.forEach(function(r){var sc=0;r.k.split(" ").forEach(function(w){if(w&&q.indexOf(w)>-1)sc+=w.length>3?2:1});if(sc>top){top=sc;best=[r]}else if(sc&&sc===top)best.push(r)});
 /* "take me to / open / go to" just navigates */
 if(best.length===1&&/^(open|go to|take me|show|khol|le chalo)|खोल|ले चलो|दिखाओ/.test(q)){go(best[0]);return}
 var wait=say(T("Thinking…","सोच रहे हैं…"));var o=await ai(t);wait.remove();
 if(o){var p=say("");p.textContent=o.answer;p.classList.add("notranslate");sp(o.answer);links(Array.isArray(o.pages)?o.pages:best.map(function(r){return r.id}))}
 else if(f){hi(say("")).textContent=f[HL];links(f.p);sp(f[HL])}
 else if(best.length){var tx=[];best.slice(0,2).forEach(function(r){var a=(HL==="hi"&&AH[r.id])||A[r.id];tx.push(a);hi(say("")).textContent=a});links(best.slice(0,2).map(function(r){return r.id}));sp(tx[0])}
 else{hi(say(T("I don’t have an answer for that yet. These pages might help:","इसका जवाब मेरे पास अभी नहीं है। ये पेज काम आ सकते हैं:")));chips(R.slice(0,9))}
 if(!o&&GEMINI_KEY&&typeof claude==="undefined")say(T("The AI service could not be reached, so this is a built-in answer.","AI सेवा से जुड़ नहीं पाए, इसलिए यह पहले से तैयार जवाब है।")).style.cssText="font-size:12.5px;background:none;padding:0 4px;color:var(--mute)";
 disc()}

var PH={en:"Ask a question or say where to go",hi:"कोई सवाल पूछें या बोलें",bn:"প্রশ্ন করুন বা বলুন",mr:"प्रश्न विचारा किंवा बोला",ta:"கேள்வி கேளுங்கள் அல்லது பேசுங்கள்",te:"ప్రశ్న అడగండి లేదా మాట్లాడండి",gu:"પ્રશ્ન પૂછો અથવા બોલો",kn:"ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ಮಾತನಾಡಿ",ml:"ചോദ്യം ചോദിക്കൂ അല്ലെങ്കിൽ സംസാരിക്കൂ",pa:"ਸਵਾਲ ਪੁੱਛੋ ਜਾਂ ਬੋਲੋ"};
var lsel=$("lang");function ph(){inp.placeholder=PH[(lsel||{}).value]||PH.en}ph();if(lsel)lsel.addEventListener("change",ph);
var SC=[[/[\u0980-\u09FF]/,"bn"],[/[\u0A00-\u0A7F]/,"pa"],[/[\u0A80-\u0AFF]/,"gu"],[/[\u0B80-\u0BFF]/,"ta"],[/[\u0C00-\u0C7F]/,"te"],[/[\u0C80-\u0CFF]/,"kn"],[/[\u0D00-\u0D7F]/,"ml"],[/[\u0900-\u097F]/,"hi"]];
/* the chat no longer switches the page language: the page follows the language menu only */
function match(){}
function open(){box.hidden=false;btn.setAttribute("aria-expanded","true");if(!log.childNodes.length){HL=(lsel&&lsel.value==="hi")?"hi":"en";var g=say(T("Hi, I’m Tara! Ask me anything, like “Is a late period normal?” or “What should I eat in pregnancy?”. I’ll answer and link you to the right page. You can write or speak in Hindi or English.","नमस्ते! कुछ भी पूछिए, जैसे “पीरियड लेट होना क्या सामान्य है?” या “गर्भावस्था में क्या खाना चाहिए?”। आपको जवाब और सही पेज का लिंक मिलेगा। आप हिन्दी या अंग्रेज़ी में लिख या बोल सकती हैं।"));if(HL==="hi")g.classList.add("notranslate");chips(R.slice(0,6))}if(!window.matchMedia||matchMedia("(pointer:fine)").matches)inp.focus()}
function close(){if(window.speechSynthesis)speechSynthesis.cancel();box.hidden=true;btn.setAttribute("aria-expanded","false");btn.focus()}
btn.onclick=function(){box.hidden?open():close()};$("ag-x").onclick=close;var spb=$("ag-sp");function spUI(){spb.innerHTML=spOn?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';spb.setAttribute("aria-pressed",spOn);spb.setAttribute("aria-label",spOn?"Voice answers on":"Voice answers off")}spUI();if(!window.speechSynthesis)spb.hidden=true;spb.onclick=function(){spOn=!spOn;try{localStorage.setItem("hh-speak2",spOn?"1":"0")}catch(e){}if(!spOn&&window.speechSynthesis)speechSynthesis.cancel();spUI()};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!box.hidden)close()});
$("ag-f").addEventListener("submit",function(){ask(inp.value)});
/* voice input in the language chosen in the top menu (Chrome, Edge, Android) */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,mic=$("ag-mic");
if(!SR)mic.hidden=true;else mic.onclick=function(){if(window.speechSynthesis)speechSynthesis.cancel();var r=new SR(),l=($("lang")||{}).value||"en";r.lang=l==="en"?"en-IN":l+"-IN";
 mic.classList.add("on");r.onresult=function(e){ask(e.results[0][0].transcript)};r.onend=function(){mic.classList.remove("on")};
 r.onerror=function(){say("I couldn’t hear that. Please allow the microphone or type instead.")};r.start()};
})();
;

/* ---- script 24 ---- */
(function(){var n=document.querySelector("nav");if(!n)return;function f(){n.classList.toggle("scrolled",window.scrollY>8)}addEventListener("scroll",f,{passive:true});f()})()
;

/* ---- script 25 ---- */
(function(){
var G=["Common conditions", "Less-discussed conditions", "Pregnancy and childbirth", "Mental health", "Other important conditions"],I=[[0, "PCOS (polycystic ovary syndrome)", "A hormonal and metabolic condition. It may cause irregular periods, acne, extra facial or body hair, changes in ovulation and difficulty getting pregnant.", "History, examination, selected hormone tests and metabolic screening. Ultrasound may help but cannot diagnose it alone.", "Lifestyle and metabolic support, hormonal medicines, treatment of symptoms, and fertility care when wanted.", "Long-term condition with no single cure. Symptoms and later risks can often be managed.", 0], [0, "Endometriosis", "Tissue like the womb lining grows outside the womb. It may cause painful periods, pelvic pain, bowel or bladder symptoms and fertility problems.", "Symptom and period history, examination, ultrasound or MRI. Keyhole surgery (laparoscopy) is sometimes used but is not always needed first.", "Pain relief, hormonal treatment, specialist team care, and sometimes laparoscopic surgery.", "No definite cure. Symptoms can continue or return. Treatment is tailored to each woman.", 0], [0, "Uterine fibroids", "Non-cancerous growths in or around the womb. They may cause heavy bleeding, pelvic pressure, pain or anaemia.", "Pelvic examination and ultrasound. MRI in some cases.", "Watchful waiting, medicines, myomectomy (removing fibroids), uterine artery embolisation, and hysterectomy in selected cases.", "Treatment can control symptoms. Fibroids can return after some treatments.", 0], [0, "Cervical cancer", "Cancer of the cervix. Lasting infection with high-risk HPV causes nearly all cases.", "HPV test or cervical screening, then colposcopy and biopsy if needed.", "Surgery, radiotherapy, chemotherapy or a mix, depending on the stage.", "Often preventable with HPV vaccination and screening. Early-stage disease can be curable.", 0], [0, "Breast cancer", "Cancer that starts in breast tissue. Different types behave differently and need different treatment.", "Clinical examination, breast imaging and a tissue biopsy.", "Breast-conserving surgery or mastectomy, radiotherapy, chemotherapy, hormone, targeted or immune therapy.", "Outcome depends on type, stage and response to treatment. Early detection improves options.", 0], [0, "Iron-deficiency anaemia", "Low haemoglobin from too little iron. Heavy periods, poor diet, pregnancy or blood loss can cause it.", "Complete blood count and iron tests, plus looking for the cause.", "Treat the cause, eat more iron-rich food, and take iron prescribed by a doctor. Severe cases may need more.", "Often treatable, but it can return if the cause is not fixed.", 0], [1, "Adenomyosis", "Womb-lining-like tissue grows inside the muscle wall of the womb. It may cause heavy periods, painful cramps and pelvic pain.", "Clinical assessment and pelvic ultrasound. MRI in some cases.", "Pain relief, hormonal treatment, selected procedures such as uterine artery embolisation, and surgery in some cases.", "Symptoms can be managed. Hysterectomy is definite but is major surgery and ends the ability to carry a pregnancy.", 0], [1, "Pelvic organ prolapse", "The bladder, womb or rectum slips down because the supporting muscles and tissues have weakened.", "Pelvic examination and review of urine and bowel symptoms.", "Pelvic-floor physiotherapy, a pessary device, and surgery for selected cases.", "Symptoms can often improve. It may come back.", 0], [1, "Vulvodynia", "Ongoing pain or discomfort of the vulva with no clear cause. It can affect daily life.", "Clinical assessment, ruling out infections, skin disorders and other causes.", "Pain management, selected medicines, pelvic-floor physiotherapy and psychological support. Surgery is rare.", "No single guaranteed cure. Team-based care can reduce symptoms.", 0], [1, "Lichen sclerosus", "A long-term inflammatory skin condition, often of the genital skin. It may cause itching, soreness, skin changes and scarring.", "Clinical examination. A skin biopsy if the diagnosis is unclear.", "Prescription steroid creams and long-term follow-up.", "Usually chronic. Symptoms and inflammation can often be controlled.", 0], [1, "Obstetric fistula", "An abnormal opening between the birth canal and the bladder or rectum, often after long obstructed labour.", "Specialist examination and tests to find the opening and its size.", "Repair surgery in suitable cases, with rehabilitation and emotional support.", "Many fistulas can be repaired. Complex cases may need more than one operation.", 0], [1, "Interstitial cystitis (bladder pain syndrome)", "Long-term bladder pain, pressure or frequent urination without an ordinary infection to explain it.", "Clinical assessment, urine tests and ruling out other causes. Cystoscopy in some cases.", "Bladder and pain management, pelvic-floor therapy, selected medicines and specialist procedures.", "No universal cure. Symptom care is tailored to each person.", 0], [2, "Preeclampsia", "High blood pressure in pregnancy that can harm organs and endanger the mother and baby.", "Blood pressure checks, urine and blood tests, symptom review and baby monitoring.", "Close monitoring, blood pressure medicines chosen by the doctor, magnesium sulfate to prevent fits when needed, and delivery when medically necessary.", "Can become life-threatening. Needs prompt care from an obstetrician.", 1], [2, "Gestational diabetes", "High blood sugar first found during pregnancy.", "Glucose screening and diagnostic tests according to local guidance.", "Nutrition help, activity advice, sugar monitoring, and medicine or insulin if prescribed.", "Often improves after birth, but follow-up matters because the risk of type 2 diabetes is higher later.", 0], [2, "Postpartum haemorrhage", "Serious heavy bleeding after childbirth.", "Immediate check of the bleeding, vital signs and likely cause.", "Emergency obstetric care: medicines, fluids, blood products, and procedures or surgery to stop the bleeding.", "A medical emergency that needs fast treatment.", 1], [2, "Ectopic pregnancy", "A pregnancy growing outside the womb, most often in a fallopian tube.", "Pregnancy test, ultrasound and repeat blood tests.", "Careful monitoring in some cases, medicine in eligible cases, or surgery when needed.", "Can be life-threatening if it bursts. Needs urgent assessment.", 1], [2, "Postpartum infection", "Infection after childbirth. It can involve the womb, urine, a wound or the breast.", "Examination, temperature and relevant lab or scan tests.", "Antibiotics, and hospital care when needed. Treatment depends on the site and how severe it is.", "Often treatable, but quick assessment matters.", 0], [2, "Placental complications", "Problems such as placenta previa or placental abruption that can cause bleeding and affect the pregnancy.", "Ultrasound and obstetric assessment. Bleeding or pain needs urgent checking.", "Monitoring, hospital care, and planned or emergency delivery depending on the problem.", "Risk depends on the type and how severe it is. Urgent symptoms need immediate care.", 1], [3, "Postpartum depression", "Depression after childbirth. It can affect mood, daily life and bonding with the baby.", "Assessment by a qualified health professional. Screening tools help but do not replace this.", "Talking therapy, practical support, and medicine when appropriate. Urgent help for severe symptoms or safety worries.", "Treatable. Support should be easy to get, without stigma.", 0], [3, "Postpartum anxiety", "Ongoing or excessive anxiety after childbirth that gets in the way of daily life.", "Mental health assessment and checking for other causes.", "Psychological therapy, support, and medicine when appropriate.", "Treatable. Early support helps.", 0], [3, "Premenstrual dysphoric disorder (PMDD)", "A severe pattern of emotional and physical symptoms before each period that affects daily functioning.", "Tracking symptoms over several cycles, and a clinical assessment.", "Therapy, lifestyle support, and medicines or hormonal treatment chosen by a clinician.", "Symptoms can often be managed. Treatment needs individual assessment.", 0], [3, "Tokophobia (fear of childbirth)", "A severe fear of childbirth that causes real distress.", "Careful assessment by maternity and mental health professionals.", "Counselling, therapy, supportive birth planning and joined-up maternity care.", "Can improve with the right support.", 0], [3, "Menopause-related mood and sleep problems", "Mood changes, poor sleep, anxiety or low mood around perimenopause and menopause. Other causes may also need checking.", "Clinical history and review of sleep, mood, physical symptoms and other possible causes.", "Psychological support, sleep care and suitable menopause treatment after clinical review.", "Many symptoms can be managed with tailored care.", 0], [4, "Thyroid disorders", "An underactive or overactive thyroid can affect energy, metabolism, periods and pregnancy.", "Thyroid blood tests and clinical assessment.", "Medicine based on the cause and specialist care. Regular monitoring is often needed.", "Many thyroid disorders can be controlled with ongoing treatment.", 0], [4, "Osteoporosis", "Weaker bones and a higher risk of fractures. Risk rises after menopause and with some illnesses or medicines.", "Bone density test when indicated and a fracture risk check.", "Nutrition and activity, fall prevention and prescribed medicines when appropriate.", "Chronic. Treatment can lower the risk of fractures.", 0], [4, "Ovarian cancer", "Cancer in an ovary or nearby tissue. Symptoms can be vague and long-lasting.", "Clinical assessment, scans, blood tests where suitable and a tissue diagnosis.", "Specialist cancer surgery and chemotherapy or other treatment depending on type and stage.", "Outcome depends on type and stage. Symptoms that do not go away need checking.", 0], [4, "Endometrial cancer", "Cancer of the womb lining. Unusual bleeding, especially after menopause, needs a medical check.", "Sampling or biopsy of the womb lining, and scans as needed.", "Surgery, and depending on risk and stage, radiotherapy, hormone therapy or other cancer treatment.", "Many cases are treatable. Outcome depends on stage and tumour type.", 0], [4, "Infertility", "Difficulty getting pregnant. Causes can involve ovulation, tubes, the womb, sperm, or several factors together.", "Assessment of both partners: history, ovulation checks, semen analysis and selected scans or tests.", "Treatment of the cause, ovulation support, surgery in some cases, IUI or IVF.", "Some causes can be treated. Results vary and not every case has one solution.", 0], [4, "Sexually transmitted infections (STIs)", "Infections passed on through sexual contact. Some can harm reproductive health if untreated.", "Confidential testing based on symptoms, exposure and clinical advice.", "Antibiotics for some bacterial infections, antiviral care for some viral ones, partner treatment where advised, and prevention advice.", "Many STIs can be cured. Some viral infections are managed, not cleared.", 0], [4, "Chronic kidney disease", "Long-term kidney damage that can affect blood pressure, heart health and pregnancy.", "Blood and urine tests, blood pressure checks and clinical evaluation.", "Treat the underlying causes, control blood pressure and diabetes, specialist monitoring, and advanced treatment when needed.", "Usually long-term. Early care can slow it down.", 0]],PR=[["Ultrasound (sonography)", "Uses sound waves to look at the pelvic organs and the baby’s growth. The type and timing of the scan depend on the question being asked."], ["Colposcopy", "A magnified look at the cervix, usually after an abnormal screening test. A small sample (biopsy) may be taken."], ["Laparoscopy", "Keyhole surgery with a camera and small cuts. Used for some pelvic conditions, including endometriosis."], ["Hysteroscopy", "A thin camera passed through the cervix to look inside the womb and, sometimes, treat certain problems."], ["Mammography", "Breast X-ray used for screening or investigation, depending on age, risk and local guidance."], ["IVF (in vitro fertilisation)", "Eggs are fertilised outside the body and an embryo may be placed in the womb."], ["Uterine artery embolisation", "A minimally invasive procedure that reduces the blood supply to fibroids. Considered for selected patients."]],cur=-1,q="";
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var tabs=document.getElementById("lb-tabs"),list=document.getElementById("lb-list");
function draw(){
 [].forEach.call(tabs.children,function(b,j){b.setAttribute("aria-pressed",String(j-1===cur))});
 list.textContent="";var n=0;
 I.forEach(function(it){
  if(cur>-1&&it[0]!==cur)return;
  var hay=(it[1]+" "+it[2]).toLowerCase();if(q&&hay.indexOf(q)<0)return;n++;
  var d=h("details",it[6]?"alert":""),sm=h("summary",null,it[1]);if(it[6])sm.appendChild(h("span","em","Emergency signs: go to hospital"));d.appendChild(sm);
  d.appendChild(h("p",null,it[2]));var dl=h("dl");
  var ex=EX[it[1]];if(ex){dl.appendChild(h("dt",null,"Causes"));dl.appendChild(h("dd",null,ex[0]));dl.appendChild(h("dt",null,"Precautions and prevention"));dl.appendChild(h("dd",null,ex[1]))}
  [["How it is diagnosed",3],["Treatment and cure",4],["Outlook",5]].forEach(function(r){dl.appendChild(h("dt",null,r[0]));dl.appendChild(h("dd",null,it[r[1]]))});
  d.appendChild(dl);list.appendChild(d);
 });
 if(!n)list.appendChild(h("p","note","No topic matches. Try a different word."));
}
var EX={"PCOS (polycystic ovary syndrome)": ["The exact cause is unknown. Hormone imbalance, insulin resistance and family history all play a part.", "Stay active, keep a healthy weight, eat less sugary and refined food, and see a doctor early for irregular periods."], "Endometriosis": ["The cause is not fully known. It may involve period blood flowing backwards, genes and the immune system.", "It cannot be prevented. Early diagnosis helps, so see a doctor for period pain that stops daily life."], "Uterine fibroids": ["Hormones (oestrogen and progesterone) and family history. They are more common with age.", "They cannot be fully prevented. Keep a healthy weight, get regular check-ups, and see a doctor for heavy bleeding or pelvic pressure."], "Cervical cancer": ["Almost always caused by long-term infection with high-risk HPV, spread through sexual contact. Smoking and weak immunity raise the risk.", "Get the HPV vaccine, go for cervical screening (Pap or HPV test) as advised, avoid tobacco and use condoms."], "Breast cancer": ["Age, family history, certain gene changes and hormone-related factors. Often no single cause is found.", "Know how your breasts normally look and feel, get screening as advised, stay active, limit alcohol, avoid tobacco, and see a doctor for any new lump."], "Iron-deficiency anaemia": ["Too little iron in food, heavy periods, pregnancy, worm infections or poor absorption.", "Eat iron-rich foods (greens, pulses, jaggery, meat) with vitamin C, take iron and folic acid tablets as advised, and treat heavy periods and worms."], "Adenomyosis": ["Not fully known. Womb lining tissue grows into the womb muscle, possibly linked to hormones and past womb surgery or pregnancy.", "It cannot be prevented. See a doctor for very heavy or painful periods so it is not missed."], "Pelvic organ prolapse": ["Weak pelvic floor muscles after childbirth, heavy lifting, long-term cough or constipation, ageing and menopause.", "Do pelvic floor exercises, avoid constipation and heavy lifting, treat a long-term cough, keep a healthy weight and rest well after delivery."], "Vulvodynia": ["The cause is unclear. Nerve sensitivity, past infections, hormone changes and tight pelvic floor muscles may contribute.", "Avoid harsh soaps and irritants, wear cotton underwear and see a doctor early. The pain is real and treatable."], "Lichen sclerosus": ["Thought to be an autoimmune and hormone-related skin condition. It is not an infection and cannot be caught from anyone.", "It cannot be prevented. Avoid irritants, use treatment as prescribed and keep regular check-ups, because it needs long-term follow-up."], "Obstetric fistula": ["Mainly caused by long, obstructed labour without timely medical care, which damages tissue between the birth passage and the bladder or bowel.", "Give birth at a facility with a skilled attendant, go early if labour is long, and delay pregnancy until the body has finished growing."], "Interstitial cystitis (bladder pain syndrome)": ["Not clearly known. Damage to the bladder lining, nerve sensitivity and inflammation may play a part.", "Note which foods trigger pain, drink enough water, manage stress and see a doctor to rule out infection."], "Preeclampsia": ["The exact cause is unclear. It involves the placenta and blood vessels. Risk is higher in a first pregnancy, with high blood pressure, diabetes, twins or past preeclampsia.", "Attend every antenatal visit for blood pressure and urine checks, take medicines as advised, and go to hospital at once for severe headache, blurred vision or fits."], "Gestational diabetes": ["Pregnancy hormones make the body less able to use insulin. Risk is higher with overweight, family history of diabetes and age over 30.", "Get a sugar test in pregnancy, eat balanced meals with less sugar, stay active as advised and keep follow-up visits."], "Postpartum haemorrhage": ["The womb not tightening after birth, a retained placenta, tears, or clotting problems.", "Plan delivery at a health facility, treat anaemia in pregnancy and tell your health worker about any past heavy bleeding."], "Ectopic pregnancy": ["The fertilised egg implants outside the womb, often in a fallopian tube. Past infection, tubal surgery, an earlier ectopic pregnancy and smoking raise the risk.", "Treat pelvic infections early, avoid smoking and get an early scan if you have pain or bleeding in early pregnancy."], "Postpartum infection": ["Bacteria entering the womb or a wound after delivery or caesarean, especially after a long labour or unclean conditions.", "Deliver in a clean facility, keep stitches clean and dry, wash hands, and see a doctor quickly for fever, foul-smelling discharge or severe pain."], "Placental complications": ["Previous caesarean or womb surgery, high blood pressure, smoking, injury and a low-lying placenta can contribute.", "Attend all scans and visits, avoid smoking and go to hospital at once for bleeding in late pregnancy."], "Postpartum depression": ["Hormone changes, lack of sleep, stress, past depression and lack of family support can all contribute.", "Rest, accept help, talk to family or your ANM, and see a doctor if sadness lasts beyond two weeks. Seek help at once for any thoughts of self-harm."], "Postpartum anxiety": ["Similar to postpartum depression: hormone shifts, exhaustion, worry about the baby and past anxiety.", "Sleep when the baby sleeps, share your worries, and talk to a doctor if worry stops you from managing your day."], "Premenstrual dysphoric disorder (PMDD)": ["An unusually strong reaction of the brain to normal hormone changes in the cycle.", "Track symptoms across cycles, keep regular sleep and exercise, limit caffeine and alcohol, and see a doctor for support."], "Tokophobia (fear of childbirth)": ["A past traumatic birth, frightening stories, anxiety or earlier abuse.", "Talk to your doctor early, ask about birth classes and a birth plan, and consider counselling."], "Menopause-related mood and sleep problems": ["Falling oestrogen levels around menopause, together with life stress.", "Keep a regular sleep routine, stay active, limit caffeine and spicy food in the evening, and talk to a doctor about treatment options."], "Thyroid disorders": ["Autoimmune disease is the most common cause. Iodine deficiency, some medicines, surgery and family history also matter.", "Use iodised salt, get a thyroid blood test if you have symptoms or are planning a pregnancy, and take medicine exactly as prescribed."], "Osteoporosis": ["Falling oestrogen after menopause, too little calcium or vitamin D, inactivity, smoking and some long-term medicines.", "Eat calcium-rich food, get sunlight for vitamin D, do weight-bearing exercise, avoid smoking and make your home safe from falls."], "Ovarian cancer": ["Age, family history and certain gene changes can raise the risk. Often no clear cause is found.", "There is no routine screening test, so see a doctor for lasting bloating, pelvic pain or feeling full quickly."], "Endometrial cancer": ["Too much oestrogen without enough progesterone. Overweight, diabetes and late menopause raise the risk.", "Keep a healthy weight, control diabetes, and report any bleeding after menopause or unusual bleeding at once."], "Infertility": ["Ovulation problems such as PCOS, blocked tubes, endometriosis, male factors, age and some infections.", "Treat infections early, keep a healthy weight, avoid tobacco, and see a doctor after 12 months of trying (6 months if over 35)."], "Sexually transmitted infections (STIs)": ["Bacteria, viruses or parasites spread through unprotected sexual contact.", "Use condoms, get tested if you have symptoms or a new partner, finish all treatment and have partners treated too."], "Chronic kidney disease": ["Long-term diabetes and high blood pressure are the main causes, along with repeated infections, stones and some medicines.", "Control sugar and blood pressure, avoid painkillers without advice, drink enough water and get kidney tests if you are at risk."], "Malnutrition in children": ["Too little or poor-quality food, repeated infections, early weaning and unclean water.", "Breastfeed exclusively for 6 months, then add safe, nutritious foods, keep vaccines up to date and use clean water."], "Diarrhoea and chest infections in children": ["Germs from unclean water or food, poor handwashing, crowded or smoky homes and low immunity.", "Wash hands, use clean water, breastfeed, vaccinate on time and keep cooking smoke away from the child. Go to hospital for fast breathing, drowsiness or not drinking."], "Childhood vaccination (missed vaccines)": ["Missed visits, illness on the vaccine day, travel, fear of side effects or lack of information.", "Keep the vaccination card safe, follow the schedule, and visit your ANM or anganwadi if you have missed one. Mild fever after a vaccine is common."], "Intestinal worm infections": ["Eating food or drinking water with worm eggs, walking barefoot on soil and poor sanitation.", "Wash hands before eating and after the toilet, wear footwear, wash and cook food well, use toilets and take deworming tablets on schedule."], "Irregular and painful periods": ["Normal hormone changes in teenagers, stress, weight change, PCOS, thyroid problems, anaemia, and for pain, strong womb contractions or endometriosis.", "Eat well, stay active, sleep well and track your periods. See a doctor for very heavy bleeding, severe pain, or no periods by age 15."], "Reproductive tract infections (RTIs)": ["Bacteria, fungus or sexually transmitted germs, poor menstrual hygiene and unclean cloths or pads.", "Change pads often, use clean, dry cloth or pads, wash hands, use condoms and see a doctor for smelly discharge, itching or pain. Do not use medicines that were not prescribed."], "Anxiety and depression": ["Stress, exam or family pressure, bullying, loss, hormone changes, family history and difficult life events.", "Talk to someone you trust, sleep and eat regularly, stay active, and reach out early. Tele-MANAS (14416) offers free support. If you ever think of harming yourself, tell an adult or call a helpline at once."], "Teenage pregnancy risks": ["Lack of information about contraception, early marriage and social pressure.", "Learn about periods and contraception from a doctor or ANM, delay marriage and pregnancy until adulthood, and ask for confidential advice at a health centre."], "Diabetes and high blood pressure": ["Family history, overweight, little exercise, too much sugar, salt and refined food, tobacco, age and, for diabetes, past gestational diabetes.", "Check sugar and blood pressure every year after 30, eat less salt and sugar, move 30 minutes daily, avoid tobacco and take medicines daily even when you feel well."], "Heart disease and stroke": ["High blood pressure, diabetes, high cholesterol, tobacco, overweight, inactivity, stress and family history. Risk rises after menopause.", "Control blood pressure and sugar, avoid tobacco, eat less salt and fried food and stay active. Go to hospital at once for chest pain, a drooping face, a weak arm or slurred speech. Women may feel breathlessness, nausea or back pain instead of chest pain."], "Arthritis": ["Ageing, joint injury, overweight, family history, and immune system problems in rheumatoid arthritis.", "Keep a healthy weight, stay gently active, avoid injury, eat well with enough calcium and vitamin D, and see a doctor early for swollen, stiff joints that do not settle."], "Memory loss and dementia": ["Ageing, dementia, stroke, depression, low vitamin B12 or thyroid, some medicines, poor sleep and loneliness.", "Control blood pressure and sugar, stay mentally and socially active, exercise, sleep well, avoid tobacco and alcohol, and see a doctor for new forgetfulness."], "Cataract and hearing loss": ["Ageing, diabetes, sun exposure, smoking and eye injury (cataract); ageing, loud noise, ear infections and some medicines (hearing).", "Get eyes and ears checked every year after 60, wear sunglasses, avoid smoking, control diabetes, avoid loud noise and never put objects in the ear."]},AL={"Malnutrition and anaemia": "Malnutrition in children", "Diarrhoea and chest infections": "Diarrhoea and chest infections in children", "Missed vaccines": "Childhood vaccination (missed vaccines)", "Worm infections": "Intestinal worm infections", "Iron-deficiency anaemia": "Iron-deficiency anaemia", "Anaemia": "Iron-deficiency anaemia", "Irregular or painful periods": "Irregular and painful periods", "Reproductive tract infections": "Reproductive tract infections (RTIs)", "Anxiety and low mood": "Anxiety and depression", "Teenage pregnancy risks": "Teenage pregnancy risks", "PCOS": "PCOS (polycystic ovary syndrome)", "Thyroid problems": "Thyroid disorders", "Pre-eclampsia and gestational diabetes": "Preeclampsia", "Postpartum depression": "Postpartum depression", "Fibroids and heavy periods": "Uterine fibroids", "Diabetes and high blood pressure": "Diabetes and high blood pressure", "Breast and cervical cancer": "Cervical cancer", "Early perimenopause": "Menopause-related mood and sleep problems", "Hot flushes and poor sleep": "Menopause-related mood and sleep problems", "Weak bones (osteoporosis)": "Osteoporosis", "Heart disease": "Heart disease and stroke", "Diabetes": "Diabetes and high blood pressure", "Breast, cervical and ovarian cancer": "Ovarian cancer", "Fractures and weak bones": "Osteoporosis", "Heart disease and stroke": "Heart disease and stroke", "Arthritis": "Arthritis", "Memory loss": "Memory loss and dementia", "Cataract and hearing loss": "Cataract and hearing loss"};
I.push.apply(I,[[0, "Malnutrition in children", "The body does not get enough food or the right nutrients, causing poor growth, weakness and frequent illness.", "Weight and height checks on growth charts, arm measurement and blood tests for anaemia.", "Enough nutritious home food, supplements prescribed by a health worker, treatment of infections, and hospital care for severe cases.", "Most children recover well with timely feeding and care.", 0], [0, "Diarrhoea and chest infections in children", "Diarrhoea causes loose watery stools. Chest infections such as pneumonia cause cough, fast breathing and fever.", "Examining the child, checking for dehydration and breathing rate, and sometimes tests or a chest X-ray.", "ORS and zinc for diarrhoea, plenty of fluids and feeding, and antibiotics for bacterial chest infections as prescribed. Severe cases need hospital care.", "Most children recover fully when treated early.", 0], [0, "Childhood vaccination (missed vaccines)", "Vaccines protect children from serious illnesses such as measles, polio, tuberculosis and hepatitis. A missed vaccine leaves the child unprotected.", "Checking the child's vaccination card against the national schedule.", "Most missed vaccines can still be given later. A health worker plans a catch-up schedule.", "Catching up quickly restores protection.", 0], [0, "Intestinal worm infections", "Worms live in the gut and take away nutrients, which can cause anaemia, stomach pain and poor growth.", "Symptoms, stool tests and checking for anaemia.", "Deworming tablets given by a health worker, usually every six months for children, plus iron if anaemic.", "Treatment works well, but reinfection is common without good hygiene.", 0], [1, "Irregular and painful periods", "Periods that come at unpredictable times, or cause pain strong enough to stop normal activities.", "A history of the periods, examination, and sometimes blood tests or an ultrasound.", "Pain relief and heat as advised by a doctor, treating the cause such as PCOS, thyroid problems or anaemia, and hormone treatment when needed.", "Cycles are often irregular for the first two years after the first period. Many causes are treatable.", 0], [1, "Reproductive tract infections (RTIs)", "Infections of the vagina, womb or urinary area. They may cause unusual discharge, itching, burning or pelvic pain.", "Examination, swab tests and urine tests.", "Antibiotic or antifungal medicine for the right infection, and treatment of partners when needed. Always complete the course.", "Treatable when found early. Untreated infection can affect fertility.", 0], [1, "Anxiety and depression", "Long-lasting worry, fear, sadness or loss of interest that affects sleep, studies, work or daily life.", "A conversation with a doctor or counsellor about feelings, sleep and daily life.", "Talking therapy, support from family, and medicines when needed, prescribed by a doctor.", "Many people recover well with support and treatment.", 0], [1, "Teenage pregnancy risks", "Pregnancy in the teenage years carries higher risks for the mother and baby because the body is still growing.", "Pregnancy test, antenatal check-up, blood tests and scans.", "Early antenatal care, iron and folic acid, good nutrition and delivery at a health facility. A doctor can also explain all the options the law allows.", "With early care many mothers and babies stay healthy, but the risks of anaemia, high blood pressure and early birth are higher.", 0], [4, "Diabetes and high blood pressure", "Diabetes means too much sugar in the blood. High blood pressure means the force of blood on the vessel walls stays too high. Both often cause no symptoms.", "Blood sugar tests (fasting and HbA1c) and repeated blood pressure readings.", "Healthy food, exercise, weight control, tablets or insulin for diabetes, blood pressure tablets, and regular check-ups.", "They usually cannot be cured but can be controlled well, which prevents heart, kidney, eye and nerve damage.", 0], [4, "Heart disease and stroke", "Heart disease means narrowed or blocked heart arteries. A stroke happens when blood flow to part of the brain is cut off.", "Examination, ECG, blood tests, scans and sometimes heart tests.", "Medicines for blood pressure, sugar and cholesterol, procedures such as stents or surgery, and emergency hospital care for a heart attack or stroke.", "Quick treatment and lifestyle changes improve survival and recovery.", 1], [4, "Arthritis", "Joint pain, stiffness and swelling. Common types are osteoarthritis (wear and tear) and rheumatoid arthritis (immune related).", "Examination, blood tests and X-rays.", "Pain relief as advised, exercise and physiotherapy, weight control, joint injections, medicines for rheumatoid arthritis and sometimes joint replacement.", "Usually long-term, but treatment keeps most people moving and comfortable.", 0], [4, "Memory loss and dementia", "Forgetting recent events, getting lost, or having trouble with everyday tasks. Dementia is when this slowly gets worse.", "Memory and thinking tests, blood tests to find treatable causes and brain scans.", "Treating causes such as thyroid problems, vitamin B12 deficiency or depression, medicines that may slow dementia, and support and routines for the family.", "Some causes are reversible. Dementia is long-term, but good care improves quality of life.", 0], [4, "Cataract and hearing loss", "Cataract is clouding of the eye lens that makes vision blurry. Hearing loss is a reduced ability to hear, common with age.", "An eye examination and vision test, and a hearing test.", "Cataract surgery restores sight and is often free or low cost in government hospitals. Hearing aids, and treating ear infections or wax, help hearing.", "Cataract surgery is safe and effective. Hearing aids help many people.", 0]]);
I.push.apply(I,[[0, "Menopause and perimenopause", "Menopause is when periods have stopped for 12 months in a row. It usually happens between age 45 and 55. The years before it (perimenopause) can bring irregular periods, hot flushes, night sweats, poor sleep, vaginal dryness, joint aches and mood changes.", "Usually from your age and symptoms. Blood tests are often not needed after 45. A doctor may test hormones (FSH) if symptoms start before 45, and may check thyroid, anaemia or pregnancy if periods change in other ways.", "Lifestyle steps, cooling tips for hot flushes, vaginal moisturisers or low-dose vaginal oestrogen for dryness, non-hormonal medicines, talking therapy, and menopausal hormone therapy (MHT or HRT) for suitable women after a doctor weighs benefits and risks.", "A natural stage of life, not an illness. Hot flushes often last several years. Bone and heart health need attention afterwards. Any bleeding after menopause must be checked.", 0], [0, "Missed periods (amenorrhoea)", "Having no period for 3 months or more when they were regular, or never getting a first period by age 15. Pregnancy is the most common reason, but PCOS, thyroid problems, high prolactin, stress, very low weight, heavy exercise, breastfeeding and early menopause can also be causes.", "A pregnancy test first. Then history, examination and, as needed, blood tests (thyroid, prolactin, hormones) and a pelvic ultrasound.", "Treatment depends on the cause: thyroid medicine, treating PCOS, improving nutrition, managing stress or exercise load, or hormone treatment. Periods often return once the cause is treated.", "Usually treatable. Do not ignore it, because long gaps without periods can affect bone strength, fertility and the womb lining.", 0], [1, "Premature ovarian insufficiency (early menopause)", "The ovaries stop working normally before age 40. Periods become irregular or stop, and there may be hot flushes, vaginal dryness, low mood and difficulty getting pregnant.", "Two blood tests of FSH at least 4 weeks apart along with oestrogen, plus checks for thyroid, autoimmune and genetic causes where advised. A pregnancy test is done first.", "Hormone replacement, usually until the average age of natural menopause (about 50), to protect bones, heart and wellbeing. Calcium, vitamin D, exercise, and counselling. Fertility options such as donor eggs can be discussed.", "Not curable, but well managed with treatment. A small number of women still ovulate now and then. Early support matters because of the long-term effects on bones and heart.", 0], [1, "Benign breast changes and lumps", "Many breast lumps and pains are not cancer. Common ones are cysts (fluid-filled), fibroadenomas (smooth, mobile lumps, common in younger women), cyclical breast pain and general lumpiness that changes with the period cycle.", "Clinical breast examination, then breast ultrasound (usually under 40) or mammography (usually older), and sometimes a needle test (FNAC or core biopsy). A lump should never be assumed harmless without an exam.", "Many need only reassurance and follow-up. Cysts may be drained. Fibroadenomas are watched or removed if they grow or worry you. Breast pain is eased with a well-fitting supportive bra and simple pain relief as advised.", "Most have an excellent outlook. Report any new lump, skin change, nipple change or bloody discharge promptly so that cancer can be ruled out.", 0], [1, "Urinary incontinence (leaking urine)", "Passing urine without meaning to. Stress type: leaks when you cough, sneeze, laugh or lift. Urge type: a sudden strong need to go, and you cannot reach the toilet in time. It is common after childbirth and around menopause, and it is nothing to be ashamed of.", "Your story, a bladder diary (what you drink, when you pass urine, when you leak), a urine test to rule out infection, and a pelvic examination.", "Pelvic floor (Kegel) exercises, bladder training, weight loss if overweight, cutting down on tea, coffee and fizzy drinks, treating constipation, medicines for urge type, and surgery in selected cases.", "Most women improve a lot with exercises and simple changes. Do not stop drinking water to avoid leaks, because it makes the bladder more irritable.", 0]]);
Object.assign(EX,{"Menopause and perimenopause": ["Falling oestrogen as the ovaries run down. It can come earlier after surgery to remove the ovaries, or after chemotherapy or radiation.", "It cannot be prevented. Stay active, eat calcium-rich foods, do not smoke, keep a healthy weight, and check blood pressure, sugar and cholesterol and bone health from your late 40s."], "Missed periods (amenorrhoea)": ["Pregnancy, PCOS, thyroid disease, high prolactin, stress, very low body weight, over-exercise, breastfeeding, some medicines, and early menopause.", "Eat enough, avoid crash diets, manage stress and sleep, and see a doctor if periods stop for 3 months."], "Premature ovarian insufficiency (early menopause)": ["Often no cause is found. Others are autoimmune disease, genetic conditions, chemotherapy or radiation, and surgery on the ovaries.", "It usually cannot be prevented. Early diagnosis protects bone and heart health. See a doctor if periods stop or become very irregular before 40."], "Benign breast changes and lumps": ["Hormone changes through the cycle, age, and normal changes in breast tissue.", "Know how your breasts normally look and feel, and check them once a month. Any new lump needs a doctor, even if it does not hurt."], "Urinary incontinence (leaking urine)": ["Weak pelvic floor muscles after pregnancy and childbirth, lower oestrogen after menopause, obesity, constipation, a chronic cough, and urine infection.", "Do pelvic floor exercises every day, especially during and after pregnancy. Treat constipation and a long-lasting cough, and keep a healthy weight."]});
PR.push.apply(PR,[["Cervical screening (Pap smear, HPV test, VIA)", "Checks the cervix for early cell changes or for high-risk HPV, before cancer can develop. A soft instrument (speculum) is placed in the vagina and a small brush takes cells, or the cervix is looked at after a vinegar wash (VIA). It takes only a few minutes and may feel uncomfortable but should not be very painful. Many guidelines advise starting around age 30. Ask your doctor how often you need it."], ["Pelvic examination", "A doctor or nurse looks at the outside, then gently feels the womb and ovaries with gloved fingers, often with a speculum. You can ask for a woman examiner, a chaperone, or to stop at any time."], ["Clinical breast examination", "A trained health worker looks at and feels both breasts and the armpits for lumps or changes. It is quick, free at many government health centres, and is done in addition to checking your own breasts at home."], ["Endometrial biopsy", "A thin tube takes a tiny sample from the womb lining. It is used for heavy or irregular bleeding, bleeding after menopause, or thickened lining on ultrasound. It may cause cramps for a few minutes."], ["Bone density scan (DEXA)", "A low-dose X-ray scan of the hip and spine to check bone strength and the risk of fracture. It is used after menopause, with early menopause, or when there are other risk factors for weak bones."], ["Hormone and metabolic blood tests", "Tests such as thyroid (TSH), prolactin, FSH, LH and testosterone, with fasting sugar or HbA1c and cholesterol, help find the cause of irregular periods, PCOS, early menopause and infertility. Timing in the cycle can matter, so ask when to go."]]);
window.HH_openCondition=function(name){var t=AL[name],k=-1;
 q="";cur=-1;var qi=document.getElementById("lb-q");if(qi)qi.value="";
 if(!t){var w=String(name).toLowerCase().split(/[ ,]/)[0];q=w;if(qi)qi.value=w}
 draw();
 if(t){for(var i=0;i<I.length;i++)if(I[i][1]===t){k=i;break}}
 location.hash="library";
 setTimeout(function(){var d=k>-1?list.children[k]:list.children[0];if(d&&d.tagName==="DETAILS"){d.open=true;d.scrollIntoView({behavior:"smooth",block:"start"})}else{var s=document.getElementById("library");if(s)s.scrollIntoView()}},180)};
["All"].concat(G).forEach(function(g,j){var b=h("button",null,g);b.type="button";b.addEventListener("click",function(){cur=j-1;draw()});tabs.appendChild(b)});
document.getElementById("lb-q").addEventListener("input",function(e){q=e.target.value.trim().toLowerCase();draw()});
var pr=document.getElementById("lb-proc");
PR.forEach(function(p){var d=h("details");d.appendChild(h("summary",null,p[0]));d.appendChild(h("p",null,p[1]));pr.appendChild(d)});
draw();
})();
;

/* ---- script 26 ---- */
(function(){
var $=function(i){return document.getElementById(i)},doc=null,data=null,staff=false,must=false,gv="",GL={woman:"Woman",man:"Man",other:"Other or prefer not to say"};
var CO=[],ST={w:[["none","None of these"]],m:[["none","None of these"]]};
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function lock(on){document.body.style.overflow=on?"hidden":""}
function setG(v){gv=v;document.querySelectorAll(".bm-g").forEach(function(b){b.setAttribute("aria-checked",b.dataset.v===v?"true":"false")});refresh()}
function refresh(){
 var m=gv==="man",a=+$("bm-age").value,ad=m?a>=18:a>=20,sel=$("bm-st"),want=sel.dataset.want||sel.value||"none",key=m?"m":"w";
 if(sel.dataset.k!==key){sel.textContent="";ST[key].forEach(function(o){var op=mk("option",null,o[1]);op.value=o[0];sel.appendChild(op)});sel.dataset.k=key}
 sel.value=want;if(sel.value!==want)sel.value="none";sel.dataset.want="";
 var st=sel.value,sh=ad&&(!m||st==="pp");
 $("bm-stl").textContent=m?"Your situation":"Where are you now?";
 $("bm-stw").style.display=ad?"":"none";
 $("bm-lmw").style.display=sh?"":"none";
 $("bm-lml").textContent=m?"First day of her last period, if you know":(st==="pregnant"?"First day of your last period (we will find your due date)":"When did your last period start? (optional)");
 $("bm-cl").textContent=m?"Health conditions she has now":"Health conditions you have now";
 $("bm-syl").textContent=m?"Symptoms she has now":"Symptoms you have now";
}
var after=null;
function show(name,req){
 must=req;var d=data||{},p=(window.HH_prof&&HH_prof())||{};
 CO=window.HH_CO||CO;ST=window.HH_ST||ST;
 var co=$("bm-co");if(!co.children.length)CO.forEach(function(c){var l=mk("label"),i=mk("input");i.type="checkbox";i.value=c;l.appendChild(i);l.appendChild(document.createTextNode(c));co.appendChild(l)});
 co.querySelectorAll("input").forEach(function(i){i.checked=(p.conds||[]).indexOf(i.value)>-1});
 $("bm-name").value=d.name||p.name||name||"";$("bm-age").value=d.age||p.age||"";$("bm-city").value=d.city||"";$("bm-ph").value=d.phone||"";
 $("bm-lmp").value=p.lmp||"";$("bm-sym").value=p.sym||"";$("bm-n").value=p.notes||"";
 $("bm-st").dataset.want=p.st||"none";$("bm-st").dataset.k="";
 setG(d.g||p.g||"");
 $("bm-err").textContent="";
 $("bm-cancel").hidden=req;$("bm-out").hidden=!req;
 $("bm-h").textContent=req?"Complete your profile":"My profile";
 $("bm-sub").textContent=doc?(req?"Please tell us a few details to finish signing in. Only you can see them.":"Name, age and contact details are saved privately in your vault. Health details stay on this device. Only you can see them."):"Everything here stays on this device. Leave anything blank that you prefer not to say.";
 $("bm-save").textContent=req?"Save and continue":"Save";
 lock(true);$("bm").hidden=false;setTimeout(function(){$("bm-name").focus()},60)}
function hide(){$("bm").hidden=true;lock(false)}
function paint(){var b=$("bi-body");if(!b)return;b.textContent="";var e=$("bi-edit");
 if(!data){$("bi-t").textContent="Not filled in yet.";e.textContent="Add my details";e.hidden=false;return}
 $("bi-t").textContent="Not medical. Only you can see these.";
 [["Name",data.name],["Age",data.age],["Gender",GL[data.g]],["City or village",data.city],["Mobile",data.phone]].forEach(function(r){if(!r[1])return;var p=document.createElement("p");p.style.margin="0 0 4px";var s=document.createElement("b");s.textContent=r[0]+": ";p.appendChild(s);p.appendChild(document.createTextNode(r[1]));b.appendChild(p)});
 e.textContent="Edit details";e.hidden=false}
async function save(){var e=$("bm-err");e.textContent="";var n=$("bm-name").value.trim(),a=+$("bm-age").value,ph=$("bm-ph").value.trim();
 if(!n&&doc){e.textContent="Please enter your name.";return}
 if(!(a>=5&&a<=100)){e.textContent="Enter an age between 5 and 100.";return}
 if(!gv){e.textContent="Please choose your gender.";return}
 if(ph&&!/^[+\d][\d\s-]{6,15}$/.test(ph)){e.textContent="Enter a valid mobile number or leave it blank.";return}
 var m=gv==="man",ad=m?a>=18:a>=20,st=ad?$("bm-st").value:"none",sl=ad&&(!m||st==="pp"),lmp=sl?$("bm-lmp").value:"";
 if(lmp&&new Date(lmp+"T00:00:00")>new Date()){e.textContent="The last period date cannot be in the future.";return}
 var cs=[];$("bm-co").querySelectorAll("input:checked").forEach(function(i){cs.push(i.value)});
 var b=$("bm-save");b.disabled=true;
 try{
  if(doc)await doc.set({name:n,age:a,g:gv,city:$("bm-city").value.trim(),phone:ph,updated:Date.now()});
  if(window.HH_setHealth)HH_setHealth({g:gv,name:n,age:a,st:st,lmp:lmp,conds:cs,sym:$("bm-sym").value.trim(),notes:$("bm-n").value.trim()});
  hide();if(window.HH_refreshProfile)HH_refreshProfile();
 }catch(x){e.textContent="Could not save. Please check your connection and try again."}
 b.disabled=false}
document.querySelectorAll(".bm-g").forEach(function(b){b.addEventListener("click",function(){setG(b.dataset.v)})});
$("bm-age").addEventListener("input",refresh);$("bm-st").addEventListener("change",refresh);
$("bm-save").addEventListener("click",save);
$("bm-cancel").addEventListener("click",function(){try{sessionStorage.setItem("hh-skip","1")}catch(e){}hide()});
$("bm-so").addEventListener("click",function(){if(window.HH_SB)HH_SB.auth.signOut().then(function(){location.reload()})});
var be=$("bi-edit");if(be)be.addEventListener("click",function(){show("",false)});
window.HH_openBasic=function(){show("",false)};window.HH_basic=function(){return data};
$("bm").addEventListener("keydown",function(ev){if(ev.key==="Enter"&&ev.target.tagName==="INPUT")save()});
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&!$("bm").hidden&&!must)hide()});
if(window.HH_SB)(async function(){var r=await HH_SB.auth.getSession(),u=r.data.session&&r.data.session.user;
 if(!u){if($("bi-t"))$("bi-t").textContent="Sign in with Google to save your basic details here.";return}
 try{var rr=await HH_SB.rpc("my_role");staff=!!rr.data}catch(x){}
 var md=u.user_metadata||{},db=await claude.use("db");doc=db.doc("data/users/"+u.id+"/lists/basic/main");
 doc.onSnapshot(function(sn){data=sn.exists?sn.data():null;paint();
  if(data){if(must&&!$("bm").hidden)hide();if(window.HH_applyBasic)HH_applyBasic({name:data.name,age:String(data.age),g:data.g})}
  else if(!staff)show(md.full_name||md.name||"",true);
  if(window.HH_refreshProfile)HH_refreshProfile()})})().catch(function(){});
})();
;

/* ---- script 27 ---- */
(function(){
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function human(k){return k.replace(/([A-Z])/g," $1").replace(/[_-]/g," ").replace(/^./,function(c){return c.toUpperCase()})}
function val(v){if(v==null||v==="")return "";if(Array.isArray(v))return v.map(function(x){return typeof x==="object"?JSON.stringify(x):x}).join(", ");if(typeof v==="object")return JSON.stringify(v);return String(v)}
function msg(c,t){c.textContent="";c.appendChild(el("div","pv-brand","Femcura"));c.appendChild(el("p",null,t))}
async function run(){var pv=document.getElementById("pv"),c=document.getElementById("pv-c"),m=location.hash.match(/^#v=([A-Za-z0-9]+)/);
 if(!m){pv.hidden=true;document.body.style.overflow="";return}
 document.body.style.overflow="hidden";pv.hidden=false;msg(c,"Opening the shared profile...");
 if(!window.HH_SB){msg(c,"This page is not connected yet.");return}
 try{var r=await HH_SB.rpc("get_public_share",{t:m[1]}),d=r.data;
  if(r.error||!d){msg(c,"This link has expired or was stopped by its owner. Please ask the person to share a new one.");return}
  c.textContent="";c.appendChild(el("div","pv-brand","Femcura"));c.appendChild(el("h1",null,"Health profile of "+(d.name||"a patient")));
  c.appendChild(el("p","pv-sub","Shared by the patient. Viewable until "+new Date(d.expires).toLocaleString()+"."));
  var items=d.items||[];c.appendChild(el("h2",null,"Documents ("+items.length+")"));
  if(!items.length)c.appendChild(el("p",null,"No documents were shared."));
  items.forEach(function(i){var row=el("div","pv-doc"),t=el("div");t.appendChild(el("b",null,i.title||"Document"));if(i.type)t.appendChild(el("div","pv-sub",i.type));row.appendChild(t);var a=el("a",null,"View document");a.href=i.url;a.target="_blank";a.rel="noopener";row.appendChild(a);c.appendChild(row)});
  var p=d.profile;if(p){c.appendChild(el("h2",null,"Health profile"));var kv=el("div","pv-kv"),n=0;Object.keys(p).forEach(function(k){if(k==="saved")return;var v=val(p[k]);if(!v)return;n++;var x=el("div");x.appendChild(el("b",null,human(k)));x.appendChild(document.createTextNode(v));kv.appendChild(x)});if(n)c.appendChild(kv);else c.appendChild(el("p",null,"No profile details were shared."))}
  c.appendChild(el("p","pv-note","Shared by the patient through Femcura. This is information she provided, not a medical record or a diagnosis."));
  var pr=el("button","pv-pr","Print this page");pr.type="button";pr.addEventListener("click",function(){window.print()});c.appendChild(pr)
 }catch(e){msg(c,"Could not load this link. Please check your connection and try again.")}}
window.addEventListener("hashchange",run);run();
})();
;

/* ---- script 28 ---- */
(function(){
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
/* 1. every vault document becomes one small JPEG image */
var pdfP=null;
function loadPdf(){if(window.pdfjsLib)return Promise.resolve();if(pdfP)return pdfP;
 pdfP=new Promise(function(ok,no){var t=document.createElement("script");t.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";t.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";ok()};t.onerror=function(){pdfP=null;no(new Error("pdf"))};document.head.appendChild(t)});return pdfP}
function blobOf(c,q){return new Promise(function(ok){c.toBlob(ok,"image/jpeg",q)})}
function shrink(c,k){var n=document.createElement("canvas");n.width=Math.round(c.width*k);n.height=Math.round(c.height*k);var x=n.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,n.width,n.height);x.drawImage(c,0,0,n.width,n.height);return n}
window.HH_toJpeg=async function(f){
 var c=document.createElement("canvas"),x;
 if(f.type==="application/pdf"){await loadPdf();var pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise,n=Math.min(pdf.numPages,6),W=1100,pg=[],H=0;
  for(var i=1;i<=n;i++){var p=await pdf.getPage(i),sc=W/p.getViewport({scale:1}).width,v=p.getViewport({scale:sc}),pc=document.createElement("canvas");pc.width=Math.round(v.width);pc.height=Math.round(v.height);var px=pc.getContext("2d");px.fillStyle="#fff";px.fillRect(0,0,pc.width,pc.height);await p.render({canvasContext:px,viewport:v}).promise;pg.push(pc);H+=pc.height}
  c.width=W;c.height=H;x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);var y=0;pg.forEach(function(q){x.drawImage(q,0,y);y+=q.height})}
 else{var bm=await createImageBitmap(f,{imageOrientation:"from-image"}),s=Math.min(1,1600/Math.max(bm.width,bm.height));c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0,c.width,c.height);if(bm.close)bm.close()}
 var q=0.75,b=null,tries=0;
 for(;;){b=await blobOf(c,q);if(!b)throw new Error("fail");if(b.size<=700*1024)break;if(q>0.45){q-=0.1;continue}if(c.width>700&&tries<3){c=shrink(c,0.8);tries++;q=0.7;continue}break}
 return new File([b],f.name.replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"})};
/* 2. AI chat history saved to the signed-in user's vault */
var sid=Date.now().toString(36),msgs=[],tm=null,doc=null,live=false;
function plain(h){var d=document.createElement("div");d.innerHTML=h;return(d.textContent||"").replace(/\s+/g," ").trim().slice(0,1500)}
async function ready(){if(doc)return doc;if(!window.HH_SB||!window.claude)return null;var r=await HH_SB.auth.getSession(),u=r.data.session&&r.data.session.user;if(!u)return null;var db=await claude.use("db");doc=db.doc("data/users/"+u.id+"/lists/chats/"+sid);return doc}
function flush(){ready().then(function(d){if(d&&msgs.length)d.set({msgs:msgs.slice(-60),started:msgs[0].at,updated:Date.now()})}).catch(function(){})}
window.HH_chatLog=function(me,html){var t=me?String(html).slice(0,1500):plain(html);if(!t)return;if(!me&&!live)return;if(me)live=true;msgs.push({r:me?"u":"a",t:t,at:Date.now()});clearTimeout(tm);tm=setTimeout(flush,900)};
(async function(){var list=document.getElementById("ch-list");if(!list||!window.HH_SB||!window.claude)return;
 var r=await HH_SB.auth.getSession(),u=r.data.session&&r.data.session.user;
 if(!u){document.getElementById("ch-t").textContent="Sign in with Google to save your chats with Ask Tara here.";return}
 var base="data/users/"+u.id+"/lists/chats",db=await claude.use("db"),clr=document.getElementById("ch-clear"),cur=[];
 db.collection(base).onSnapshot(function(q){cur=q.docs;list.textContent="";
  var rs=q.docs.map(function(d){return{id:d.id,d:d.data()}}).sort(function(a,b){return(b.d.updated||0)-(a.d.updated||0)}).slice(0,30);
  clr.hidden=!rs.length;if(!rs.length){list.appendChild(el("p","note","No saved chats yet. Ask Tara a question and it will appear here."));return}
  rs.forEach(function(r){var ms=r.d.msgs||[],first=(ms.filter(function(m){return m.r==="u"})[0]||{}).t||"Chat",dt=el("details");dt.style.margin="0 0 10px";
   var sm=el("summary",null,new Date(r.d.updated||r.d.started||0).toLocaleDateString()+" · "+first.slice(0,60));sm.style.cursor="pointer";sm.style.fontWeight="600";dt.appendChild(sm);
   ms.forEach(function(m){var p=el("p");p.style.margin="8px 0 0";var b=el("b",null,m.r==="u"?"You: ":"Femcura: ");p.appendChild(b);p.appendChild(document.createTextNode(m.t));dt.appendChild(p)});
   var del=el("button","btn ol","Delete this chat");del.type="button";del.style.marginTop="10px";del.addEventListener("click",function(){db.doc(base+"/"+r.id).delete()});dt.appendChild(del);list.appendChild(dt)})});
 clr.addEventListener("click",function(){if(!confirm("Delete all your saved chats? This cannot be undone."))return;cur.forEach(function(d){db.doc(base+"/"+d.id).delete()})})
})().catch(function(){});
})();
;

/* ---- script 29 ---- */
(function(){var m=document.getElementById("hmic");if(!m)return;
m.addEventListener("click",function(){var b=document.getElementById("ag-btn");if(!b)return;
 if(b.getAttribute("aria-expanded")!=="true")b.click();
 setTimeout(function(){var k=document.getElementById("ag-mic");if(k&&!k.hidden&&k.offsetParent!==null)k.click();else{var i=document.getElementById("ag-in");if(i)i.focus()}},350)})})();
;

/* ---- script 30 ---- */
(function(){if(!window.HH_SB)return;
function set(x){window.HH_in=!!x}
HH_SB.auth.getSession().then(function(r){set(r.data.session)});HH_SB.auth.onAuthStateChange(function(e,x){set(x)});
window.HH_guestUsed=function(){if(window.HH_in)return true;var n=0;try{n=+localStorage.getItem("hh-aiq")||0}catch(e){}if(n>=5)return false;try{localStorage.setItem("hh-aiq",String(n+1))}catch(e){}return true}})();
;

/* ---- script 31 ---- */
(function(){
var CONTACT={email:"",phone:""};
var $=function(i){return document.getElementById(i)},box=$("cu"),link=$("ft-contact");if(!box||!link)return;
function open(){var e=$("cu-err");e.textContent="";$("cu-name").value=$("cu-name").value;var inf=$("cu-info");inf.textContent="";
 if(CONTACT.email||CONTACT.phone){var t=[];if(CONTACT.email)t.push("Email: "+CONTACT.email);if(CONTACT.phone)t.push("Phone: "+CONTACT.phone);inf.textContent=t.join("   ");inf.hidden=false}else inf.hidden=true;
 document.body.style.overflow="hidden";box.hidden=false;setTimeout(function(){$("cu-name").focus()},60)}
function close(){box.hidden=true;document.body.style.overflow=""}
link.addEventListener("click",function(ev){ev.preventDefault();open()});
$("cu-x").addEventListener("click",close);
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&!box.hidden)close()});
box.addEventListener("click",function(ev){if(ev.target===box)close()});
$("cu-send").addEventListener("click",async function(){var e=$("cu-err");e.textContent="";
 var n=$("cu-name").value.trim(),c=$("cu-contact").value.trim(),m=$("cu-msg").value.trim(),b=$("cu-send");
 if($("cu-hp").value){close();return}
 if(!n){e.textContent="Please enter your name.";return}
 if(c.length<5){e.textContent="Please enter an email or mobile number so we can reply.";return}
 if(m.length<5){e.textContent="Please write your message.";return}
 var last=0;try{last=+localStorage.getItem("hh-cu")||0}catch(x){}
 if(Date.now()-last<30000){e.textContent="Please wait a few seconds before sending another message.";return}
 if(!window.HH_SB){e.textContent="Messages are not connected yet.";return}
 b.disabled=true;b.textContent="Sending…";
 var r=await HH_SB.from("contact_messages").insert({name:n,contact:c,message:m});
 b.disabled=false;b.textContent="Send message";
 if(r.error){e.textContent="Could not send. Please check your connection and try again.";return}
 try{localStorage.setItem("hh-cu",String(Date.now()))}catch(x){}
 $("cu-name").value="";$("cu-contact").value="";$("cu-msg").value="";
 $("cu-sub").textContent="Thank you. Your message has been sent and we will get back to you soon.";
 setTimeout(function(){close();$("cu-sub").textContent="Questions, feedback or want to work with us? Send us a message and we will get back to you."},2200)})
})();
;

/* ---- script 32 ---- */
(function(){
var $=function(i){return document.getElementById(i)},box=$("pp");if(!box)return;
async function user(){if(!window.HH_SB)return null;var r=await HH_SB.auth.getSession();return r.data.session&&r.data.session.user}
async function open(){$("pp-err").textContent="";$("pp-conf").value="";var u=await user();$("pp-acts").hidden=!u;$("pp-guest").hidden=!!u;document.body.style.overflow="hidden";box.hidden=false}
function close(){box.hidden=true;document.body.style.overflow=""}
[$("ft-privacy"),$("bi-priv")].forEach(function(b){if(b)b.addEventListener("click",function(e){e.preventDefault();open()})});
$("pp-x").addEventListener("click",close);
box.addEventListener("click",function(e){if(e.target===box)close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!box.hidden)close()});
$("pp-dl").addEventListener("click",async function(){var e=$("pp-err");e.textContent="";var u=await user();if(!u)return;
 var d=await HH_SB.from("docs").select("path,data,updated_at").eq("owner",u.id),p=await HH_SB.from("public_shares").select("token,data,expires_at").eq("owner",u.id);
 if(d.error){e.textContent="Could not prepare your data. Please try again.";return}
 var out={exported:new Date().toISOString(),account:{email:u.email||null,name:(u.user_metadata||{}).full_name||null},saved:d.data,shareLinks:p.data||[]};
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));a.download="femcura-my-data.json";a.click()});
$("pp-del").addEventListener("click",async function(){var e=$("pp-err"),b=$("pp-del");e.textContent="";
 if($("pp-conf").value.trim().toUpperCase()!=="DELETE"){e.textContent="Type DELETE to confirm.";return}
 var u=await user();if(!u)return;b.disabled=true;b.textContent="Deleting…";
 try{var st=HH_SB.storage.from("vault"),l=await st.list(u.id,{limit:1000});if(l.data&&l.data.length)await st.remove(l.data.map(function(o){return u.id+"/"+o.name}));
  var r=await HH_SB.rpc("delete_my_account");if(r.error)throw r.error;
  try{Object.keys(localStorage).forEach(function(k){if(k.indexOf("hh-")===0)localStorage.removeItem(k)});sessionStorage.clear()}catch(x){}
  try{await HH_SB.auth.signOut({scope:"local"})}catch(x){}
  location.href=location.pathname}
 catch(x){e.textContent="Could not delete your account. Please try again or use Contact us.";b.disabled=false;b.textContent="Delete my account and data"}});
})();
;

/* ---- script 33 ---- */
(function(){
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var LAB={requests:["Free doctor call","#book"],aid:["Help request","#aidreq"],mh:["Psychologist booking","#mental"],partners:["Partner application","#join"]},ST={"new":"Received","called":"We have called you","no-answer":"We could not reach you","closed":"Closed"};
window.HHPatient=async function(c){c.textContent="Loading…";
 if(!window.HH_SB){c.textContent="Not connected yet.";return}
 var s=(await HH_SB.auth.getSession()).data.session;if(!s){c.textContent="Please sign in with Google.";return}
 var u=s.user,b=await HH_SB.from("docs").select("data").eq("path","data/users/"+u.id+"/lists/basic/main").maybeSingle(),nm=(b.data&&b.data.data&&b.data.data.name)||(u.user_metadata||{}).full_name||"";
 var r=await HH_SB.from("docs").select("path,data").eq("owner",u.id).in("coll",["requests","aid","mh","partners"]);
 c.textContent="";c.appendChild(el("h2",null,nm?"Hello, "+nm:"Hello"));
 c.appendChild(el("p","note","Your requests and shortcuts. Only you can see this page."));
 var q=el("div","pt-q");[["Document vault","#vault"],["Free doctor call","#book"],["Period tracker","#cycle"],["Health library","#library"]].forEach(function(l){var a=el("a","btn ol",l[0]);a.href=l[1];q.appendChild(a)});
 var pv=el("button","btn ol","Privacy and my data");pv.type="button";pv.addEventListener("click",function(){var f=document.getElementById("ft-privacy");if(f)f.click()});q.appendChild(pv);c.appendChild(q);
 c.appendChild(el("h3",null,"My requests"));
 var rows=(r.data||[]);if(!rows.length){c.appendChild(el("p","note","You have not sent any requests yet. Book a free doctor call or ask for help and the status will show here."));return}
 rows.forEach(function(w){var d=w.data,coll=w.path.split("/")[0],L=LAB[coll],card=el("div","pt-c"),h=el("h3",null,L[0]);
  if(d.status)h.appendChild(el("span","pt-pill",ST[d.status]||String(d.status)));card.appendChild(h);
  if(d.notes)card.appendChild(el("p",null,"Note from the team: "+d.notes));
  if(d.created)card.appendChild(el("p",null,"Sent on "+new Date(d.created).toLocaleDateString()));
  var a=el("a",null,"Open this page");a.href=L[1];a.style.cssText="display:inline-block;margin-top:8px;color:#c93a74;font-weight:700";card.appendChild(a);c.appendChild(card)})};
})();
;

/* ---- script 34 ---- */
(function(){
if(!window.speechSynthesis)return;
var FEM=/female|woman|swara|neerja|kalpana|heera|lekha|veena|aditi|raveena|priya|zira|hazel|susan|samantha|karen|moira|tessa|fiona|victoria|serena|jenny|aria|sonia|libby|natasha|google हिन्दी|google hindi|google uk english female|google us english/i;
var MALE=/\bmale\b|hemant|ravi\b|rishi|prabhat|madhur|david|mark\b|george|james|daniel|guy\b|ryan|thomas|alex\b/i;
function score(v,L){var n=v.name||"",sc=0;if(MALE.test(n)&&!/female/i.test(n))return-99;
 if(FEM.test(n))sc+=5;if(/natural|online|neural/i.test(n))sc+=3;if(/-IN|_IN/i.test(v.lang))sc+=2;if(v.localService)sc+=1;
 if(L==="hi"&&/hindi|हिन्दी|hi-IN/i.test(n+v.lang))sc+=1;return sc}
function pick(L){var vs=speechSynthesis.getVoices(),best=null,bs=-1;
 function run(p){vs.forEach(function(v){if(v.lang.toLowerCase().indexOf(p)!==0)return;var sc=score(v,L);if(sc>bs){bs=sc;best=v}})}
 run(L);if(!best||bs<5)run("en");return best}
function browser(text,L){var v=pick(L),ps=text.match(/[^.!?।\n]+[.!?।]*/g)||[text];
 ps.forEach(function(p){p=p.trim();if(!p)return;var u=new SpeechSynthesisUtterance(p);u.lang=L==="hi"?"hi-IN":"en-IN";if(v){u.voice=v;u.lang=v.lang}u.rate=L==="hi"?.9:.94;u.pitch=1.08;speechSynthesis.speak(u)})}
/* natural cloud voice (api/tts.js), with the browser voice as a safe fallback */
var A=null,tok=0,busy=false,fails=0,nativeCancel=speechSynthesis.cancel.bind(speechSynthesis);
function unlock(){if(A)return;A=new Audio();A.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";var p=A.play();if(p&&p.catch)p.catch(function(){})}
["pointerdown","touchstart","keydown"].forEach(function(e){window.addEventListener(e,unlock,{once:true,passive:true})});
speechSynthesis.cancel=function(){tok++;busy=false;if(A){try{A.pause()}catch(e){}}nativeCancel()};
window.HH_speaking=function(){return busy};
function chunks(t){var ps=t.match(/[^.!?।\n]+[.!?।]*/g)||[t],out=[],c="";ps.forEach(function(p){p=p.trim();if(!p)return;if(c&&(c+" "+p).length>260){out.push(c);c=p}else c=c?c+" "+p:p});if(c)out.push(c);return out}
function wavOf(t,L){return fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:t,lang:L})}).then(function(r){if(!r.ok)throw new Error("tts");return r.blob()})}
async function cloud(text,L,my){var cs=chunks(text),next=wavOf(cs[0],L),i=0;
 try{for(;i<cs.length;i++){var b=await next;if(my!==tok)return;
   if(i+1<cs.length){next=wavOf(cs[i+1],L);next.catch(function(){})}
   await new Promise(function(ok,no){var u=URL.createObjectURL(b);A.onended=function(){URL.revokeObjectURL(u);ok()};A.onerror=function(){no(new Error("play"))};A.src=u;var p=A.play();if(p&&p.catch)p.catch(no)})}
  fails=0;busy=false}
 catch(e){busy=false;fails++;if(my===tok)browser(cs.slice(i).join(" "),L)}}
window.HH_say=function(text,L){if(!text)return;text=String(text).replace(/\s+/g," ").trim();if(!text)return;
 if(!L)L=/[\u0900-\u097F]/.test(text)?"hi":"en";
 speechSynthesis.cancel();var my=tok;
 if(A&&fails<2&&text.length<=900&&location.protocol.indexOf("http")===0){busy=true;cloud(text,L,my)}else browser(text,L)};
speechSynthesis.getVoices();
})();
;

/* ---- script 35 ---- */
(function(){
var K="tara-v2",Q=["A mother’s strength is quiet, but it holds the whole family together.", "You do not have to be perfect. You only have to keep caring, and you already do.", "Resting is not laziness. A tired mother needs sleep, food and kindness too.", "Every check-up you attend is a gift to your baby and to yourself.", "Asking for help is a sign of wisdom, not weakness.", "Your body is doing something wonderful. Be patient with it.", "Some days are hard. You have already got through every hard day so far.", "Eat well today. Your health matters as much as everyone else’s in the house.", "A good mother looks after herself too.", "Your feelings are real. Talk about them, and let someone listen.", "Small steps still move you forward: one walk, one meal, one glass of water.", "You are not alone. Many mothers feel what you feel today.", "Your dreams do not end when you become a mother.", "Learning about your own body is a powerful thing.", "Your voice matters. Say it clearly, and say it again if you need to.", "Good health is your right, not a favour.", "Courage is not having no fear. It is going to the clinic anyway.", "A healthy, educated girl changes her family and her village.", "You deserve rest, respect and good care.", "Strong women lift each other up. Be someone’s helper today.", "No question about your health is silly. Ask it.", "Say no to what hurts you. Say yes to what heals you.", "Your worth is not measured by how much you do for others.", "A new day is a new chance to take care of yourself.", "Every woman’s story is a story of strength, even on the quiet days.", "You can be gentle and brave at the same time.", "Healing takes time. Be as kind to yourself as you are to others.", "Your health today builds your family’s tomorrow.", "Listening to your body is wisdom. If something feels wrong, get it checked.", "Later in pregnancy your baby can hear your voice. Talk and sing to them.", "Drink some water, take a deep breath and relax your shoulders. You are doing fine.", "Be proud of how far you have come, even if no one says it.", "Every woman deserves a safe home and a safe road.", "You are allowed to ask questions and to make choices about your own body.", "Hope is a habit. Start with one kind thought about yourself today.", "Motherhood is a journey with many helpers. Let family, your ASHA and doctors walk with you.", "Tiny seeds become big trees. Your care today grows a healthy tomorrow.", "Your sleep, your food and your smile all count as medicine.", "Courage grows when women stand together.", "Whatever today brings, you are enough."];
var d0=new Date(),TODAY=d0.getFullYear()+"-"+("0"+(d0.getMonth()+1)).slice(-2)+"-"+("0"+d0.getDate()).slice(-2);
function quote(){return Q[Math.floor(Date.UTC(d0.getFullYear(),d0.getMonth(),d0.getDate())/864e5)%Q.length]}
var mem={};
function load(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return mem}}
var st=load();
function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){mem=st}}
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var dim=$("ta-dim"),dd=[$("ta-d1"),$("ta-d2"),$("ta-d3"),$("ta-d4")],ring=$("ta-ring"),pop=$("ta-pop"),body=$("ta-body"),agb=$("ag-btn");
var si=false,tour=null,mode="",last="",snap=false;
function hasDoc(){return !!document.querySelector("#v-list .req")}
function staff(){var m=window.HHD_me&&window.HHD_me();return !!(m&&m.role&&m.role!=="patient")}
function sess(cb){var sb=window.HH_SB;if(!sb||!sb.auth){cb(false);return}try{sb.auth.getSession().then(function(r){cb(!!(r&&r.data&&r.data.session))},function(){cb(false)})}catch(e){cb(false)}}
function vis(e){return !!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden")}
var paused=false;
function obOpen(){var o=document.getElementById("bm");return !!(o&&!o.hidden)}
function btn(t,cls,fn){var b=el("button","ta-b "+(cls||""),t);b.type="button";b.addEventListener("click",fn);return b}
function link(t,cls,href){var a=el("a","ta-b "+(cls||""),t);a.href=href;a.addEventListener("click",function(){hidePop()});return a}

var S={
a:[
 {t:"Namaste! I’m Tara.",x:"I’ll show you, step by step, how to create your free account and add your first document. It takes about 2 minutes.",b:[["Start","p","next"],["Not now","","off"]]},
 {sel:'#auth a[href="#login"]',x:"Step 1: tap “Sign in” here.",wait:"click",skipIf:function(){return si}},
 {page:"login",sel:"#lg-g",x:"Step 2: tap “Continue with Google” and pick your Google account. It is free, and only you can see what you save.",wait:"click",then:"b"}
],
b:[
 {t:"You’re signed in!",x:"Now let’s add your first document, for example your Mother and Child Protection (MCP) card or a recent report.",b:[["Show me how","p","next"],["Later","","off"]]},
 {sel:"nav details.more summary",x:"Step 3: tap “Menu”.",wait:"click",skipIf:function(){var m=document.querySelector("nav details.more");return !!(m&&m.open)}},
 {sel:'.menu a[href="#vault"]',x:"Step 4: tap “Document vault”.",wait:"click",need:1},
 {page:"vault",sel:"#v-type",x:"Step 5: choose what kind of document it is, for example “Antenatal (MCP) card”.",wait:"change"},
 {page:"vault",sel:"#v-title",x:"Step 6: give it a short name if you like, for example “20 week scan”. This is optional.",b:[["Next","p","next"]]},
 {page:"vault",sel:"#v-file",x:"Step 7: tap here and choose a clear photo or PDF, up to 10 MB.",wait:"change"},
 {page:"vault",sel:"#v-up",x:"Step 8: tap “Add to vault”.",wait:"doc"},
 {t:"Wonderful! Your first document is safe.",x:"Only you can see it. A doctor can see it only after you say yes.",b:[["Book a free doctor call","p","go:medical"],["Explore Femcura","","go:home"],["Close","","done"]],fin:1}
]};

function cur(){return tour&&S[tour.id][tour.i]}
function target(){var c=cur();if(!c||!c.sel)return null;var e=document.querySelector(c.sel);return vis(e)?e:null}
function end(why){paused=false;tour=null;dim.hidden=true;pop.hidden=true;mode="";if(why==="off")st.tour="off";if(why==="done")st.tour="done";save()}
function hidePop(){pop.hidden=true;if(mode==="corner")mode=""}
function act(code){if(code==="next")next();else if(code==="off")end("off");else if(code==="done")end("done");else if(code.indexOf("go:")===0){end("done");location.hash=code.slice(3)}}
function next(){var c=cur();if(!c)return;if(c.then){st.tour=c.then;save();end("keep");return}
 if(tour.i>=S[tour.id].length-1){end("done");return}tour.i++;render()}
function start(id,i){tour={id:id,i:i||0,t0:0,miss:false};st.tour=id;save();mode="tour";last="";snap=true;pop.classList.add("ta-snap");dim.hidden=false;pop.hidden=false;render();loop()}
function render(){
 while(tour&&cur()&&cur().skipIf&&cur().skipIf())tour.i++;
 var c=cur();if(!c){end("done");return}
 tour.t0=0;tour.miss=false;last="";
 if(c.page&&location.hash.slice(1)!==c.page){tour.route=Date.now();location.hash=c.page}
 body.textContent="";
 if(c.t)body.appendChild(el("h2",null,c.t));
 body.appendChild(el("p",null,c.x));
 var r=el("div","ta-r");
 (c.b||[]).forEach(function(b){r.appendChild(btn(b[0],b[1],function(){act(b[2])}))});
 if(c.wait==="change")r.appendChild(btn("Next","",function(){next()}));
 if(!c.fin&&!(c.b&&c.b[1]&&c.b[1][2]==="off"))r.appendChild(btn("Skip tour","ta-s",function(){end("off")}));
 body.appendChild(r);
 if(c.fin){st.done=1;st.tour="done";save()}
 pop.dataset.arrow="";
 var t=target();if(t){try{t.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}}
 var f=r.querySelector(".p");if(f&&!c.sel){try{f.focus({preventScroll:true})}catch(e){}}
}
function fill(e,x,y,w,h){e.style.cssText="left:"+x+"px;top:"+y+"px;width:"+w+"px;height:"+h+"px"}
function setDim(x,y,w,h){var W=innerWidth,H=innerHeight;
 if(!w){fill(dd[0],0,0,W,H);fill(dd[1],0,0,0,0);fill(dd[2],0,0,0,0);fill(dd[3],0,0,0,0);ring.style.display="none";return}
 fill(dd[0],0,0,W,y);fill(dd[1],0,y+h,W,H-y-h);fill(dd[2],0,y,x,h);fill(dd[3],x+w,y,W-x-w,h);
 ring.style.cssText="display:block;left:"+x+"px;top:"+y+"px;width:"+w+"px;height:"+h+"px"}
function layout(r){
 var W=innerWidth,H=innerHeight,pad=8,bw=Math.min(340,W-24),bh,left,top,arrow="";
 pop.style.width=bw+"px";bh=pop.offsetHeight;
 if(r){
  var x=Math.max(0,r.left-pad),y=Math.max(0,r.top-pad),w=Math.min(W,r.right+pad)-x,h=Math.min(H,r.bottom+pad)-y,cx=r.left+r.width/2;
  setDim(x,y,w,h);
  left=Math.max(12,Math.min(W-bw-12,cx-bw/2));
  if(y+h+16+bh<=H-8){top=y+h+16;arrow="up"}else if(y-16-bh>=8){top=y-16-bh;arrow="down"}else top=Math.max(8,H-bh-12);
  pop.style.setProperty("--ax",Math.max(30,Math.min(bw-30,cx-left))+"px")
 }else{setDim(0,0,0,0);left=(W-bw)/2;top=Math.max(8,(H-bh)/2)}
 pop.dataset.arrow=arrow;pop.style.left=left+"px";pop.style.top=top+"px";
 if(snap){void pop.offsetWidth;pop.classList.remove("ta-snap");snap=false}
}
function frame(){
 var c=cur();if(!c)return;
 if(obOpen()){if(!paused){paused=true;dim.hidden=true;pop.hidden=true}return}
 if(paused){paused=false;dim.hidden=false;pop.hidden=false;last="";snap=true;pop.classList.add("ta-snap")}
 if(tour.id==="b"&&hasDoc()&&!c.fin&&tour.i<S.b.length-1){tour.i=S.b.length-1;render();return}
 if(c.wait==="doc"&&hasDoc()){next();return}
 var t=target();
 if(c.sel&&!t){
  if(c.need&&tour.i>0){tour.i--;render();return}
  if(c.page&&location.hash.slice(1)!==c.page&&Date.now()-(tour.route||0)>900){tour.route=Date.now();location.hash=c.page}
  tour.t0=tour.t0||Date.now();
  if(Date.now()-tour.t0>1800&&!tour.miss){tour.miss=true;var r0=body.querySelector(".ta-r");if(r0)r0.insertBefore(btn("Next","p",function(){next()}),r0.firstChild)}
 }else tour.t0=0;
 var r=t?t.getBoundingClientRect():null;
 var key=(r?[r.left,r.top,r.width,r.height].map(Math.round).join():"n")+"|"+innerWidth+"|"+innerHeight+"|"+pop.offsetHeight;
 if(key===last)return;last=key;layout(r)
}
function loop(){if(!tour)return;frame();requestAnimationFrame(loop)}

document.addEventListener("click",function(e){var c=cur();if(!c||c.wait!=="click"||!c.sel)return;var t=document.querySelector(c.sel);
 if(t&&(e.target===t||t.contains(e.target))){if(c.then){st.tour=c.then;save()}setTimeout(next,150)}},true);
document.addEventListener("change",function(e){var c=cur();if(!c||c.wait!=="change"||!c.sel)return;var t=document.querySelector(c.sel);if(t&&e.target===t)setTimeout(next,120)},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if(tour)end("off");else if(mode==="corner")hidePop()}});
$("ta-x").addEventListener("click",function(){if(tour)end("off");else hidePop()});
addEventListener("resize",function(){if(mode==="corner")cornerPos()});
try{if(window.HH_SB&&HH_SB.auth&&HH_SB.auth.onAuthStateChange)HH_SB.auth.onAuthStateChange(function(ev,sn){si=!!sn})}catch(e){}

function cornerPos(){var W=innerWidth,H=innerHeight,bw=Math.min(340,W-24);pop.style.width=bw+"px";var bh=pop.offsetHeight;pop.classList.add("ta-snap");pop.style.left=(W-bw-12)+"px";pop.style.top=Math.max(8,H-bh-78)+"px";pop.dataset.arrow=""}
function corner(build){mode="corner";dim.hidden=true;body.textContent="";build();pop.hidden=false;cornerPos()}
function share(){var a=el("a","ta-b","Share on WhatsApp");a.target="_blank";a.rel="noopener noreferrer";a.href="https://wa.me/?text="+encodeURIComponent("“"+quote()+"” (Tara, Femcura) "+location.href.split("#")[0]);return a}
function showQuote(){corner(function(){
 body.appendChild(el("p","ta-k","Today’s thought for you"));
 body.appendChild(el("p","ta-q","“"+quote()+"”"));
 var r=el("div","ta-r");r.appendChild(share());
 r.appendChild(btn("Ask Tara","",function(){hidePop();if(agb)agb.click()}));
 body.appendChild(r)})}
function offer(){corner(function(){
 body.appendChild(el("h2",null,"Add your first document?"));
 body.appendChild(el("p",null,"I can show you how, step by step."));
 var r=el("div","ta-r");r.appendChild(btn("Show me how","p",function(){start("b",1)}));r.appendChild(btn("Later","",hidePop));body.appendChild(r)})}
function dailyQuote(){if(st.q===TODAY)return;st.q=TODAY;save();showQuote()}

if(agb)agb.addEventListener("click",function(){if(mode==="corner")hidePop();setTimeout(function(){
 var log=$("ag-log");if(!log||!log.childNodes.length||log.querySelector(".ta-chips")||staff())return;
 var w=el("div","ta-chips");
 if(!(si&&hasDoc())){var b=el("button",null,"Show me how to get started");b.type="button";b.addEventListener("click",function(){var x=$("ag-x");if(x)x.click();if(si)start("b",1);else start("a")});w.appendChild(b)}
 var q=el("button",null,"Today’s thought");q.type="button";q.addEventListener("click",function(){var x=$("ag-x");if(x)x.click();showQuote()});w.appendChild(q);
 log.appendChild(w);log.scrollTop=log.scrollHeight},80)});

function boot(){
 if(staff()){dailyQuote();return}
 if(si&&hasDoc()){st.done=1;save()}
 if(!st.seen){st.seen=1;st.q=TODAY;save();if(!si)start("a");else if(!hasDoc())start("b");return}
 if(si&&st.tour==="b"&&!hasDoc()){start("b");return}
 if(si&&!hasDoc()&&st.nag!==TODAY){st.nag=TODAY;st.q=TODAY;save();offer();return}
 dailyQuote()
}
function hi(done){
 var first=false;try{first=!localStorage.getItem("hh-tara-met")}catch(e){}
 if(first&&window.HHTaraHello){try{localStorage.setItem("hh-tara-met","1");sessionStorage.setItem("tara-hi","1")}catch(e){}window.HHTaraHello(function(){setTimeout(done,350)});return}
 var h=$("ta-hi"),seen="";try{seen=sessionStorage.getItem("tara-hi")}catch(e){}
 if(!h||seen){done();return}
 try{sessionStorage.setItem("tara-hi","1")}catch(e){}
 var t,fin=false;
 function close(go){if(fin)return;fin=true;clearTimeout(t);h.hidden=true;h.classList.remove("on");if(agb)agb.classList.remove("ta-waving");if(go)setTimeout(done,350)}
 h.hidden=false;void h.offsetWidth;h.classList.add("on");if(agb)agb.classList.add("ta-waving");
 $("ta-hi-x").addEventListener("click",function(e){e.stopPropagation();close(true)});
 h.addEventListener("click",function(){close(false);if(agb)agb.click()});
 t=setTimeout(function(){close(true)},4800)
}
if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)document.querySelectorAll("#tara animate").forEach(function(a){a.remove()});
sess(function(s){si=s;setTimeout(function(){hi(boot)},900)});
})();
;

/* ---- script 36 ---- */
(function(){
var inn=false,GL={woman:"Woman",man:"Man",other:"Other or prefer not to say"},
SL={none:"None of these",pregnant:"I am pregnant",new:"I have a baby under 1 year",trying:"I am trying to get pregnant",pp:"My partner is pregnant",nf:"We have a new baby",pl:"We are planning a baby"};
function $(i){return document.getElementById(i)}
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function isStaff(){var m=window.HHD_me&&HHD_me();return !!(m&&m.role&&m.role!=="patient")}
function edit(e){if(e)e.preventDefault();if(window.HH_openBasic)HH_openBasic()}
function sync(){
 var a=$("ob-edit");if(a)a.style.display=inn?"":"none";
 var bar=$("auth"),t=$("pf-top");
 if(!bar)return;
 if(!inn||!isStaff()){if(t)t.remove();return}
 if(!t&&bar.children.length){t=mk("a",null,"My profile");t.id="pf-top";t.href="#home";t.addEventListener("click",edit);bar.insertBefore(t,bar.firstChild)}
}
function setIn(x){inn=!!x;sync();if(location.hash==="#patient")renderInline()}
if(window.HH_SB&&HH_SB.auth){
 HH_SB.auth.getSession().then(function(r){setIn(r.data.session)},function(){setIn(false)});
 HH_SB.auth.onAuthStateChange(function(e,x){setIn(x)});
}else setIn(false);
var au=$("auth");if(au&&window.MutationObserver)new MutationObserver(sync).observe(au,{childList:true});
var oe=$("ob-edit");if(oe)oe.addEventListener("click",function(e){if(isStaff())edit(e)});
function group(b,title,rows){
 var g=mk("div","pf-g");g.appendChild(mk("h3",null,title));var n=0;
 rows.forEach(function(r){var v=r[1];if(v==null||v==="")return;n++;var d=mk("div","pf-r");d.appendChild(mk("b",null,r[0]));d.appendChild(mk("span",null,v));g.appendChild(d)});
 if(!n)g.appendChild(mk("p","pf-m","Nothing added yet."));
 b.appendChild(g)}
function fd(s){var d=new Date(s+"T00:00:00");return isNaN(d)?s:d.toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}
async function renderInline(){
 var box=$("pf-inline");if(!box)return;
 var email="";
 try{var r=await HH_SB.auth.getSession(),u=r.data.session&&r.data.session.user;if(u)email=u.email||""}catch(e){}
 var bs=(window.HH_basic&&HH_basic())||{},p=(window.HH_prof&&HH_prof())||{};
 var g=p.g||bs.g||"",ad=+(p.age||bs.age)>=20,panel=mk("div","panel b");panel.style.marginBottom="8px";
 group(panel,"Sign-in",[["Google email",email]]);
 group(panel,"Your details",[["Name",p.name||bs.name],["Age",p.age||bs.age],["Gender",GL[g]],["City or village",bs.city],["Mobile",bs.phone]]);
 group(panel,"Your health",[["Situation",ad&&p.st&&p.st!=="none"?SL[p.st]:""],["Last period",ad&&p.lmp?fd(p.lmp):""],["Conditions",p.conds&&p.conds.length?p.conds.join(", "):""],["Symptoms",p.sym],["Notes",p.notes]]);
 var b=mk("button","btn",(bs.name||p.name)?"Edit my profile":"Add my details");b.type="button";b.addEventListener("click",edit);panel.appendChild(b);
 box.textContent="";box.appendChild(panel)}
window.HH_refreshProfile=renderInline;
window.addEventListener("hashchange",function(){if(location.hash==="#patient")renderInline()});
if(location.hash==="#patient")renderInline();
})();
;

/* ---- script 37 ---- */
(function(){
var n=document.getElementById("sn"),inn=null;
function dis(){try{return sessionStorage.getItem("hh-sn")==="1"}catch(e){return false}}
function upd(){n.hidden=!(inn===false&&!dis()&&location.hash!=="#login")}
var t=document.querySelector(".sos");
if(t&&t.parentNode)t.parentNode.insertBefore(n,t);else document.body.insertBefore(n,document.body.firstChild);
document.getElementById("sn-in").addEventListener("click",function(){location.hash="login"});
document.getElementById("sn-x").addEventListener("click",function(){try{sessionStorage.setItem("hh-sn","1")}catch(e){}upd()});
window.addEventListener("hashchange",upd);
if(window.HH_SB&&HH_SB.auth){
 HH_SB.auth.getSession().then(function(r){inn=!!r.data.session;upd()},function(){inn=false;upd()});
 HH_SB.auth.onAuthStateChange(function(e,x){inn=!!x;upd()});
}
})();
;

/* ---- script 38 ---- */
document.addEventListener("click",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("bm")&&!t.hidden)document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}))});
;

/* ---- script 39 ---- */
document.addEventListener("click",function(e){var a=document.getElementById("ag");if(!a||a.hidden)return;var t=e.target;if(t.closest&&(t.closest("#ag")||t.closest("#ag-btn")||t.closest("#ta-hi")))return;var x=document.getElementById("ag-x");if(x)x.click()});
