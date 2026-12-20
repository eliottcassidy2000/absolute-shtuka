// Exact dual certificate sweep for consecutive binary path-bundle prices.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
const a=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),
 s=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),
 m=(x,y)=>F(x[0]*y[0],x[1]*y[1]),
 d=(x,y)=>F(x[0]*y[1],x[1]*y[0]),
 cmp=(x,y)=>{const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0};
const Z=F(0), O=F(1), N=F(-1);
function at(tree,t){let row=tree[0];if(t!==null)for(const v of tree.slice(1))if(cmp(v[0],t)<=0)row=v;return row}
function merge(x,y){
 const cuts=[...x.slice(1),...y.slice(1)].map(z=>z[0]).sort(cmp).filter((z,i,A)=>!i||cmp(z,A[i-1]));
 return [null,...cuts].map(t=>{
  const X=at(x,t),Y=at(y,t),f=a(X[1],Y[1]),g=a(X[2],Y[2]),k=s(O,f);
  return [t===null?null:s(t,a(m(f,t),g)),d(f,k),d(g,k)];
 });
}
function verify(D,num,den){
 const marks=new Int32Array(D+1), n=1<<D;let checked=0,tight=0;
 function run(){
  let v=Array.from({length:n},(_,j)=>{
   let h=0;for(let i=1;i<=D;i++)h+=((j>>(D-i))===marks[i]);
   const b=F(num*h-(num-den)*D,den);
   return [[null,N,b],[b,Z,Z]];
  });
  while(v.length>2){const w=[];for(let i=0;i<v.length;i+=2)w.push(merge(v[i],v[i+1]));v=w;}
  const mass=a(at(v[0],Z)[2],at(v[1],Z)[2]);
  if(cmp(mass,O)>0)throw Error("certificate mass exceeds one");
  if(!cmp(mass,O))tight++;
  checked++;
 }
 function loop(i){if(i===D){run();return}for(let j=0;j<1<<i;j++){marks[i]=j;loop(i+1)}}
 loop(1);return {D,ratio:num+"/"+den,checked,tight};
}
console.log([verify(2,8,7),verify(3,36,31),verify(4,32,27),verify(5,100,83),verify(6,96,79)]);
const W=63,S=40+40+23*3,C=115;
if(83*(5*W-C)!==100*(5*W-S))throw Error("primal");

if(79*(6*79-186)!==96*(6*79-237))throw Error('depth-six primal');
