{
const $=i=>document.getElementById(i),root=document.documentElement;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let L='en';try{L=localStorage.getItem('al1918-lang')||''}catch{}
if(L!=='en'&&L!=='sq')L=(navigator.language||'').startsWith('sq')?'sq':'en';
const t=(en,sq)=>L==='sq'?sq:en,num=n=>String(n).replace(/\B(?=(\d{3})+$)/g,L==='sq'?'.':',');

/* ---------- vocabulary: [English male, female, Albanian male, female] ---------- */
const REL={101:['Head','Head','Kryefamiljar','Kryefamiljare'],201:['Husband','Wife','Burrë','Grua'],202:['Additional spouse','Additional wife','Bashkëshort tjetër','Grua tjetër'],203:['Partner','Concubine','Bashkëjetues','Bashkëjetuese'],301:['Son','Daughter','Djalë','Vajzë'],303:['Stepson','Stepdaughter','Thjeshtër','Thjeshtër'],401:['Son-in-law','Daughter-in-law','Dhëndër','Nuse'],501:['Father','Mother','Baba','Nënë'],502:['Stepfather','Stepmother','Njerk','Njerkë'],601:['Father-in-law','Mother-in-law','Vjehërr','Vjehrrë'],701:['Brother','Sister','Vëlla','Motër'],704:['Half-brother','Half-sister','Gjysmëvëlla','Gjysmëmotër'],801:['Brother-in-law','Sister-in-law','Kunat','Kunatë'],901:['Grandson','Granddaughter','Nip','Mbesë'],904:['Grandson-in-law','Granddaughter-in-law','Burri i mbesës','Nusja e nipit'],1011:['Grandfather','Grandmother','Gjysh','Gjyshe'],1021:['Uncle','Aunt','Xhaxha ose dajë','Hallë ose teze'],1022:['Uncle by marriage','Aunt by marriage','Burri i hallës ose tezes','Gruaja e xhaxhait ose dajës'],1031:['Nephew','Niece','Nip','Mbesë'],1032:['Nephew by marriage','Niece by marriage','Burri i mbesës','Nusja e nipit'],1034:['Grand-nephew','Grand-niece','Stërnip','Stërmbesë'],1043:['First cousin','First cousin','Kushëri i parë','Kushërirë e parë'],1044:['Second cousin','Second cousin','Kushëri i dytë','Kushërirë e dytë'],1211:['Servant','Servant','Shërbëtor','Shërbëtore'],1217:['Employee','Employee','I punësuar','E punësuar']};
const MAR={1:['Married','Married','I martuar','E martuar'],2:['Married, spouse absent','Married, spouse absent','I martuar, gruaja mungon','E martuar, burri mungon'],3:['Separated','Separated','I ndarë','E ndarë'],4:['Divorced','Divorced','I divorcuar','E divorcuar'],5:['Widower','Widow','I ve','E ve'],6:['Single','Single','Beqar','Beqare'],7:['Unmarried union','Unmarried union','Bashkëjetesë','Bashkëjetesë']};
const RLG={m:['Muslim','Mysliman'],c:['Catholic','Katolik'],o:['Orthodox','Ortodoks'],j:['Jewish','Hebre'],g:['Greek Catholic','Greko-katolik'],l:['Lutheran','Luteran']};
const LIT={1:['Cannot read or write','Nuk di shkrim e këndim'],2:['Can write, cannot read','Di të shkruajë, jo të lexojë'],3:['Can read, cannot write','Di të lexojë, jo të shkruajë'],4:['Can read and write','Di shkrim e këndim']};
const JOB={'General farmers and farmers nfs':['Farmers','Bujq'],'Farm workers, specialisation unknown':['Farm workers','Punëtorë bujqësie'],'Helpers of relative or helping at home':['Housework and helping at home','Punë shtëpie'],'Dealer, merchant etc. (Wholesale and retail trade)':['Merchants and dealers','Tregtarë'],"Farmer's sons and other male relatives":["Farmers’ sons and male relatives",'Djem dhe të afërm të bujqve'],'Labourers nfs':['Labourers','Punëtorë'],'Servants nfs':['Servants','Shërbëtorë'],'Sweet and pastry makers':['Sweet and pastry makers','Ëmbëltorë'],'Boza and drink makers':['Boza and drink makers','Bozaxhinj'],'Day labourers (e.g journalier)':['Day labourers','Argatë me ditë'],'Livestock workers, general or nfs':['Herders and livestock workers','Barinj dhe blegtorë'],'Boot and shoe makers and repairers':['Shoemakers','Këpucarë'],'Policemen and detectives, public service':['Police and gendarmes','Policë dhe xhandarë'],'Ministers of religion':['Clergy','Klerikë'],'Other members of the armed forces':['Soldiers','Ushtarë'],'Butchers':['Butchers','Kasapë'],'Tobacco preparers and tobacco factory workers':['Tobacco workers','Duhanxhinj'],'Other freight handlers':['Porters','Hamenj'],'Salespeople, wholesale or retail trade':['Salespeople','Shitës'],'Tailors and tailoresses':['Tailors','Rrobaqepës'],'Blacksmiths':['Blacksmiths','Kovaçë'],'Cooks':['Cooks','Kuzhinierë'],'Village heads and officials':['Village heads and officials','Kryepleq dhe zyrtarë'],'Baker and confectioner':['Bakers','Furrxhinj'],'Pub, saloon, tavern and coffee house keepers':['Coffee house and tavern keepers','Kafexhinj dhe hanxhinj'],'Seamen':['Sailors','Detarë'],'Fishermen':['Fishermen','Peshkatarë'],'Bricklayers':['Bricklayers','Muratorë'],'Teachers (unspecified)':['Teachers','Mësues']};
const pair=a=>a?a[L==='sq'?1:0]:'',gen=(a,s)=>a?a[(L==='sq'?2:0)+(s==='2'?1:0)]:'';
const job=g=>g?(JOB[g]?pair(JOB[g]):g.replace(/,? (nfs|nec)$/i,'')):'';

/* ---------- names ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
// A rough key so that Albanian, German and Turkish spellings of one name meet.
const key=s=>norm(s).replace(/[^a-z]/g,'').replace(/dsch|dzh|xh|gj|dj|dz|zh/g,'x').replace(/tsch|tch|ch|c/g,'q').replace(/sch|sh/g,'s').replace(/dh/g,'d').replace(/th/g,'t').replace(/w/g,'v').replace(/[yj]/g,'i').replace(/(.)\1+/g,'$1').replace(/[aeiou]+$/,'').replace(/d$/,'t').replace(/([^aeiou])e([^aeiou])$/,'$1$2');
const ALIAS={Shkodra:'shkoder skutari scutari','Durrësi (Durazzo)':'durres','Lezhja (Alessio)':'lezhe',Kruja:'kruje croia',Tirana:'tirane',Peshkopija:'peshkopi',Kavaja:'kavaje',Elbasani:'elbasan',Peqini:'peqin',Tropoja:'tropoje',Zhuri:'zhur'};

/* ---------- small things shown before the records arrive ---------- */
let P=[],D=null,N=0,H=0,own,F,S,cur='',hits=[],shown=0,simAt=-1,sCount,sOrder;
const pn=i=>P[i][0],pfull=i=>P[i][0]===P[i][1]?P[i][0]:P[i][0]+', '+P[i][1];
const bars=(rows,max)=>{const m=max||Math.max(...rows.map(r=>r[1]),1);return rows.map(([k,v,h])=>`<li><span>${h?`<a href="#${h}">${esc(k)}</a>`:esc(k)}</span><i style="width:${v/m*100}%"></i><b>${num(v)}</b></li>`).join('')};
const MALE=[['Ali',1465],['Hasan',1148],['Mustafa',947],['Ibrahim',883],['Osman',832],['Bajram',738],['Mehmet',715],['Shaban',710]],FEM=[['Fatime',2466],['Hamide',884],['Hava',829],['Xhemile',798],['Emine',733],['Hatixhe',692],['Aishe',608],['Qamile',605]];
const GORA=[[167,309],['Borja',277],[195,149],[194,144],['Rapça',141],['Zlipotoku',131],['Vranici',126]];
const AGES=[3439,588,1512,1144,988,4027,1254,1035,1949,527,6864,471,1581,918,803,5500,1195,890,1915,437,7218,432,1150,626,457,4105,636,497,1034,269,5545,263,633,339,362,2424,390,227,484,129,4295,148,331,219,137,1502,128,127,211,52,2396,70,128,58,33,608,41,31,72,23];
$('agec').innerHTML=AGES.map((v,i)=>`<i class="${i%5?'':'r'}" style="height:${v/7218*100}%"></i>`).join('');
$('d1').innerHTML='<i class="y"></i>'+'<i></i>'.repeat(5);$('d2').innerHTML='<i class="y"></i>'+'<i></i>'.repeat(29);

/* ---------- map (drawn in map.js) ---------- */
let mapReady=false;
const short=i=>pn(i).replace(/ \(.*/,'').replace(' i gorës','');
function map(){if(!mapReady)return;const s=albaniaMap.svg({P,t,num,esc,name:short})+`<p class="sm">${t(`Circle size: people in the file. ${albaniaMap.count} of 291 places are placed. Borders are today’s, rivers are drawn without the later dams.`,`Madhësia e rrethit: njerëz në të dhëna. Janë vendosur ${albaniaMap.count} nga 291 vende. Kufijtë janë të sotmit, lumenjtë pa digat e mëvonshme.`)}${albaniaMap.real?` ${t('Borders:','Kufijtë:')} <a href="https://www.amcharts.com/">amCharts</a>.`:''}</p>`;document.querySelectorAll('.mapbox').forEach(e=>e.innerHTML=s)}
albaniaMap.load().finally(()=>{mapReady=true;if(P.length)map()});

/* ---------- people ---------- */
const nm=(d,i)=>d[i]&&d[i]!=='??'?d[i]:'';
const full=i=>(nm(D.f,D.pf[i])||t('(name unreadable)','(emër i palexueshëm)'))+(nm(D.l,D.pl[i])?' '+nm(D.l,D.pl[i]):'');
const age=i=>D.age[i]<0?t('not recorded','pa shënuar'):D.age[i]===0?t('under 1','nën 1'):D.age[i];
const rel=i=>{const c=D.rel[i];return gen(REL[c],D.sex[i])||(c>=9996?t('Relation unclear','Lidhje e paqartë'):c>=1100?t('Not a relative','Jo i afërm'):t('Other relative','I afërm tjetër'))};
const hEnd=h=>h+1<H?D.hs[h+1]:N;
const work=i=>{const w=D.o[D.po[i]],g=job(D.g[D.pg[i]]);return w&&w!=='??'?w:g};

function score(dict,tok,k,sim,extra){const a=new Uint8Array(dict.n.length);for(let i=0;i<a.length;i++){const words=dict.n[i];let s=0;if(words===tok)s=4;else if(words.startsWith(tok)||words.includes(' '+tok))s=3;else if(sim&&k.length>1&&dict.k[i]===k)s=1;a[i]=s}return a}
function search(){if(!D)return;const toks=norm($('q').value).split(/[\s,]+/).filter(Boolean).slice(0,6),sim=$('sim').checked;
 const sx=$('fs').value,rg=$('fr').value,g=$('fg').value,pl=$('fp').value,lo=parseInt($('a1').value),hi=parseInt($('a2').value);
 const T=toks.map(x=>{const k=key(x);return [score(F,x,k,sim),score(S,x,k,sim),score(PL,x,k,sim)]});
 const sc=new Map;hits=[];
 for(let i=0;i<N;i++){if(sx&&D.sex[i]!==sx||rg&&D.rlg[i]!==rg||g&&D.pg[i]!=g||pl&&own[i]!=pl)continue;const a=D.age[i];if(lo>=0&&a<lo||hi>=0&&(a<0||a>hi))continue;
  let s=0,ok=1,min=9;for(const [x,y,z] of T){const m=Math.max(x[D.pf[i]],y[D.pl[i]],z[own[i]]);if(!m){ok=0;break}s+=m;if(m<min)min=m}
  if(ok){hits.push(i);sc.set(i,min===1?-100+s:s)}}
 const so=$('so').value,old=(a,b)=>D.age[b]-D.age[a],yng=(a,b)=>(D.age[a]<0?999:D.age[a])-(D.age[b]<0?999:D.age[b]);
 const tier=i=>sc.get(i)<0?1:0;
 hits.sort((a,b)=>tier(a)-tier(b)||(so==='old'?old(a,b):so==='yng'?yng(a,b):sc.get(b)-sc.get(a))||a-b);
 simAt=hits.findIndex(tier);shown=0;$('rows').textContent='';const e=simAt<0?hits.length:simAt,m=hits.length-e;
 $('count').textContent=hits.length?t(`${num(e)} ${e===1?'person':'people'}`,`${num(e)} ${e===1?'person':'njerëz'}`)+(m?t(` and ${num(m)} with similar spellings`,` dhe ${num(m)} me shkrime të ngjashme`):''):t('Nobody found. Try fewer words, or only a surname. The village may not be in the file.','Nuk u gjet askush. Provo me më pak fjalë, ose vetëm mbiemrin. Fshati mund të mos jetë në të dhëna.');
 $('cpr').hidden=!hits.length;$('cpr').textContent=t(hits.length>1000?'Copy first 1,000 rows':'Copy rows',hits.length>1000?'Kopjo 1.000 rreshtat e parë':'Kopjo rreshtat');add()}
function add(){let s='';for(const i of hits.slice(shown,shown+50)){if(shown===simAt&&i===hits[simAt]&&simAt>=0||hits[simAt]===i)s+=`<tr class="div"><td colspan="5">${t('Similar spellings','Shkrime të ngjashme')}</td></tr>`;
 s+=`<tr data-i="${i}"><td><a href="#person-${i}">${esc(full(i))}</a></td><td>${age(i)}</td><td>${rel(i)}</td><td>${esc(work(i))}</td><td>${esc(pfull(own[i]))}</td></tr>`}
 $('rows').insertAdjacentHTML('beforeend',s);shown+=50;$('more').hidden=shown>=hits.length}

/* ---------- group figures ---------- */
function stats(ids,o){const cs=new Map,cf=[new Map,new Map],cr=new Map,cg=new Map,cp=new Map,M=Array(16).fill(0),W=Array(16).fill(0),hh=new Set,inc=(m,k)=>m.set(k,(m.get(k)||0)+1);let na=0,ab=0,l10=0,lit=0;
 for(const i of ids){hh.add(own.h[i]);inc(cs,D.pl[i]);const s=D.sex[i];if(s<'3')inc(cf[s-1],D.pf[i]);inc(cr,D.rlg[i]);if(D.pg[i])inc(cg,D.pg[i]);inc(cp,own[i]);const a=D.age[i];if(a<0)na++;else{const b=Math.min(15,a/5|0);if(s==='1')M[b]++;if(s==='2')W[b]++;if(a>=10){l10++;if(D.lit[i]==='4')lit++}}if(D.abs[i]==='2')ab++}
 const top=(m,n,f)=>[...m].sort((a,b)=>b[1]-a[1]).map(([k,v])=>[f(k),v,k]).filter(r=>r[0]).slice(0,n);
 const list=(h,rows,link)=>rows.length?`<div><h2>${h}</h2><ul class="bars">${bars(rows.map(([a,b,k])=>[a,b,link&&link+k]))}</ul></div>`:'';
 const mx=Math.max(...M,...W,1),n=ids.length;
 return `<div class="figs"><span><b>${num(n)}</b>${t(n===1?'person':'people',n===1?'person':'njerëz')}</span><span><b>${num(hh.size)}</b>${t(hh.size===1?'household':'households','familje')}</span>${o==='p'?`<span><b>${(n/hh.size).toFixed(1).replace('.',L==='sq'?',':'.')}</b>${t('people per household','veta për familje')}</span>`:''}${l10>=50?`<span><b>${Math.round(lit/l10*100)}%</b>${t('of those 10 and over could read and write','e atyre 10 vjeç e lart dinin shkrim e këndim')}</span>`:''}<span><b>${num(ab)}</b>${t('absent at the count','mungonin në regjistrim')}</span></div>
 <div class="duo"><div><h2>${t('Ages','Moshat')}</h2><div class="pyr"><div class="hd"><b>${t('Men','Burra')}</b><span></span><b>${t('Women','Gra')}</b></div>${M.map((v,g)=>`<div title="${v} / ${W[g]}"><i class="l" style="width:${v/mx*100}%"></i><span>${g===15?'75+':g*5+'–'+(g*5+4)}</span><i class="r" style="width:${W[g]/mx*100}%"></i></div>`).reverse().join('')}</div><p class="sm mut">${t('Longest bar','Shtylla më e gjatë')}: ${num(mx)}.${na?' '+t(`${num(na)} without a recorded age.`,`${num(na)} pa moshë të shënuar.`):''}</p></div>
 ${o==='p'?list(t('Surnames','Mbiemrat'),top(cs,12,k=>nm(D.l,k)),'surname-'):list(t('Where they lived','Ku jetonin'),top(cp,12,pn),'place-')}</div>
 <div class="duo gap">${list(t('Men’s names','Emra burrash'),top(cf[0],8,k=>nm(D.f,k)))}${list(t('Women’s names','Emra grash'),top(cf[1],8,k=>nm(D.f,k)))}</div>
 <div class="duo gap">${list(t('Work','Puna'),top(cg,8,k=>job(D.g[k])))}${list(t('Religion','Feja'),top(cr,6,k=>RLG[k]?pair(RLG[k]):t('Not recorded','Pa shënuar')))}</div>`}

/* ---------- detail pages ---------- */
let origin='people';
const back=(h,a)=>`<a class="back" href="#${h}">${a}</a>`;
function person(i){const h=own.h[i],a=D.hs[h],b=hEnd(h),p=own[i],ids=[];for(let k=a;k<b;k++)ids.push(k);
 const s=D.pl[i],near=x=>x>=0&&x<H&&D.hp[x]===p;
 $('v-detail').innerHTML=back('people',t('Back to the search','Kthehu te kërkimi'))+`<h1>${esc(full(i))}</h1><p>${D.age[i]>=0?t(`Age ${age(i)}, born around ${1918-D.age[i]}. `,`Mosha ${age(i)}, lindur rreth vitit ${1918-D.age[i]}. `):t('Age not recorded. ','Mosha nuk është shënuar. ')}${t('Counted in','U regjistrua në')} <a href="#place-${p}">${esc(pfull(p))}</a>.${nm(D.l,s)?` <a href="#surname-${s}">${t('Everyone named','Të gjithë me mbiemrin')} ${esc(nm(D.l,s))}</a>`:''}</p>
 <h2 class="gap">${ids.length===1?t('Living alone','Jetonte vetëm'):t(`The household, ${ids.length} people`,`Familja, ${ids.length} veta`)}</h2>
 <table class="fam"><thead><tr><th>${t('Name','Emri')}</th><th>${t('Age','Mosha')}</th><th>${t('Relation to the head','Lidhja me kryefamiljarin')}</th><th>${t('Details','Të dhëna')}</th></tr></thead><tbody>${ids.map(k=>`<tr class="${k===i?'me':''}"><td>${k===i?`<b>${esc(full(k))}</b>`:`<a href="#person-${k}">${esc(full(k))}</a>`}</td><td>${age(k)}</td><td class="rl">${rel(k)}</td><td class="mut">${[gen(MAR[D.mar[k]],D.sex[k]),pair(RLG[D.rlg[k]]),D.age[k]>=10||D.age[k]<0||D.lit[k]==='4'?pair(LIT[D.lit[k]]):'',work(k)&&t('work: ','puna: ')+work(k)+(D.o[D.po[k]]&&D.o[D.po[k]]!=='??'&&D.pg[k]?` (${job(D.g[D.pg[k]])})`:''),D.abs[k]==='2'?t('absent at the count','mungonte në regjistrim'):''].filter(Boolean).map(esc).join(', ')}</td></tr>`).join('')}</tbody></table>
 <div class="row"><button class="btn" data-c="fam">${t('Copy household','Kopjo familjen')}</button><button class="btn" data-c="cite">${t('Copy citation','Kopjo citimin')}</button></div>
 <div class="row">${near(h-1)?`<a href="#person-${D.hs[h-1]}">${t('Previous household in this place','Familja e mëparshme në këtë vend')}</a>`:''}${near(h+1)?`<a href="#person-${D.hs[h+1]}">${t('Next household in this place','Familja tjetër në këtë vend')}</a>`:''}</div>`;
 $('v-detail').querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>copy(e.dataset.c==='fam'?tsv(ids):`${full(i)}, ${t('age','mosha')} ${age(i)}, ${pfull(p)}. ${$('cite').textContent.trim()}`))}
function group(kind,k){const ids=[],pl=kind==='p';for(let i=0;i<N;i++)if((pl?own[i]:D.pl[i])===k)ids.push(i);
 let sim='';if(!pl){const v=[];S.k.forEach((x,j)=>{if(j!==k&&x.length>1&&x===S.k[k]&&nm(D.l,j))v.push(j)});v.sort((a,b)=>sCount[b]-sCount[a]);if(v.length)sim=`<p>${t('Similar spellings','Shkrime të ngjashme')}: ${v.slice(0,12).map(j=>`<a href="#surname-${j}">${esc(D.l[j])}</a> (${sCount[j]})`).join(', ')}</p>`}
 const name=pl?pn(k):D.l[k];
 $('v-detail').innerHTML=back(pl?'places':'surnames',pl?t('All places','Të gjitha vendet'):t('All surnames','Të gjithë mbiemrat'))+`<h1>${esc(name)}</h1>${pl?`<p>${t('District in the file','Rrethi në të dhëna')}: ${esc(P[k][1])}</p>`:sim}<button class="btn" id="see">${t('See the people','Shiko njerëzit')}</button>`+stats(ids,kind);
 $('see').onclick=()=>{reset();if(pl)$('fp').value=k;else $('q').value=name;search();location.hash='people'}}
const tsv=ids=>[t('Name\tAge\tSex\tRelation\tWork as written\tPlace\tDistrict','Emri\tMosha\tGjinia\tLidhja\tPuna siç u shkrua\tVendi\tRrethi'),...ids.map(i=>[full(i),D.age[i]<0?'':D.age[i],D.sex[i]==='1'?t('male','mashkull'):D.sex[i]==='2'?t('female','femër'):'',rel(i),D.o[D.po[i]],...P[own[i]].slice(0,2)].join('\t'))].join('\n');
let tt;function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,2600)}
function copy(s){const bad=()=>toast(t('Your browser blocked copying','Shfletuesi e bllokoi kopjimin'));try{navigator.clipboard.writeText(s).then(()=>toast(t('Copied','U kopjua')),bad)}catch{bad()}}

