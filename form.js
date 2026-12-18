{
/* ===== Settings: change these for your agency ===== */
const AGENCY = 'VNG';            // printed on the PDF
const WHATSAPP = '919676192977';             // your WhatsApp number with country code, e.g. '919876543210' (leave '' to hide the button)
const EMAIL = 'info@visanexusglobal.com';                // your email, e.g. 'forms@example.com' (leave '' to hide)
const KEY = 'b1b2-form-v1';
const SB_URL = 'https://huvdfmuvslcvadauvgzq.supabase.co';   // Supabase project (form submissions)
const SB_KEY = 'sb_publishable_yQpwwWRuWPJlaeJM4mN7eA_PutmE0F3'; // public key: can only ADD forms, never read them      // storage key on the customer's device

/* ===== Questions (same numbers as the Word form) =====
   t:text d:date ta:long text s:choice yn:Yes/No (+details) tel email num
   r:required  if:show only when  det:label for details box when Yes */
const EDU = ['No formal schooling','10th / secondary school','Intermediate / 12th',"Bachelor's degree",'Post graduation'];
const lvl = v => Math.max(0, EDU.indexOf(v.fedu));   // 0 none .. 4 post graduation
const OCC = ['Employed (job)','Self-employed / business','Agriculture / farming','Student','Retired','Homemaker','Not working at present'];
const PWT = ['Employment (job)','Self-employment / business','Agriculture / farming'];
const RT = i => v => v.frtt===PWT[i];
const PW = i => v => v.fprev==='Yes' && v.fpwt===PWT[i];
const MARRIED = v => ['Married','Widowed','Divorced','Separated'].includes(v.f6);
const S = [
 {t:'Personal information', f:[
  [1,'First name','t',{r:1,hint:'as per passport'}],
  [2,'Last name / surname','t',{r:1,hint:'as per passport'}],
  [3,'Date of birth','d',{r:1}],
  [4,'Place of birth','t',{r:1,hint:'city, state'}],
  [5,'Sex','s',{r:1,o:['Male','Female']}],
  [6,'Marital status','s',{r:1,o:['Single','Married','Widowed','Divorced','Separated']}],
  [7,'Present home address','ta',{r:1,hint:'complete address with PIN code'}],
  [8,'Mailing address','ta',{hint:'only if different from home address'}]]},
 {t:'Passport details', f:[
  [9,'Passport number','t',{r:1,up:1}],
  [10,'Passport issue date','d',{r:1}],
  [11,'Passport expiry date','d',{r:1}],
  [12,'Place of issue','t',{r:1}],
  [13,'Nationality','t',{r:1,def:'Indian'}],
  [14,'Any other nationalities?','yn',{r:1,det:'Which nationality?'}],
  [15,'Have you ever lost your passport, or had it stolen?','yn',{r:1,det:'Give the reason and passport number'}],
  [16,'Have you used any other names?','yn',{r:1,det:'Mention the other name(s)'}]]},
 {t:'Contact information', f:[
  [17,'Aadhaar card number','num',{r:1,len:12}],
  [18,'Mobile phone number','tel',{r:1}],
  [19,'Work phone number','tel',{}],
  [20,'Email ID','email',{r:1}]]},
 {t:'Trip sponsorship', f:[
  [21,'Who is sponsoring your trip?','s',{r:1,o:['Self','Father','Mother','Spouse','Son / daughter','Other relative or friend','Company / organization']}],
  [22,"Sponsor's surname",'t',{r:1,if:v=>v.f21&&v.f21!=='Self'&&!/Company/.test(v.f21)}],
  [23,"Sponsor's first name",'t',{r:1,if:v=>v.f21&&v.f21!=='Self'&&!/Company/.test(v.f21)}],
  [24,"Sponsor's complete address",'ta',{r:1,if:v=>v.f21&&v.f21!=='Self'}],
  [25,"Sponsor's contact number & email ID",'t',{r:1,if:v=>v.f21&&v.f21!=='Self'}],
  [26,'Company / organization details','ta',{r:1,hint:'name, relationship to you',if:v=>/Company/.test(v.f21||'')}]]},
 {t:'U.S. travel information', f:[
  [27,'Are you invited by any U.S. organization or individual?','yn',{r:1}],
  [28,'U.S. organization or person name','t',{r:1,if:v=>v.f27==='Yes'}],
  [29,'Hotel name','t',{hint:'if staying in a hotel'}],
  [30,'U.S. contact address','ta',{r:1}],
  [31,'U.S. contact phone number','tel',{}],
  [32,'Which U.S. visa are you applying for?','s',{r:1,o:['B1/B2','B1 (business)','B2 (tourism / visit)']}],
  [33,'Date of arrival in the USA','d',{r:1}],
  [34,'Date of departure from the USA','d',{r:1}],
  [35,'Arrival city in the USA','t',{r:1}],
  [36,'Departure city in the USA','t',{r:1}]]},
 {t:'U.S. family & relatives', f:[
  [37,'Do you have any blood relatives (spouse/children/brother/sister) in the USA?','yn',{r:1}],
  [38,'Their full name & relationship','t',{r:1,if:v=>v.f37==='Yes'}],
  [39,'Their U.S. contact address','ta',{r:1,if:v=>v.f37==='Yes'}],
  [40,'Their U.S. contact number','tel',{if:v=>v.f37==='Yes'}],
  [41,'Their U.S. visa status','s',{r:1,o:['U.S. citizen','Green card (LPR)','Non-immigrant visa (H1B, F1, etc.)','Other / don’t know'],if:v=>v.f37==='Yes'}],
  [42,'Their email ID','email',{if:v=>v.f37==='Yes'}],
  [43,'Do you have any other (non-blood) relatives in the USA?','yn',{r:1,det:'Name and relationship'}]]},
 {t:'Family information', f:[
  [44,"Father's full name",'t',{r:1,hint:'as per passport'}],
  [46,"Father's date of birth",'d',{r:1}],
  [45,"Mother's full name",'t',{r:1,hint:'as per passport'}],
  [47,"Mother's date of birth",'d',{r:1}],
  [48,"Do your parents reside in India or USA?",'s',{r:1,o:['India','USA','Other']}],
  [49,"Spouse's full name",'t',{r:1,hint:'as per passport',if:MARRIED}],
  [50,"Spouse's date of birth",'d',{r:1,if:MARRIED}],
  [51,"Spouse's place of birth",'t',{r:1,if:MARRIED}],
  [52,'Date of marriage','d',{r:1,if:MARRIED}],
  [53,"Spouse's date and place of death",'t',{r:1,if:v=>v.f6==='Widowed'}]]},
 {t:'Education', hint:'Choose your highest education first. We will show only the levels you studied.', f:[
  ['edu','What is your highest education?','s',{r:1,o:EDU}],
  ['g','Post graduation',null,{if:v=>lvl(v)>=4}],
  [54,'College / university name','t',{r:1,if:v=>lvl(v)>=4}],[55,'Address of college / university','ta',{r:1,if:v=>lvl(v)>=4}],[56,'Full course name','t',{r:1,if:v=>lvl(v)>=4}],[57,'Year of attending','t',{r:1,hint:'start - end, e.g. 2015 - 2017',if:v=>lvl(v)>=4}],
  ['g',"Bachelor's degree",null,{if:v=>lvl(v)>=3}],
  [58,'College / university name','t',{r:1,if:v=>lvl(v)>=3}],[59,'Address of college / university','ta',{r:1,if:v=>lvl(v)>=3}],[60,'Full course name','t',{r:1,if:v=>lvl(v)>=3}],[61,'Year of attending','t',{r:1,hint:'start - end',if:v=>lvl(v)>=3}],
  ['g','Intermediate / 12th',null,{if:v=>lvl(v)>=2}],
  [62,'College name','t',{r:1,if:v=>lvl(v)>=2}],[63,'Address of college','ta',{r:1,if:v=>lvl(v)>=2}],[64,'Full course name','t',{r:1,hint:'e.g. MPC, BiPC, CEC',if:v=>lvl(v)>=2}],[65,'Year of attending','t',{r:1,hint:'start - end',if:v=>lvl(v)>=2}],
  ['g','10th / secondary school',null,{if:v=>lvl(v)>=1}],
  [66,'School name','t',{r:1,if:v=>lvl(v)>=1}],[67,'School address','ta',{r:1,if:v=>lvl(v)>=1}],[68,'Year of attending','t',{r:1,hint:'start - end',if:v=>lvl(v)>=1}]]},
 {t:'Present work', f:[
  ['occ','What is your present occupation?','r',{r:1,o:OCC}]]},
 {t:'Present employment', if:v=>has(v,OCC[0]), f:[
  [69,"Present employer's name",'t',{r:1}],[70,"Employer's address",'ta',{r:1}],[71,"Employer's contact number",'tel',{r:1}],
  [72,'Employment start date','d',{r:1}],[73,'Designation','t',{r:1}],[74,'Job responsibilities','ta',{r:1}],[75,'Monthly income (INR)','t',{r:1}]]},
 {t:'Self-employment / business', if:v=>has(v,OCC[1]), f:[
  [83,'Name of business','t',{r:1}],[84,'Business start date','d',{r:1,hint:'as per registration document'}],[85,'Type of business','t',{r:1}],
  [86,'Position in business','s',{r:1,o:['Proprietor','Partner','Director','Other']}],[87,'Business responsibilities','ta',{r:1}],[88,'Monthly income (INR)','t',{r:1}],[89,'Address of business','ta',{r:1}]]},
 {t:'Agricultural business', if:v=>has(v,OCC[2]), f:[
  [90,'Land ownership status','s',{r:1,o:['Own','Rent','Lease']}],[91,'Total land area (acres)','t',{r:1}],[92,'Agricultural land address','ta',{r:1}],
  [93,'Types of crops cultivated','t',{r:1}],[94,'Farming responsibilities','ta',{}],[95,'Monthly income (INR)','t',{r:1}]]},
 {t:'Present studies', if:v=>has(v,OCC[3]), f:[
  ['st1','School / college / university name','t',{r:1}],
  ['st2','Address of school / college','ta',{r:1}],
  ['st3','Phone number of school / college','tel',{}],
  ['st4','Course / class name','t',{r:1,hint:'e.g. B.Tech CSE 3rd year, Class 10'}],
  ['st5','Course start date','d',{r:1}],
  ['st6','Expected completion date','d',{r:1}],
  ['st7','Who pays your education / living expenses?','t',{r:1,hint:'e.g. Father - Ravi Kumar'}]]},
 {t:'Retirement details', if:v=>has(v,OCC[4]), f:[
  ['rtt','What did you retire from?','r',{r:1,o:PWT}],
  ['g','Last employment details',null,{if:RT(0)}],
  ['rt1','Last employer / organization name','t',{r:1,if:RT(0)}],
  ['rt2','Last employer address','ta',{r:1,if:RT(0)}],
  ['rt3','Last designation','t',{r:1,if:RT(0)}],
  ['rt7','Employment start date','d',{r:1,if:RT(0)}],
  ['rt8','Job responsibilities','ta',{r:1,if:RT(0)}],
  ['g','Last business details',null,{if:RT(1)}],
  ['rb1','Name of business','t',{r:1,if:RT(1)}],['rb2','Type of business','t',{r:1,if:RT(1)}],
  ['rb3','Position in business','s',{r:1,o:['Proprietor','Partner','Director','Other'],if:RT(1)}],
  ['rb4','Address of business','ta',{r:1,if:RT(1)}],
  ['rb5','Business start date','d',{r:1,if:RT(1)}],
  ['rb6','Business responsibilities','ta',{r:1,if:RT(1)}],
  ['g','Last farming details',null,{if:RT(2)}],
  ['ra1','Land ownership status','s',{r:1,o:['Own','Rent','Lease','Sold / given to family'],if:RT(2)}],['ra2','Total land area (acres)','t',{r:1,if:RT(2)}],
  ['ra3','Agricultural land address','ta',{r:1,if:RT(2)}],['ra4','Types of crops cultivated','t',{if:RT(2)}],
  ['ra5','Farming start date','d',{r:1,hint:'approximate date is fine',if:RT(2)}],
  ['ra6','Farming responsibilities','ta',{r:1,if:RT(2)}],
  ['g','Retirement & income',null,{if:v=>!!v.frtt}],
  ['rt4','Date of retirement','d',{r:1,if:v=>!!v.frtt}],
  ['rt5','Monthly pension or income after retirement (INR)','t',{r:1,hint:'write 0 if none',if:v=>!!v.frtt}],
  ['rt6','Other income sources','ta',{hint:'rent, interest, family support, etc.',if:v=>!!v.frtt}]]},
 {t:'Present situation', if:v=>has(v,OCC[6]), f:[
  ['nw1','Please explain your present situation','ta',{r:1,hint:'e.g. between jobs since 2025, preparing for exams'}],
  ['nw2','Who supports you financially?','t',{r:1}]]},
 {t:'Previous work', if:v=>!!occOf(v)&&!has(v,OCC[4]), f:[
  ['prev','Have you worked previously?','yn',{r:1}],
  ['pwt','What was your previous work?','r',{r:1,o:PWT,if:v=>v.fprev==='Yes'}],
  ['g','Previous employment details',null,{if:PW(0)}],
  [76,"Employer's name",'t',{r:1,if:PW(0)}],[77,"Employer's address",'ta',{r:1,if:PW(0)}],[78,"Employer's contact number",'tel',{if:PW(0)}],
  [79,'Designation','t',{r:1,if:PW(0)}],[80,'Supervisor name','t',{if:PW(0)}],[81,'Employment start & end date','t',{r:1,hint:'e.g. 06/2015 - 03/2019',if:PW(0)}],[82,'Job responsibilities','ta',{r:1,if:PW(0)}],
  ['g','Previous self-employment / business details',null,{if:PW(1)}],
  ['pb1','Name of business','t',{r:1,if:PW(1)}],['pb2','Type of business','t',{r:1,if:PW(1)}],
  ['pb3','Position in business','s',{r:1,o:['Proprietor','Partner','Director','Other'],if:PW(1)}],
  ['pb4','Address of business','ta',{r:1,if:PW(1)}],['pb5','Business start & end date','t',{r:1,hint:'e.g. 06/2015 - 03/2019',if:PW(1)}],
  ['pb6','Business responsibilities','ta',{r:1,if:PW(1)}],
  ['g','Previous agriculture details',null,{if:PW(2)}],
  ['pa1','Land ownership status','s',{r:1,o:['Own','Rent','Lease'],if:PW(2)}],['pa2','Total land area (acres)','t',{r:1,if:PW(2)}],
  ['pa3','Agricultural land address','ta',{r:1,if:PW(2)}],['pa4','Types of crops cultivated','t',{r:1,if:PW(2)}],
  ['pa5','Farming start & end year','t',{r:1,hint:'e.g. 2010 - 2020',if:PW(2)}],
  ['pa6','Farming responsibilities','ta',{r:1,if:PW(2)}]]},
 {t:'Additional information', f:[
  [96,'Languages known','t',{r:1,hint:'e.g. English, Telugu, Hindi'}],
  [97,'Countries visited in the last 5 years','ta',{hint:'write "None" if none'}]]},
 {t:'Previous U.S. visits', f:[
  [98,'Have you visited the USA before?','yn',{r:1}],
  [99,'If yes, how many times?','t',{r:1,if:v=>v.f98==='Yes'}],
  [100,'Details of previous visits','ta',{if:v=>v.f98==='Yes',hint:'purpose, visa type'}],
  [101,'Date of arrival in the USA (last visit)','d',{r:1,if:v=>v.f98==='Yes'}],
  [102,'Date of departure from the USA (last visit)','d',{r:1,if:v=>v.f98==='Yes'}],
  [103,'City of arrival & departure','t',{if:v=>v.f98==='Yes'}]]},
 {t:'Visa & legal history', f:[
  [104,'Have you ever had a U.S. visa refused?','yn',{r:1,det:'Reason and year'}],
  [105,'Which U.S. visa was refused?','t',{r:1,if:v=>v.f104==='Yes'}],
  [106,'Visa refused for any other country?','yn',{r:1,det:'Mention countries and year'}],
  [107,'Have you ever been arrested, convicted, or are you undergoing any court case?','yn',{r:1,det:'Provide details'}]]},
 {t:'Review', review:1, f:[]}
];

/* ===== State ===== */
const occOf=v=>Array.isArray(v.focc)?({'Presently employed':OCC[0],'Agriculture':OCC[2]}[v.focc[0]]||v.focc[0]):v.focc;
const has=(v,o)=>occOf(v)===o;
let V={}, step=0, reviewed=false;
try{const s=JSON.parse(localStorage.getItem(KEY)||'{}');V=s.V||{};step=s.step||0}catch(e){}
if(Array.isArray(V.focc))V.focc=occOf(V);
S.forEach(s=>s.f.forEach(f=>{if(f[3]?.def&&V['f'+f[0]]==null)V['f'+f[0]]=f[3].def}));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({V,step}))}catch(e){}};
const vis=()=>S.filter(s=>!s.if||s.if(V));
const shown=f=>f[0]!=='g'&&(!f[3]?.if||f[3].if(V));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);

