/* Exact support-orbit and packet replay generalizing Euler's pinned tally19.
 * Usage: node split-wild-hole-enumeration-replay.js [19|23] [minimum support].
 * Default at p=19 independently calibrated to the 126/18 inventory counts.
 * At p=23, use the lower-support argument to select a precise band, or omit
 * it to enumerate the full low-budget case. This replay takes appreciable time.
 */
function tally(p,max,lo=(p-1)/2){
const n=p-1,M=x=>((x%p)+p)%p,I=[0];
for(let j=1;j<p;j++){let z=1;while(j*z%p!==1)z++;I[j]=z;}
let T=Array.from({length:max+1},()=>[0,0]);
const D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>1<<((i+1)*(j+1)%p-1)));
const P=Array.from({length:p},(_,u)=>{let a=[1];for(let j=1;j<p;j++)a[j]=a[j-1]*u%p;return a;});
for(let mask=1;mask<2**n;mask+=2){
 const B=[];for(let t=mask;t;t&=t-1)B.push(31-Math.clz32(t&-t));
 const s=B.length;if(s<lo||s>max)continue;
 let stabilizer=0,early=false;
 for(const k of B){let image=0;for(const j of B)image|=D[I[k+1]-1][j];if(image<mask){early=true;break;}if(image===mask)stabilizer++;}
 if(early)continue;
 const U=B.map(j=>j+1),R=max-s;
 let A=[1];for(const u of U){A.push(0);for(let j=A.length-1;j>=0;j--)A[j]=M((A[j-1]??0)-u*A[j]);}
 const d=p-2-s;
 const X=U.map(u=>Array.from({length:d+1},(_,h)=>M(A.reduce((v,a,j)=>v+a*I[j+h+1]*P[u][j+h+1],0))));
 const target=Array(d+1).fill(0);
 for(let j=1;j<=d;j++)target[j]=M(-X.reduce((a,z)=>a+z[j],0));
 const g0=M(U.reduce((a,b)=>a+b,0)), k0=M(X.reduce((a,b)=>a+b[0],0));
 // Left and right process all allowable extras. Key only on the d needed moments.
 const Z=new Map(),V=Array(d+1).fill(0), left=Math.floor(s/2);
 function walk(i,end,sum,g,cb){
  if(i===end){cb(sum,g);return;}
  const x=X[i],u=U[i];for(let k=0;k<=R-sum;k++){
   walk(i+1,end,sum+k,g+k*u,cb);
   for(let j=0;j<=d;j++)V[j]+=x[j];
  }
  for(let j=0;j<=d;j++)V[j]-=(R-sum+1)*x[j];
 }
 walk(0,left,0,0,(r,g)=>{let key=0;for(let j=1;j<=d;j++)key=key*p+M(V[j]); if(!Z.has(key))Z.set(key,[]);Z.get(key).push([r,g,V[0]]);});
 walk(left,s,0,0,(r,g)=>{let key=0;for(let j=1;j<=d;j++)key=key*p+M(target[j]-V[j]);for(const [q,h,k] of Z.get(key)??[]){
   if(q+r>R||!M(g0+g+h))continue;
   const t=T[s+q+r];t[0]+=n/stabilizer;
   if(!M(k0+k+V[0]))t[1]+=n/stabilizer;
 }});

}
return T;
}

const p=Number(process.argv[2]??19), lo=Number(process.argv[3]??(p-1)/2);
if(![19,23].includes(p))throw Error('Use 19 or 23');
const r=tally(p,p===19?16:20,lo);
if(p===19&&lo<=9&&(String(r[16])!=='126,18'||r.slice(0,16).some(([a,b])=>a||b)))throw Error('calibration mismatch');
console.log(JSON.stringify(r));
