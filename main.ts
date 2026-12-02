import f from'node:fs';
const E=c=>({e:c}),er=v=>v&&v.e,Q='#VALUE!',W='#N/A',Y='#REF!',Z='#NUM!',X='#DIV/0!',J='#NAME?',K='#CIRC!';
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w[\w.]*)|([<>=]+|[-+*/^&%(),]))/g,NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const tk=s=>[...s.matchAll(R)];
const P=(o,i='&+-*/^'.indexOf(o))=>'=<><=>='.includes(o)?1:i<0?0:((i+1)>>1)+2;
let RF=[];
function ps(s){RF=[];let t=tk(s),i=0;const is=v=>t[i]?.[5]===v,pr=()=>{let x=t[i++];if(!x)throw 0;if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){let[p,q=p]=x[3].replaceAll('$','').split(':').map(cr),g=['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),p===q];RF.push(g);return g}if(x[4]){let w=x[4].toUpperCase();if(is('(')){i++;let A=[];for(;!is(')');is(',')&&i++)A.push(cp(0));i++;return['f',w,A]}return{TRUE:['l',!0],FALSE:['l',!1]}[w]||['n',w]}let e=cp(0);if(!is(')'))throw 0;i++;return e},un=()=>{if(is('-')||is('+'))return['u',t[i++][5],un()];let a=pr();while(is('%'))a=['p',a],i++;return a},cp=p=>{let a=un();while(P(t[i]?.[5])>p){let o=t[i++][5];a=[o,a,cp(P(o))]}return a};let z=cp(0);if(t[i])throw 0;return z}
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function sh(cl){
const at={};
for(const[,c,r,s]of cl){let z=s[0]=='=';at[r*32+c]={f:z,a:z?ps(s.slice(1)):0,n:z?RF:0,v:z?void 0:cn(s)}}
const F=Object.values(at).filter(x=>x.f);
for(const x of F){let s=new Set();for(const n of x.n){if(n[5])s.add(n[2]*32+n[1]);else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)s.add(r*32+c)}x.d=s}
const ci=new Set();
for(const x of F){let sn=new Set(),st=[...x.d];while(st.length){let k=st.pop(),y=at[k];if(y===x){ci.add(x);break}sn.has(k)||(sn.add(k),y&&y.d&&st.push(...y.d))}}
const tn=v=>typeof v=='number'?v:v===null?0:er(v)?v:typeof v=='boolean'?+v:nu(v);
const nu=s=>{let m=NT.exec(s);return m?+m[1]/(m[2]?100:1):E(Q)};
const tx=v=>typeof v=='string'?v:v===null?'':er(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:er(v)?v:v===null?!1:typeof v=='number'?!!v:{TRUE:!0,FALSE:!1}[v.toUpperCase()]??E(Q);
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const bl=w=>typeof w=='number'?0:typeof w=='string'?'':!1;
const od=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;let A=x===1?a.toLowerCase():a,B=x===1?b.toLowerCase():b;return A<B?-1:+(A>B)};
const st=(a,b)=>a!=null&&b!=null&&!er(a)&&!er(b)&&rk(a)===rk(b);
const rc=n=>n[0]=='g'?n.slice(1,5):null;
const vl=(c,r)=>{let x=at[r*32+c];if(!x||!x.f)return x?x.v:null;if(ci.has(x))return E(K);if(x.v===void 0&&(x.v=ev(x.a))===null)x.v=0;return x.v};
const co=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));return o};
const fn=x=>isFinite(x)?x:E(Z);
const nm=a=>{let o=[];for(const n of a){let q=rc(n);if(q)for(const v of co(q)){if(er(v))return v;typeof v=='number'&&o.push(v)}else{let v=tn(ev(n));if(er(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!st(x,v))continue;let o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>er(v)?v:Math.trunc(v),sm2=x=>x.reduce((s,v)=>s+v,0),ag=(a,g)=>(x=>er(x)?x:g(x))(nm(a));
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const FN={
SUM:a=>ag(a,x=>fn(sm2(x))),
AVERAGE:a=>ag(a,x=>x.length?fn(sm2(x)/x.length):E(X)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){let q=rc(x);if(q)for(const v of co(q))typeof v=='number'&&n++;else{let v=ev(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!er(tn(v)))n++}}return n},
IF:a=>{let c=tb(ev(a[0]));return er(c)?c:c?ev(a[1]):a[2]?ev(a[2]):!1},
VLOOKUP:a=>{let v=ev(a[0]);if(er(v))return v;if(v===null)return E(W);let q=rc(a[1]);if(!q)return E(Q);let c=wh(tn(ev(a[2])));if(er(c))return c;let p=a[3]?tb(ev(a[3])):!0;if(er(p))return p;if(c<1)return E(Q);if(c>q[2]-q[0]+1)return E(Y);let k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(W):vl(q[0]+c-1,q[1]+k)},
INDEX:a=>{let q=rc(a[0]);if(!q)return E(Q);let r=wh(tn(ev(a[1])));if(er(r))return r;let c=1;if(a[2]){c=wh(tn(ev(a[2])));if(er(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(Q);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(Y);return vl(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{let v=ev(a[0]);if(er(v))return v;if(v===null)return E(W);let q=rc(a[1]);if(!q)return E(Q);let t=1;if(a[2]){t=wh(tn(ev(a[2])));if(er(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(W);let k=lk(v,co(q),t);return k<0?E(W):k+1},
CONCAT:a=>{let s='';for(const x of a){let q=rc(x);for(const v of q?co(q):[ev(x)]){let t=tx(v);if(er(t))return t;s+=t}}return s},
LEFT:a=>side(a,!0),RIGHT:a=>side(a,!1),
LEN:a=>{let t=tx(ev(a[0]));return er(t)?t:t.length},
DATE:a=>{let p=a.map(x=>wh(tn(ev(x)))),e=p.find(er);if(e)return e;let[y,m,d]=p;if(y<1900||y>9999)return E(Z);let s=Date.UTC(y,m-1,d)/864e5+25569|0;return s<61||s>2958465?E(Z):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function side(a,l){let t=tx(ev(a[0]));if(er(t))return t;let n=a[1]?wh(tn(ev(a[1]))):1;if(er(n))return n;if(n<0)return E(Q);return l?t.slice(0,n):n?t.slice(-n):''}
function pt(a,k){let n=tn(ev(a[0]));if(er(n))return n;n|=0;if(n<61||n>2958465)return E(Z);let d=new Date((n-25569)*864e5).toISOString().slice(0,10).split('-');return+d[k]}
function ev(n){switch(n[0]){
case'l':return n[1];
case'g':return n[5]?vl(n[1],n[2]):E(Q);
case'n':return E(J);
case'u':{let v=ev(n[2]);return n[1]==='+'?v:(v=tn(v),er(v)?v:-v)}
case'p':{let x=tn(ev(n[1]));return er(x)?x:x/100}
case'f':{let g=FN[n[1]];if(!g)return E(J);let r=AR[n[1]];if(r&&(n[2].length<(r/10|0)||n[2].length>r%10))return E(Q);return g(n[2])}
default:return bn(n[0],ev(n[1]),ev(n[2]))}}
function bn(op,a,b){
if(op==='&'){let s=tx(a),t=tx(b);return er(s)?s:er(t)?t:s+t}
if(er(a))return a;if(er(b))return b;
const C={'=':o=>o==0,'<>':o=>o!=0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
if(C[op])return C[op](od(a,b));
let x=tn(a),y=tn(b);if(er(x))return x;if(er(y))return y;
if(op==='^'){let p=x**y;return x===0?y===0?E(Z):y<0?E(X):0:fn(p)}
return{'+':fn(x+y),'-':fn(x-y),'*':fn(x*y),'/':y===0?E(X):fn(x/y)}[op]}
return vl}
const fv=v=>er(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v??0);
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of f.readdirSync(I)){let ls=f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'),cl=[],o='';
for(const l of ls){if(!l)continue;let t=l.indexOf('\t');cl.push([l.slice(0,t),l.charCodeAt(0)-64,+l.slice(1,t),l.slice(t+1)])}
let s=sh(cl);for(const x of cl)if(x[3][0]=='=')o+=x[0]+'\t'+fv(s(x[1],x[2]))+'\n';f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',o)}