/* ===== Rendering ===== */
function field(f){
  if(f[0]==='g')return (!f[3]?.if||f[3].if(V))?`<div class="grp">${esc(f[1])}</div>`:'';
  if(!shown(f))return '';
  const [n,l,t,o={}]=f, id='f'+n, v=V[id]??'', req=o.r?' <span class="req">*</span>':'';
  const num=typeof n==='number'?n+'. ':'';
  const lab=`${num}${esc(l)}${req}${o.hint?` <small>(${esc(o.hint)})</small>`:''}`;
  let h;
  if(t==='yn'){
    h=`<div class="q">${lab}</div><div class="yn">${['Yes','No'].map(x=>`<label><input type="radio" name="${id}" value="${x}" ${v===x?'checked':''}> ${x}</label>`).join('')}</div>`;
    if(o.det&&v==='Yes')h+=`<textarea id="${id}d" data-k="${id}d" placeholder="${esc(o.det)}">${esc(V[id+'d']||'')}</textarea>`;
  }else if(t==='r'){
    h=`<div class="q">${lab}</div><div class="checks">${o.o.map(x=>`<label><input type="radio" name="${id}" value="${esc(x)}" ${v===x?'checked':''}> ${esc(x)}</label>`).join('')}</div>`;
  }else if(t==='m'){
    h=`<div class="q">${lab}</div><div class="checks">${o.o.map(x=>`<label><input type="checkbox" name="${id}" value="${esc(x)}" ${(V[id]||[]).includes(x)?'checked':''}> ${esc(x)}</label>`).join('')}</div>`;
  }else if(t==='s'){
    h=`<label for="${id}">${lab}</label><select id="${id}" data-k="${id}"><option value="">Select…</option>${o.o.map(x=>`<option ${v===x?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
  }else if(t==='ta'){
    h=`<label for="${id}">${lab}</label><textarea id="${id}" data-k="${id}">${esc(v)}</textarea>`;
  }else{
    const type={d:'date',tel:'tel',email:'email',num:'text'}[t]||'text';
    const extra=t==='num'?` inputmode="numeric" maxlength="${o.len||20}"`:t==='tel'?' inputmode="tel"':'';
    h=`<label for="${id}">${lab}</label><input id="${id}" data-k="${id}" type="${type}" value="${esc(v)}"${extra}${o.up?' style="text-transform:uppercase"':''}>`;
  }
  return `<div class="f" data-f="${id}">${h}<div class="msg" id="${id}m"></div></div>`;
}

function fmt(f){
  const [n,,t]=f, id='f'+n; let v=V[id];
  if(t==='m')return (v||[]).join(', ');
  if(t==='r'&&Array.isArray(v))return v.join(', ');
  if(t==='d'&&v){const [y,m,d]=v.split('-');return `${d}/${m}/${y}`}
  if(t==='yn'&&v==='Yes'&&V[id+'d'])return `Yes - ${V[id+'d']}`;
  return v||'';
}

function review(){
  const secs=vis().filter(s=>!s.review);
  let h=`<h2>Review your answers</h2><p class="hint">Please check every answer carefully. Tap “Edit” to correct a section.</p><div class="rv">`;
  secs.forEach(s=>{
    const i=vis().indexOf(s);
    h+=`<h3>${esc(s.t)}<button data-go="${i}">Edit</button></h3><dl>`;
    s.f.filter(shown).forEach(f=>{const a=fmt(f);h+=`<dt>${typeof f[0]==='number'?f[0]+'. ':''}${esc(f[1])}</dt><dd class="${a?'':'empty'}">${a?esc(a):'—'}</dd>`});
    h+=`</dl>`;
  });
  h+=`</div><div class="msg" id="declm"></div>`;
  return h;
}

function render(){
  const L=vis(); step=Math.min(step,L.length-1); const s=L[step];
  $('steps').innerHTML=L.map((x,i)=>`<button data-go="${i}" class="${i===step?'on':i<step?'done':''}">${i+1}. ${esc(x.t)}</button>`).join('');
  $('steps').children[step]?.scrollIntoView({inline:'center',block:'nearest'});
  $('prog').style.width=(step/(L.length-1)*100)+'%';
  $('pos').textContent=`Step ${step+1} of ${L.length}`;
  $('back').disabled=step===0;
  if(s.review){$('view').innerHTML=review();$('next').textContent='Create PDF';reviewed=true;}
  else{$('view').innerHTML=`<h2>${esc(s.t)}</h2><p class="hint">${esc(s.hint||'Fields marked * are required.')}</p>`+s.f.map(field).join('');$('next').textContent='Next';}
  save();
}

/* ===== Validation ===== */
function check(s){
  let ok=true;
  document.querySelectorAll('.f.bad').forEach(e=>e.classList.remove('bad'));
  s.f.filter(shown).forEach(f=>{
    const [n,,t,o={}]=f, id='f'+n, v=V[id]; let m='';
    const empty=t==='m'?!(v||[]).length:!String(v??'').trim();
    if(o.r&&empty)m='This is required.';
    else if(!empty){
      if(t==='email'&&!/^\S+@\S+\.\S+$/.test(v))m='Please enter a valid email ID.';
      if(t==='num'&&o.len&&v.replace(/\D/g,'').length!==o.len)m=`Must be ${o.len} digits.`;
      if(t==='tel'&&v.replace(/\D/g,'').length<7)m='Please enter a valid phone number.';
      if(t==='yn'&&o.det&&v==='Yes'&&!String(V[id+'d']||'').trim())m='Please give the details.';
    }
    if(n===11&&V.f10&&V.f11&&V.f11<=V.f10)m='Expiry date must be after issue date.';
    if(n===34&&V.f33&&V.f34&&V.f34<V.f33)m='Departure must be after arrival.';
    if(n===3&&v&&v>new Date().toLocaleDateString('en-CA'))m='Date of birth cannot be in the future.';
    if(m){ok=false;const el=document.querySelector(`[data-f="${id}"]`);el?.classList.add('bad');$(id+'m')&&($(id+'m').textContent=m);}
  });
  if(!ok)document.querySelector('.f.bad')?.scrollIntoView({behavior:'smooth',block:'center'});
  return ok;
}


/* ===== PDF ===== */
async function sha(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return ''}}
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`};

function buildDoc(ref,when,hash){
  const {jsPDF}=window.jspdf, doc=new jsPDF({unit:'pt',format:'a4'});
  const rows=[];vis().filter(s=>!s.review).forEach(s=>{rows.push([{content:s.t,colSpan:2,styles:{fillColor:[17,17,17],textColor:255,fontStyle:'bold'}}]);s.f.forEach(f=>{if(f[0]==='g'){if(!f[3]?.if||f[3].if(V))rows.push([{content:f[1],colSpan:2,styles:{fillColor:[232,241,251],textColor:[32,96,160],fontStyle:'bold'}}]);return}if(shown(f))rows.push([`${typeof f[0]==='number'?f[0]+'. ':''}${f[1]}`,fmt(f)||'-'])})});
  doc.setFont('helvetica','bold');doc.setFontSize(18);doc.text('DS-160 Application Form (B1/B2)',40,50);
  doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(90);
  doc.text(`Submitted to: ${AGENCY}    Reference: ${ref}    Created: ${when}`,40,68);
  doc.text(`Applicant: ${V.f1||''} ${V.f2||''}    Passport: ${(V.f9||'').toUpperCase()}`,40,82);
  doc.autoTable({startY:96,body:rows,theme:'grid',styles:{fontSize:9,cellPadding:4,overflow:'linebreak',textColor:20},columnStyles:{0:{cellWidth:210,textColor:80},1:{cellWidth:'auto'}},margin:{left:40,right:40,bottom:50}});
  const pages=doc.getNumberOfPages();
  for(let i=1;i<=pages;i++){doc.setPage(i);doc.setFontSize(7.5);doc.setTextColor(120);
    doc.text(`Ref ${ref} | Page ${i} of ${pages}${hash?` | Fingerprint ${hash.slice(0,32)}`:''}`,40,820);}
  const name=`DS160_${(V.f1||'').trim()}_${(V.f2||'').trim()}_${ref}.pdf`.replace(/[^\w.-]+/g,'_');
  return {blob:doc.output('blob'),name};
}

async function saveOnline(ref,when,hash){
  if(window.DS160_PREVIEW)return false; // design preview pages never save
  try{
    const d={...V};delete d.lastRef;
    const r=await fetch(SB_URL+'/rest/v1/ds160_submissions',{method:'POST',
      headers:{apikey:SB_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify({ref,applicant_name:`${V.f1||''} ${V.f2||''}`.trim().slice(0,200),passport_no:String(V.f9||'').toUpperCase().slice(0,30),mobile:String(V.f18||'').slice(0,30),data:{...d,_when:when,_hash:hash}})});
    return r.ok;
  }catch(e){return false}
}

async function makePdf(){
  if(!window.jspdf){alertBox('The PDF tool could not load. Please check your internet connection and try again.');return}
  const ref=`${AGENCY}-${Date.now().toString(36).toUpperCase()}`, when=stamp();
  const hash=await sha(JSON.stringify({ref,when,V:{...V}}));
  const {blob,name}=buildDoc(ref,when,hash);
  const saved=await saveOnline(ref,when,hash);
  V.lastRef=ref;save();
  doneScreen(blob,name,ref,saved);
}

function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}

function doneScreen(blob,name,ref,saved){
  const file=new File([blob],name,{type:'application/pdf'});
  const canShare=navigator.canShare&&navigator.canShare({files:[file]});
  $('view').innerHTML=`<div class="done-box"><h2>Your form is ready</h2>
   <p>Reference <b>${esc(ref)}</b>.</p>
   <p class="warn">Your form is not complete until you send the PDF to ${esc(AGENCY)}. Download it below and send it to us on WhatsApp or email.</p>
   ${canShare?`<button class="btn" id="share">Share PDF (WhatsApp / email)</button>`:''}
   <button class="btn ${canShare?'ghost':''}" id="dl">Download PDF</button>
   ${WHATSAPP?`<p style="margin-top:22px">Send the PDF to our WhatsApp:<br><b style="font-size:20px">+${esc(WHATSAPP.replace(/^(\d{2})(\d{5})(\d+)$/,'$1 $2 $3'))}</b></p>
   <a class="btn ghost" style="display:inline-flex;align-items:center;text-decoration:none" href="https://wa.me/${esc(WHATSAPP)}?text=${encodeURIComponent('Hi, I have filled the B1/B2 form. Reference '+ref+'. Sending the PDF now.')}" target="_blank" rel="noopener">Open WhatsApp chat</a>
   <p class="note">Download the PDF first, then attach it in the WhatsApp chat.</p>`:''}
   ${EMAIL?`<p style="margin-top:22px">Or email the PDF to:<br><b style="font-size:18px;overflow-wrap:anywhere">${esc(EMAIL)}</b></p>
   <a class="btn ghost" style="display:inline-flex;align-items:center;text-decoration:none" href="mailto:${esc(EMAIL)}?subject=${encodeURIComponent('B1/B2 form - '+ref)}&body=${encodeURIComponent('Hi, I have filled the B1/B2 form. Reference '+ref+'. The PDF is attached.')}">Open email</a>
   <p class="note">Attach the downloaded PDF to the email.</p>`:''}
   <p class="note">Need to change something? Tap Back, correct it, and create a new PDF. Send us only the latest one.</p></div>`;
  $('next').textContent='Start new form';
  $('dl').onclick=()=>download(blob,name);
  if(canShare)$('share').onclick=()=>navigator.share({files:[file],title:'DS-160 form',text:`My DS-160 form, ref ${ref}`}).catch(()=>{});
  mode='done';
}

function alertBox(t){$('declm').textContent=t}

/* ===== Events ===== */
let mode='form';
window.DS160={AGENCY,pdfFor(data,ref,when,hash){const old=V;V=data;try{return buildDoc(ref,when,hash)}finally{V=old}}};
if($('view')&&$('next')){
document.addEventListener('input',e=>{
  const el=e.target;const k=el.dataset.k||el.name;if(!k)return;
  if(el.type==='checkbox'&&el.name){V[k]=[...document.querySelectorAll(`input[name="${k}"]:checked`)].map(x=>x.value)}
  else V[k]=el.dataset.up||el.style.textTransform?el.value.toUpperCase():el.value;
  el.closest('.f')?.classList.remove('bad');
  save();
  if(el.type==='radio'||el.tagName==='SELECT'||el.type==='checkbox'&&el.name){const y=scrollY;render();scrollTo(0,y)}
});
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&mode==='form'){step=+g.dataset.go;render();scrollTo(0,0)}});
$('back').onclick=()=>{if(mode==='done'){mode='form';render();return}if(step>0){step--;render();scrollTo(0,0)}};
$('next').onclick=async()=>{
  if(mode==='done'){if(confirmReset()){localStorage.removeItem(KEY);V={};step=0;mode='form';S.forEach(s=>s.f.forEach(f=>{if(f[3]?.def)V['f'+f[0]]=f[3].def}));render();scrollTo(0,0)}return}
  const L=vis(),s=L[step];
  if(s.review){
    const bad=L.filter(x=>!x.review).findIndex(x=>!silentOk(x));
    if(bad>=0){step=bad;render();check(L[bad]);return}
    $('next').disabled=true;$('next').textContent='Creating…';
    try{await makePdf()}finally{$('next').disabled=false}
    return;
  }
  if(!check(s))return;
  step++;render();scrollTo(0,0);
};
let resetAsk=0;
function confirmReset(){if(Date.now()-resetAsk<4000)return true;resetAsk=Date.now();$('next').textContent='Tap again to clear';return false}
function silentOk(s){return s.f.filter(shown).every(f=>{const [n,,t,o={}]=f,v=V['f'+n];const empty=t==='m'?!(v||[]).length:!String(v??'').trim();return !(o.r&&empty)&&!(t==='yn'&&o.det&&v==='Yes'&&!String(V['f'+n+'d']||'').trim())})}

render();
}
}
