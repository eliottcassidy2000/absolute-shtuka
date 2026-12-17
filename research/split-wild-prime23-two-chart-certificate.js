/* Exact prime-23 census at budgets 0..20. Both engines can independently replay
 * Euler's p=19 count by using all support sizes allowed at that prime.
 * The p=23 bands: s<=10 impossible, s=11 needs 35 packets by the exact
 * half-support census, s=12..14 use the antiderivative, s>=15 use hole MITM.
 */
function infosearch(p,cap,slo,shi){
 const n=p-1, M=x=>(x%p+p)%p,I=Array(p).fill(0);for(let u=1;u<p;u++){let x=1;while(u*x%p!==1)x++;I[u]=x;}
 const D=Array.from({length:p},(_,i)=>Array.from({length:n},(_,j)=>1<<((i*(j+1))%p-1)));
 const T=Array.from({length:cap+1},()=>[0,0]);
 const POW=Array.from({length:p},(_,u)=>{const Z=[1];for(let j=1;j<p;j++)Z.push(Z[j-1]*u%p);return Z;});
 for(let mask=1;mask<2**n;mask+=2){
  const H=[];for(let q=mask;q;q&=q-1)H.push(32-Math.clz32(q&-q));const k=H.length,s=n-k;if(s<slo||s>shi)continue;
  let fix=0;for(const a of H){let image=0;for(const b of H)image|=D[I[a]][b-1];if(image<mask){fix=0;break;}if(image===mask)fix++;}if(!fix)continue;
  const d=p-2*k,U=[];for(let u=1;u<p;u++)if(!(mask>>(u-1)&1))U.push(u);
  let rows=U.map(u=>{let a=1,b=0;for(const v of H){b=M(b*(u-v)+a);a=M(a*(u-v));}return Array.from({length:d},(_,j)=>M(2*a*b*POW[u][j]+(j?j*a*a*POW[u][j-1]:0)));});
  const A=rows.map((r,i)=>({r:r.slice(),i}));const selected=[];
  for(let j=0;j<d;j++){let w=j;while(!A[w].r[j])++w;[A[j],A[w]]=[A[w],A[j]];const x=A[j].r;for(let h=j+1;h<s;h++){const y=A[h].r,l=y[j]*I[x[j]]%p;if(l)for(let z=j;z<d;z++)y[z]=M(y[z]-l*x[z]);}selected.push(A[j].i);}
  const inv=selected.map((u,i)=>rows[u].concat(Array.from({length:d},(_,j)=>+(i===j))));
  for(let j=0;j<d;j++){let q=j;while(!inv[q][j])++q;[inv[j],inv[q]]=[inv[q],inv[j]];const x=inv[j],l=I[x[j]];for(let z=j;z<2*d;z++)x[z]=x[z]*l%p;for(let i=0;i<d;i++)if(i!==j){const y=inv[i],l=y[j];if(l)for(let z=j;z<2*d;z++)y[z]=M(y[z]-l*x[z]);}}
  const out=rows.filter((_,i)=>!selected.includes(i)).map(r=>Array.from({length:d},(_,j)=>M(r.reduce((a,m,l)=>a+m*inv[l][d+j],0))));
  const top=inv[d-1].slice(d), constTerm=inv[0].slice(d),digits=Array(d).fill(1);
  function walk(i,b){
   if(i===d){const budget=cap-b-(s-d);let use=0;for(const a of out){let z=0;for(let j=0;j<d;j++)z+=a[j]*digits[j];z%=p;if(!z)return;use+=z-1;if(use>budget)return;}
    let g=0,w=0;for(let j=0;j<d;j++){g+=top[j]*digits[j];w+=constTerm[j]*digits[j];}if(!(g%p))return;T[b+use+s-d][0]+=n/fix;if(!(w%p))T[b+use+s-d][1]+=n/fix;return;}
   for(let x=1;x<=cap-b-(s-i-1);x++){digits[i]=x;walk(i+1,b+x);}
  }
  walk(0,0);
 }
 return T;
}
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

const low=infosearch(23,20,12,14),high=tally(23,20,15);
if(low.some(([a,b])=>a||b))throw Error('low support band');
const targets = {18:'22,0',20:'352,44'};
for(let b=0;b<=20;b++){if(String(high[b])!==(targets[b]??'0,0'))throw Error('high support band '+b);}
console.log(JSON.stringify({low,high}));
