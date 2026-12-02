import f from'node:fs';
const[D,F,R,J,U,I,M]='DIV/0! VALUE! REF! N/A NUM! CIRC! NAME?'.split(' ').map(c=>({e:'#'+c}));
const e=v=>v&&v.e,fi=v=>isFinite(v)?v:U,m=new Map(),E0=Date.UTC(1899,11,30);
function G(c,r){const x=m.get(r*32+c);if(x&&x.v==null)x.v=I,x.v=x.t()??0;return x&&x.v}
const NT=/^\s*([+-]?(\d[\d.]*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
function n(v){let q;return v==null?0:v===+v||v===!!v?+v:e(v)?v:(q=NT.exec(v))?+q[1]/(q[4]?100:1):F}
function t(v){return v==null?'':e(v)?v:v===+v?''+ +v.toPrecision(15):v===!!v?v?'TRUE':'FALSE':v}
function b(v){return v==null?false:v===!!v||v===+v?!!v:e(v)?v:{TRUE:true,FALSE:false}[v]??F}
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const bl=v=>v===+v?0:typeof v=='string'?'':false;
function o2(a,b){a??=bl(b);b??=bl(a);const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)}
function lk(v,L,g){let f=-1;const w=rk(v);for(const[k,x]of L.entries()){if(x!=null&&!e(x)&&rk(x)==w){const o=o2(x,v);if(g==0&&o==0)return k;if(g==1?o<=0:g==-1&&o>=0)f=k;else if(g)break}}return f}
const cells=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
function nums(A){const o=[];for(const a of A)for(const v of a.q?cells(a.q):[n(a())]){if(e(v))return v;if(v===+v)o.push(v)}return o}
const sm=A=>{const x=nums(A);if(e(x))return x;return[x.reduce((s,v)=>s+v,0),x.length]};
const mm=(A,g)=>{const x=nums(A);return e(x)?x:x.length?Math[g?'max':'min'](...x):0};
function sd(A,l){const y=t(A[0]()),z=n(A[1]?A[1]():1);return e(y)?y:e(z)?z:l?y.slice(0,z):z==0?'':y.slice(-z)}
function pt(A,k){const x=n(A[0]()),d=new Date(E0+(x|0)*864e5);return e(x)?x:d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)}
const TR=/\s*(?:(\d[\d.]*)|("[^"]*")|(\$?[A-Z]\$?\d+)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
function tk(s){const T=[];let q;for(;q=TR.exec(s);)T.push(q[1]?+q[1]:q[3]?'!'+q[3].replaceAll('$',''):q[2]||q[4]||q[5]);return T}
const ar=(a,o,b)=>()=>{const x=n(a());if(e(x))return x;const y=n(b());return e(y)?y:o=='/'?y?x/y:D:o=='^'?x?fi(x**y):y>0?0:y?D:U:o=='+'?x+y:o=='-'?x-y:x*y};
const pct=a=>()=>{const x=n(a());return e(x)?x:x/100};
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const cc=(a,o,b)=>()=>{const x=a(),y=b();if(e(x))return x;if(e(y))return y;const k=o2(x,y);return o=='='?k==0:o=='<>'?k!=0:o=='<'?k<0:o=='>'?k>0:o[0]=='<'?k<=0:k>=0};
const jj=(a,o,b)=>()=>{const x=t(a());if(e(x))return x;const y=t(b());return e(y)?y:x+y};
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const vq=(A,f)=>{const v=A[0]();if(e(v))return v;if(v==null)return J;const q=A[1].q;return q?f(v,q):F};
const H={
SUM(A){const y=sm(A);return e(y)?y:y[0]},
AVERAGE(A){const y=sm(A);return e(y)?y:y[1]?y[0]/y[1]:D},
MIN:mm,
MAX:A=>mm(A,1),
COUNT(A){let k=0;for(const a of A){if(a.q)for(const v of cells(a.q))k+=v===+v;else{const v=a();k+=v===+v||v===!!v||typeof v=='string'&&!e(n(v))}}return k},
IF(A){const c=b(A[0]());return e(c)?c:c?A[1]():A[2]?A[2]():false},
VLOOKUP(A){return vq(A,(v,q)=>{const col=n(A[2]());if(e(col))return col;const ap=b(A[3]?A[3]():1);if(e(ap))return ap;const k=lk(v,cells([q[0],q[1],q[0],q[3]]),ap);return k<0?J:G(q[0]+col-1,q[1]+k)})},
INDEX(A){const q=A[0].q;if(!q)return F;const row=n(A[1]()),col=n(A[2]?A[2]():1),z=[row,col].find(e);if(z)return z;return row<1||col<1?F:row>q[3]-q[1]+1||col>q[2]-q[0]+1?R:G(q[0]+col-1,q[1]+row-1)},
MATCH(A){return vq(A,(v,q)=>{let g=n(A[2]?A[2]():1);if(e(g))return g;g=Math.sign(g);const k=lk(v,cells(q),g);return k<0?J:k+1})},
CONCAT(A){let s='';for(const a of A){const q=a.q;for(const v of q?cells(q):[a()]){const y=t(v);if(e(y))return y;s+=y}}return s},
LEFT:A=>sd(A,1),
RIGHT:sd,
LEN(A){const y=t(A[0]());return e(y)?y:y.length},
DATE(A){const[y,mo,d]=A.map(a=>n(a())),z=[y,mo,d].find(e);if(z)return z;if(y<1900||y>9999)return U;const s=(Date.UTC(y,mo-1,d)-E0)/864e5;return s<61||s>2958465?U:s},
YEAR:A=>pt(A,0),
MONTH:A=>pt(A,1),
DAY:A=>pt(A,2)};
function pa(s){
const T=tk(s);let i=0;
const op=v=>T[i]==v;
function E(d){const nx=d<4?()=>E(d+1):pc,L=LV[d];let a=nx();while(L.includes(T[i])){const o=T[i++],b=nx();a=[cc,jj,ar,ar,ar][d](a,o,b)}return a}
const pc=()=>{let a=un();while(op('%')){i++;a=pct(a)}return a};
const un=()=>{if(op('-')){i++;const a=un();return()=>{const x=n(a());return e(x)?x:-x||0}}return pr()};
function pr(){
const q=T[i++];
if(typeof q=='number')return()=>q;
if(q[0]=='"')return()=>q.slice(1,-1);
if(q[0]=='!'){const[c,r]=rc(q.slice(1));if(T[i]==':'){i++;const[c2,r2]=rc(T[i++].slice(1)),f=()=>F;f.q=[c<c2?c:c2,r<r2?r:r2,c>c2?c:c2,r>r2?r:r2];return f}const f=()=>G(c,r);f.q=[c,r,c,r];return f}
if(q=='('){const x=E(0);i++;return x}
if(op('(')){i++;const A=[];if(!op(')')){do{A.push(E(0))}while(op(',')&&i++);}i++;return()=>H[q]?H[q](A):M}
if(q=='TRUE'||q=='FALSE')return()=>q=='TRUE';return()=>M}
return E(0)}
const fmt=v=>e(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':''+v;
const{MAKEFUN_INPUT_DIR:P='/input',MAKEFUN_OUTPUT_DIR:Q='/output'}=process.env;
for(const id of f.readdirSync(P)){
const ls=f.readFileSync(P+'/'+id+'/workbook.txt','utf8').split('\n');
m.clear();
for(const L of ls){
if(!L)continue;
const[ref,ct]=L.split('\t'),[c,r]=rc(ref),k=r*32+c;
if(ct[0]=='='){m.set(k,{t:pa(ct.slice(1)),ref,c,r})}
else m.set(k,{v:ct[0]=="'"?ct.slice(1):({TRUE:true,FALSE:false}[ct]??(/^-?\d[\d.]*$/.test(ct)?+ct:ct))})}
let out='';
for(const x of m.values())if(x.ref)out+=x.ref+'\t'+fmt(G(x.c,x.r))+'\n';
f.mkdirSync(Q+'/'+id,{recursive:true});
f.writeFileSync(Q+'/'+id+'/values.txt',out)}
