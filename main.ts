import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const e=c=>({e:c}),X=v=>v&&v.e,F=x=>Number.isFinite(x)?x:e('#NUM!'),W=v=>X(v)?v:Math.trunc(v);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:e('#VALUE!'))(NT.exec(v));
const T=v=>X(v)?v:typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:e('#VALUE!');
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function C(a,b){if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=[0,'',false][R(b)];else b=[0,'',false][R(a)];}const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}return a<b?-1:a>b?1:0;}
function S(s){const t=[],RX=/\s*("(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?(?![\w.(])|[A-Za-z_][\w.]*|\d+(?:\.\d+)?|<>|<=|>=|[-+*/^&=<>%(),])/y;let m;
while((m=RX.exec(s))!==null){const v=m[1],h=v[0];
if(h=='"')t.push(['s',v.slice(1,-1).replaceAll('""','"')]);
else if(h>='0'&&h<='9')t.push(['n',+v]);
else if(m=/^\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/.exec(v)){const c=m[1].charCodeAt(0)-64,r=+m[2];if(!m[3])t.push(['r',c,r]);else{const d=m[3].charCodeAt(0)-64,u=+m[4];t.push(['R',Math.min(c,d),Math.min(r,u),Math.max(c,d),Math.max(r,u)]);}}
else if(/[A-Za-z_]/.test(h))t.push(['w',v.toUpperCase()]);
else t.push(['o',v]);}
return t;}
const LB={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(s){const t=S(s);let p=0;const is=v=>t[p]&&t[p][0]=='o'&&t[p][1]==v,eat=v=>is(v)?(p++,1):0;
function q(b){let a=u();for(;;){const k=t[p];if(!k||k[0]!='o')break;if(k[1]=='%'){p++;a.push(['p']);continue;}const l=LB[k[1]];if(l===undefined||l<=b)break;p++;a.push(...q(l),['o',k[1]]);}return a;}
function u(){if(is('-')||is('+')){const o=t[p++][1];return u().concat([['u',o]]);}return z();}
function z(){const k=t[p++];
if('nsrR'.includes(k[0]))return[k];
if(k[0]=='w'){if(is('(')){p++;let n=0;const a=[];if(!is(')')){a.push(...q(0));n++;while(eat(',')){a.push(...q(0));n++;}}p++;a.push(['f',k[1],n]);return a;}
if(k[1]=='TRUE')return[['b',true]];if(k[1]=='FALSE')return[['b',false]];return[['w',k[1]]];}
const a=q(0);p++;return a;}
return q(0);}
const Q=a=>Array.isArray(a)?a[0]=='r'?[a[1],a[2],a[1],a[2]]:a.slice(1):null;
const V=(v,g)=>Array.isArray(v)?v[0]=='r'?g(v[1],v[2]):e('#VALUE!'):v;
const O=(q,g)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o;};
function G(a,g){const o=[];for(const v of a){const q=Q(v);if(q){for(const z of O(q,g)){if(X(z))return z;if(z===+z)o.push(z);}}else{const z=N(v);if(X(z))return z;o.push(z);}}return o;}
function L(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x))continue;if(R(x)!=R(v))continue;const o=C(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;}
function M(n,a,g){const v=i=>V(a[i],g),w=i=>W(N(v(i))),AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]},ar=AR[n];
if(ar&&(a.length<ar[0]||a.length>ar[1]))return e('#VALUE!');
const lk=()=>{const u=v(0);if(X(u))return u;if(u===null)return e('#N/A');const q=Q(a[1]);if(!q)return e('#VALUE!');return q;};
switch(n){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{const x=G(a,g);if(X(x))return x;const s=x.reduce((p,q)=>p+q,0);
if(n=='SUM')return F(s);
if(n=='AVERAGE')return x.length?F(s/x.length):e('#DIV/0!');
return x.length?Math[n=='MIN'?'min':'max'](...x):0;}
case 'COUNT':{let c=0;for(const z of a){const q=Q(z);if(q){for(const y of O(q,g))if(y===+y)c++;}else if(z===+z||typeof z=='boolean')c++;else if(typeof z=='string'&&!X(N(z)))c++;}return c;}
case 'IF':{const c=B(v(0));if(X(c))return c;return c?v(1):a.length==3?v(2):false;}
case 'VLOOKUP':{const q=lk();if(X(q))return q;const c=w(2);if(X(c))return c;const p=a.length==4?B(v(3)):true;if(X(p))return p;if(c<1)return e('#VALUE!');if(c>q[2]-q[0]+1)return e('#REF!');const k=L(v(0),O([q[0],q[1],q[0],q[3]],g),p?1:0);return k<0?e('#N/A'):g(q[0]+c-1,q[1]+k);}
case 'INDEX':{const q=Q(a[0]);if(!q)return e('#VALUE!');let r=w(1);if(X(r))return r;let c=1;if(a.length==3){c=w(2);if(X(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return e('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return e('#REF!');return g(q[0]+c-1,q[1]+r-1);}
case 'MATCH':{const q=lk();if(X(q))return q;let t=1;if(a.length==3){t=w(2);if(X(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return e('#N/A');const k=L(v(0),O(q,g),t);return k<0?e('#N/A'):k+1;}
case 'CONCAT':{let s='';for(const z of a){const q=Q(z),y=q?O(q,g):[z];for(const x of y){const t=T(x);if(X(t))return t;s+=t;}}return s;}
case 'LEFT':case 'RIGHT':case 'LEN':{const t=T(v(0));if(X(t))return t;if(n=='LEN')return t.length;const m=a.length==2?w(1):1;if(X(m))return m;if(m<0)return e('#VALUE!');return n=='LEFT'?t.slice(0,m):m==0?'':t.slice(-m);}
case 'DATE':{const y=w(0),m=w(1),d=w(2);if(X(y))return y;if(X(m))return m;if(X(d))return d;if(y<1900||y>9999)return e('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return e('#NUM!');return s;}
case 'YEAR':case 'MONTH':case 'DAY':{let x=N(v(0));if(X(x))return x;x=Math.floor(x);if(x<61||x>2958465)return e('#NUM!');const d=new Date((x-25569)*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
default:return e('#NAME?');}}
function Z(r,g){const s=[];for(const t of r){const k=t[0];
if('nsbrR'.includes(k))s.push('rR'.includes(k)?t:t[1]);
else if(k=='w')s.push(e('#NAME?'));
else if(k=='u'){const v=V(s.pop(),g);s.push(t[1]=='+'?v:(x=>X(x)?x:-x)(N(v)));}
else if(k=='p'){const x=N(V(s.pop(),g));s.push(X(x)?x:x/100);}
else if(k=='o'){const b=s.pop(),a=s.pop(),op=t[1];let r;
if(op=='&'){const u=T(V(a,g));r=X(u)?u:(w=>X(w)?w:u+w)(T(V(b,g)));}
else if('+-*/^'.includes(op)){const x=N(V(a,g));if(X(x))r=x;else{const y=N(V(b,g));r=X(y)?y:op=='+'?F(x+y):op=='-'?F(x-y):op=='*'?F(x*y):op=='/'?(y==0?e('#DIV/0!'):F(x/y)):x==0&&y==0?e('#NUM!'):x==0&&y<0?e('#DIV/0!'):(p=>Number.isNaN(p)?e('#NUM!'):F(p))(Math.pow(x,y));}}
else{const u=V(a,g),w=V(b,g),o=X(u)||X(w)?0:C(u,w);r=X(u)?u:X(w)?w:{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
s.push(r);}
else s.push(M(t[1],s.splice(s.length-t[2],t[2]),g));}return V(s[0],g);}
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
function sv(text){const A=new Map();
text.replace(/([A-Z])(\d+)\t(.*)/g,(m,c,r,h)=>{const k=(+r)*32+(c.charCodeAt(0)-64),f=h[0]=='=';A.set(k,{k,ref:c+r,f,a:f?P(h.slice(1)):null,v:cf(h)});});
const Fm=[...A.values()].filter(x=>x.f);
const vl=new Map(),stk=[],cc=new Set();
const ev=k=>{if(vl.has(k))return vl.get(k);if(stk.includes(k)){for(let i=stk.indexOf(k);i<stk.length;i++)cc.add(stk[i]);return e('#CIRC!');}const x=A.get(k);stk.push(k);const v=Z(x.a,g);stk.pop();const r=cc.has(k)?e('#CIRC!'):v;vl.set(k,r);return r;};
const g=(c,r)=>{const x=A.get(r*32+c);return!x?null:!x.f?x.v:ev(x.k);};
for(const x of Fm)ev(x.k);
return Fm.map(x=>[x.ref,fm(vl.get(x.k))]);}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',Od=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of readdirSync(I)){const o=Od+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',sv(readFileSync(I+'/'+id+'/workbook.txt','utf8')).map(([r,v])=>r+'\t'+v+'\n').join(''));}