/* ---------- lists ---------- */
function places(){const q=norm($('pq').value.trim()),k=key(q),r=P.map((p,i)=>i).filter(i=>!q||PL.n[i].includes(q)||norm(P[i][1]).startsWith(q)||k.length>1&&PL.k[i]===k).sort((a,b)=>P[b][2]-P[a][2]);
 $('pc').textContent=r.length?t(`${r.length} ${r.length===1?'place':'places'}, by number of people in the file`,`${r.length} vende, sipas numrit të njerëzve në të dhëna`):t('No such place in the file. It may have been counted but not included in the sample.','Ky vend nuk është në të dhëna. Mund të jetë regjistruar, por jo përfshirë në mostër.');
 $('plist').innerHTML=bars(r.map(i=>[pn(i),P[i][2],'place-'+i]))}
function surnames(){if(!D)return;const q=norm($('sq').value.trim()),k=key(q);let r=sOrder;if(q){const a=r.filter(i=>S.n[i].startsWith(q)||S.n[i].includes(' '+q)),x=new Set(a);r=a.concat(k.length>1?r.filter(i=>!x.has(i)&&S.k[i]===k):[])}
 $('sc').textContent=!r.length?t('No such surname. Try another spelling.','Nuk ka mbiemër të tillë. Provo një shkrim tjetër.'):r.length>100?t(`${num(r.length)} spellings. Showing the first 100.`,`${num(r.length)} shkrime. Shfaqen 100 të parat.`):t(`${r.length} ${r.length===1?'spelling':'spellings'}`,`${r.length} shkrime`);
 $('slist').innerHTML=bars(r.slice(0,100).map(i=>[D.l[i],sCount[i],'surname-'+i]))}

