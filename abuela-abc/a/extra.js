// two free tools: name tracing sheets for one child or a whole class, and a picture lotería
P.practice=S=>{const wide=[...S.name].length*.6,fs=13,k=Math.max(1,Math.floor(182/(wide*fs+7)));return pg(S,'p-prac',`${ttl(S,'myName')}${trace(S.name,{fs:23,rows:['guide','light','light']})}${trace(S.name,{fs,rows:['light','light','light'],repeat:k>1?k:0})}${trace(' ',{fs,rows:['empty','empty']})}`,'marilometa.github.io/abuela-abc')};
const card=r=>`<div>${ico(r[2])}<b>${r[0]}</b><span>${r[1]}</span></div>`;
const deal=(bk,n)=>{const seen=new Set(),out=[];while(out.length<n){const a=[...ABC[bk]];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}const c=a.slice(0,16),k=c.map(r=>r[0]).sort().join('');if(!seen.has(k)){seen.add(k);out.push(c)}}return out};
P.boards=(S,two)=>pg(S,'p-lot',two.map(c=>`<div class="lot">${c.map(card).join('')}</div>`).join(''),'marilometa.github.io/abuela-abc');
P.calls=S=>pg(S,'p-calls',`<h2>${LOT[S.book]}</h2><p class="home" lang="${OTHER[S.book]}">${LOT[OTHER[S.book]]}</p><div class="calls">${ABC[S.book].map(card).join('')}</div>`,'marilometa.github.io/abuela-abc');
const LOT={es:'Cartas para cantar',en:'Caller cards'};
function Tracing(X){const paper=()=>$('#pp').value,names=()=>[...new Set($('#ns').value.split(/[\n,;]+/).map(x=>cleanName(x).trim()).filter(Boolean))].slice(0,30),S=n=>({name:n,book:'es',ui:X.ui}),pages=l=>l.map(n=>P.practice(S(n)));let t;
 const draw=()=>{const l=names();$('#cnt').textContent=l.length>1?X.many.replace('{n}',l.length):'';$('#pv').className='pv'+(paper()==='Letter'?' letter':'');$('#pv').innerHTML=pages((l.length?l:['Begoña','José']).slice(0,2)).map(h=>sheet(h,paper())).join('');labels();fit()};
 $('#pp').value=defPaper();$('#pp').onchange=draw;$('#ns').oninput=()=>{$('#nm0').textContent='';clearTimeout(t);t=setTimeout(draw,80)};
 $('#f').onsubmit=e=>{e.preventDefault();clearTimeout(t);draw();const l=names();if(!l.length){$('#nm0').textContent=X.need;return $('#ns').focus()}getPdf(()=>pages(l),paper(),X.file+(l.length===1?' '+l[0]:''),PD[X.ui])};start(draw)}
function Loteria(X){const paper=()=>$('#pp').value,S=()=>({name:'',book:$('[name=bk]:checked').value,ui:X.ui});let set;
 const pages=()=>{const s=S(),o=[];for(let i=0;i<set.length;i+=2)o.push(P.boards(s,set.slice(i,i+2)));o.push(P.calls(s));return o};
 const draw=()=>{const pp=pages();$('#cnt').textContent=X.pages.replace('{n}',pp.length);$('#pv').className='pv'+(paper()==='Letter'?' letter':'');$('#pv').innerHTML=[pp[0],pp[pp.length-1]].map(h=>sheet(h,paper())).join('');labels();fit()},mix=()=>{set=deal(S().book,+$('#nc').value);draw()};
 $('#pp').value=defPaper();$('#pp').onchange=draw;$('#nc').onchange=mix;$$('[name=bk]').forEach(r=>r.onchange=mix);$('#mx').onclick=mix;$('#f').onsubmit=e=>{e.preventDefault();getPdf(pages,paper(),X.file,PD[X.ui])};mix();start(draw)}
function start(draw){zoomPages($('#pv'));addEventListener('resize',fit);draw();document.fonts.ready.then(fit);offline(X_R);PDF.base=X_R+'a/'}
