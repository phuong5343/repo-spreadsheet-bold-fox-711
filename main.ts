import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';const X=v=>v?.e,J=Array.isArray,V1={e:'#VALUE!'},N1={e:'#NUM!'},D1={e:'#DIV/0!'},A1={e:'#N/A'},C1={e:'#CIRC!'},M1={e:'#NAME?'},F1={e:'#REF!'},F=x=>x-x==0?x:N1
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;const N=v=>v===+v?v:v==null?0:X(v)?v:v===!!v?+v:(m=>m?+m[1]/(m[2]?100:1):V1)(NT.exec(v));const T=v=>X(v)?v:R(v)==1?v:v==null?'':v===!!v?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);const B=v=>v===!!v?v:X(v)?v:v==null?0:v===+v?v!==0:!/^(true|false)$/i.test(v)?V1:/^t/i.test(v);const R=v=>v===+v?0:typeof v=='string'?1:2;const C=(a,b)=>{if(a==null)a=[0,'',false][R(b)];if(b==null)b=[0,'',false][R(a)];const x=R(a)-R(b);if(x)return x<0?-1:1;if(R(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const S=s=>{const t=[],RX=/\s*("(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?(?![\w.])|[A-Za-z_][\w.]*|\d+\.?\d*|<>|<=|>=|[-+*/^&=<>%(),])/y
for(let m;m=RX.exec(s);){const v=m[1]
if(v[0]=='"')t.push(['s',v.slice(1,-1).replace(/""/g,'"')])
else if(v[0]>='0'&&v[0]<='9')t.push(['n',+v])
else if(m=/^\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/.exec(v)){const c=m[1].charCodeAt(0)-64,r=+m[2];if(!m[3])t.push(['r',c,r]);else{const d=m[3].charCodeAt(0)-64,u=+m[4];t.push(['R',c<d?c:d,r<u?r:u,c>d?c:d,r>u?r:u])}}
else if(/[A-Za-z_]/.test(v[0]))t.push(['w',v.toUpperCase()])
else t.push(['o',v])}return t}
const LB=o=>o[1]?1:'544332111'['^*/+-&=<>'.indexOf(o)]
const P=s=>{const t=S(s);let p=0,k;const is=v=>(k=t[p])&&k[0]=='o'&&k[1]==v,eat=v=>is(v)?(p++,1):0
function q(b){let a=u();for(;;){const k=t[p];if(!k||k[0]!='o')break;if(k[1]=='%')p++,a.push(['p']);else{const l=LB(k[1]);if(!l||l<=b)break;p++;a.push(...q(l),['o',k[1]])}}return a}function u(){if(is('-')|is('+')){const o=t[p++][1];return[...u(),['u',o]]}return z()}function z(){const k=t[p++];
if(/[nsrR]/.test(k[0]))return[k]
if(k[0]=='w'){if(eat('(')){let n=0;const a=[];if(!is(')')){do{a.push(...q(0));n++}while(eat(','))}p++;a.push(['f',k[1],n]);return a}return/^(TRUE|FALSE)$/.test(k[1])?[['b',k[1]=='TRUE']]:[['w',k[1]]]}const a=q(0);p++;return a}return q(0)}
const Q=a=>J(a)?a[0]=='r'?[a[1],a[2],a[1],a[2]]:a.slice(1):null
const V=(v,g)=>J(v)?v[0]=='r'?g(v[1],v[2]):V1:v
const O=(q,g)=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const G=(a,g)=>{const o=[];for(const v of a){const q=Q(v);for(const z of q?O(q,g):[N(v)]){if(X(z))return z;if(z===+z)o.push(z)}}return o}
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x))continue;if(R(x)!=R(v))continue;const o=C(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const M=(n,a,g)=>{const v=i=>V(a[i],g),w=i=>(x=>X(x)?x:Math.trunc(x))(N(v(i))),AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11},ar=AR[n]
if(ar&&(a.length<(ar/10|0)||a.length>ar%10))return V1
const lk=()=>{const u=v(0);if(X(u))return u;if(u==null)return A1;const q=Q(a[1]);return q||V1}
switch(n){case'SUM':case'AVERAGE':case'MIN':case'MAX':{const x=G(a,g);if(X(x))return x;let s=0;for(const q of x)s+=q;if(n=='SUM')return F(s);if(n=='AVERAGE')return x.length?F(s/x.length):D1;return x.length?Math[n[1]=='I'?'min':'max'](...x):0}case'COUNT':{let c=0;for(const z of a){const q=Q(z);if(q){for(const y of O(q,g))if(y===+y)c++}else if(z===+z||z===!!z)c++;else if(R(z)==1&&!X(N(z)))c++}return c}case'IF':{const c=B(v(0));if(X(c))return c;return c?v(1):a.length==3?v(2):false}case'VLOOKUP':{const q=lk();if(X(q))return q;const c=w(2);if(X(c))return c;const p=a.length==4?B(v(3)):true;if(X(p))return p;if(c<1)return V1;if(c>q[2]-q[0]+1)return F1;const k=L(v(0),O([q[0],q[1],q[0],q[3]],g),p?1:0);return k<0?A1:g(q[0]+c-1,q[1]+k)}case'INDEX':{const q=Q(a[0]);if(!q)return V1;let r=w(1);if(X(r))return r;let c=1;if(a.length==3){c=w(2);if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F1;return g(q[0]+c-1,q[1]+r-1)}case'MATCH':{const q=lk();if(X(q))return q;let t=1;if(a.length==3){t=w(2);if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A1;const k=L(v(0),O(q,g),t);return k<0?A1:k+1}case'CONCAT':{let s='';for(const z of a){const q=Q(z),y=q?O(q,g):[z];for(const x of y){const t=T(x);if(X(t))return t;s+=t}}return s}case'LEFT':case'RIGHT':case'LEN':{const t=T(v(0));if(X(t))return t;if(n=='LEN')return t.length;const m=a.length==2?w(1):1;if(X(m))return m;if(m<0)return V1;return n=='LEFT'?t.slice(0,m):t.slice(m?-m:1/0)}case'DATE':{const y=w(0),m=w(1),d=w(2);for(const x of[y,m,d])if(X(x))return x;if(y<1900||y>9999)return N1;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:N1}case'YEAR':case'MONTH':case'DAY':{let x=N(v(0));if(X(x))return x;if((x|=0)<61||x>2958465)return N1;const d=new Date((x-25569)*864e5);return d['getUTC'+(n[0]=='Y'?'FullYear':n[0]=='M'?'Month':'Date')]()+(n[0]=='M')}default:return M1}}
const Z=(r,g)=>{const s=[];for(const t of r){const k=t[0]
if('nsbrR'.includes(k))s.push(/[rR]/.test(k)?t:t[1])
else if(k=='w')s.push(M1)
else if(k=='u'){const v=V(s.pop(),g),x=N(v);s.push(t[1]=='+'?v:X(x)?x:-x)}else if(k=='p'){const x=N(V(s.pop(),g));s.push(X(x)?x:x/100)}else if(k=='o'){const b=s.pop(),a=s.pop(),op=t[1];let r
if(op=='&'){const u=T(V(a,g)),w=T(V(b,g));r=X(u)?u:X(w)?w:u+w}else if('+-*/^'.includes(op)){const x=N(V(a,g));if(X(x))r=x;else{const y=N(V(b,g));r=X(y)?y:op=='+'?F(x+y):op=='-'?F(x-y):op=='*'?F(x*y):op=='/'?y==0?D1:F(x/y):x==0?y==0?N1:y<0?D1:0:F(x**y)}}else{const u=V(a,g),w=V(b,g),o=C(u,w);r=X(u)?u:X(w)?w:{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
s.push(r)}else s.push(M(t[1],s.splice(-t[2],t[2]),g))}return V(s[0],g)}
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
const fm=v=>X(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):R(v)==1?JSON.stringify(v):v==null?'0':''+v
const sv=text=>{const A=new Map();
text.replace(/([A-Z])(\d+)\t(.*)/g,(m,c,r,h)=>{const k=r*32+parseInt(c,36)-9,f=h[0]=='=';A.set(k,{k,ref:c+r,f,a:f&&P(h.slice(1)),v:cf(h)})})
const vl=new Map(),stk=[],cc=new Set()
const ev=k=>{if(vl.has(k))return vl.get(k);let i=stk.indexOf(k);if(i>=0){for(;i<stk.length;i++)cc.add(stk[i]);return C1}const x=A.get(k);stk.push(k);const v=Z(x.a,g);stk.pop();const r=cc.has(k)?C1:v;vl.set(k,r);return r}
const g=(c,r)=>{const x=A.get(r*32+c);return x?x.f?ev(x.k):x.v:null}
return[...A.values()].filter(x=>x.f).map(x=>(ev(x.k),[x.ref,fm(vl.get(x.k))]))}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:Od='/output'}=process.env
for(const id of a(I)){const o=Od+'/'+id;d(o,{recursive:!0});c(o+'/values.txt',sv(b(I+'/'+id+'/workbook.txt','utf8')).map(x=>x.join('\t')+'\n').join(''))}