/* ---------- filters, language, routing ---------- */
let PL;
function opts(){const keep=(id,h)=>{const v=$(id).value;$(id).innerHTML=h;$(id).value=v;if($(id).selectedIndex<0)$(id).selectedIndex=0},o=(v,s)=>`<option value="${v}">${esc(s)}</option>`,any=o('',t('Any','Të gjitha'));
 keep('fs',any+o(1,t('Men','Burra'))+o(2,t('Women','Gra')));keep('fr',any+Object.keys(RLG).map(k=>o(k,pair(RLG[k]))).join(''));keep('so',o('best',t('Best match','Përputhja më e mirë'))+o('old',t('Oldest first','Më të moshuarit'))+o('yng',t('Youngest first','Më të rinjtë')));
 keep('fp',any+P.map((p,i)=>i).sort((a,b)=>P[a][0].localeCompare(P[b][0],'sq')).map(i=>o(i,pfull(i))).join(''));
 if(D){const c=new Map;for(const g of D.pg)c.set(g,(c.get(g)||0)+1);keep('fg',any+[...c].filter(x=>x[0]).sort((a,b)=>b[1]-a[1]).map(([g,n])=>o(g,`${job(D.g[g])} (${num(n)})`)).join(''))}else keep('fg',any)}
function reset(){['q','a1','a2','fs','fr','fg','fp'].forEach(i=>$(i).value='');$('so').value='best';$('sim').checked=true}
function setLang(l,save){L=l;root.lang=l;$('len').setAttribute('aria-pressed',l==='en');$('lsq').setAttribute('aria-pressed',l==='sq');if(save)try{localStorage.setItem('al1918-lang',l)}catch{}
 $('hq').placeholder=t('Name, surname, village','Emri, mbiemri, fshati');$('n1').innerHTML=bars(MALE,2466);$('n2').innerHTML=bars(FEM,2466);
 if(P.length){map();opts();places();$('hplaces').innerHTML=bars(P.map((p,i)=>i).sort((a,b)=>P[b][2]-P[a][2]).slice(0,8).map(i=>[pn(i),P[i][2],'place-'+i]));$('gora').innerHTML=bars(GORA.map(([k,v])=>{const i=typeof k==='number'?k:P.findIndex(p=>p[0]===k&&p[1]==='Zhuri');return [pn(i),v,'place-'+i]}))}
 if(D){search();surnames()}route(true)}
let msg='';
function route(stay){let h=location.hash.slice(1),m=h.match(/^(person|place|surname)-(\d+)$/),v=m?'detail':['people','places','surnames','about'].includes(h)?h:'home';
 const need=v==='people'||v==='surnames'||v==='detail',wait=need&&!D||v==='places'&&!P.length;
 if(m&&D&&+m[2]>=(m[1]==='person'?N:m[1]==='place'?P.length:D.l.length)){location.hash='people';return}
 ['home','people','places','surnames','detail','about'].forEach(x=>$('v-'+x).hidden=x!==v||wait);$('load').hidden=!wait;$('lmsg').textContent=msg||t('Loading 140,611 people…','Po ngarkohen 140.611 njerëz…');
 const on=m?{person:'people',place:'places',surname:'surnames'}[m[1]]:v;document.querySelectorAll('.top nav a').forEach(a=>a.hash==='#'+on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(m&&D){if(m[1]==='person')person(+m[2]);else group(m[1]==='place'?'p':'s',+m[2])}
 if(!stay)scrollTo(0,v==='people'?ppos:0)}
let ppos=0,view='';
document.addEventListener('click',e=>{if(!$('v-people').hidden)ppos=scrollY;const n=e.target.closest('.top nav a');if(n)ppos=0},true);
addEventListener('hashchange',()=>route());
$('len').onclick=()=>setLang('en',1);$('lsq').onclick=()=>setLang('sq',1);
const go=s=>{reset();$('q').value=s;ppos=0;search();location.hash='people'};
$('hf').onsubmit=e=>{e.preventDefault();go($('hq').value)};$('try').onclick=e=>{const b=e.target.closest('button');if(b)go(b.textContent)};
let tm;const later=f=>()=>{clearTimeout(tm);tm=setTimeout(f,180)};
['q','a1','a2'].forEach(i=>$(i).oninput=later(search));['fs','fr','fg','fp','so','sim'].forEach(i=>$(i).onchange=search);
$('pq').oninput=later(places);$('sq').oninput=later(surnames);$('more').onclick=add;$('clr').onclick=()=>{reset();search();$('q').focus()};
$('cpr').onclick=()=>copy(tsv(hits.slice(0,1000)));$('cpc').onclick=()=>copy($('cite').textContent.trim());
$('rows').onclick=e=>{const r=e.target.closest('tr[data-i]');if(r&&!e.target.closest('a'))location.hash='person-'+r.dataset.i};

setLang(L);
const FIELDS=['q','a1','a2','fs','fr','fg','fp','so','hq','pq','sq'],hot=window.claude?.hot;let saved=null;
hot?.snapshot?.(()=>({f:FIELDS.map(i=>$(i).value),sim:$('sim').checked}));
hot?.ready?.(d=>{saved=d;if(D)restore()});
function restore(){if(!saved?.f)return;FIELDS.forEach((i,n)=>$(i).value=saved.f[n]??'');$('sim').checked=saved.sim!==false;saved=null;search();places();surnames()}
const get=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()});
const dict=a=>({n:a.map(norm),k:a.map(key)});
get('places.json').then(p=>{P=p;PL=dict(p.map(x=>x[0].replace(/ \(.*/,'')));PL.n=PL.n.map((n,i)=>n+(ALIAS[p[i][0]]?' '+ALIAS[p[i][0]]:''));setLang(L);return get('census.json')}).then(d=>{N=d.pf.length;H=d.hs.length;own=new Uint16Array(N);own.h=new Uint16Array(N);
 for(let h=0;h<H;h++){const e=h+1<H?d.hs[h+1]:N;own.fill(d.hp[h],d.hs[h],e);own.h.fill(h,d.hs[h],e)}
 F=dict(d.f);S=dict(d.l);sCount=new Uint32Array(d.l.length);for(const x of d.pl)sCount[x]++;D=d;
 sOrder=d.l.map((x,i)=>i).filter(i=>nm(d.l,i)&&!/^[?.\-\s]+$/.test(d.l[i])).sort((a,b)=>sCount[b]-sCount[a]);
 opts();search();surnames();restore();route(true)}).catch(e=>{console.error(e);msg=t('The records could not be loaded. Reload the page to try again.','Të dhënat nuk u ngarkuan. Ringarko faqen për të provuar përsëri.');route(true)});
}
