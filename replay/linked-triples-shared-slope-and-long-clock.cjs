function run(p){
 const m=x=>((x%p)+p)%p, pow=(x,k,M)=>{let z=1;for(let j=0;j<k;j++)z=z*x%M;return z;},inv=x=>Array.from({length:p},(_,i)=>i).find(i=>m(x*i)===1);
 const tc=Array.from({length:p},(_,a)=>pow(a,p,p*p));
 const bin=(n,k)=>{let b=1;for(let j=1;j<=k;j++)b=b*(n-j+1)/j;return Math.round(b);};
 let g=2;while(new Set(Array.from({length:p-1},(_,i)=>pow(g,i,p))).size<p-1)g++;
 function datum(J,L){
   const w=[m(J[1]-J[2]),m(J[2]-J[0]),m(J[0]-J[1])];
   const U=Array.from({length:p-2},(_,k)=>m(J.reduce((v,j,i)=>v+w[i]*bin(-j,k+2),0)));
   const C=m(J.reduce((r,j,i)=>r+w[i]*(tc[m(1+L*j)]-1-L*j)/p,0));
   const f=[];
   for(let k=0;k<p-3;k++){
    const a=(k+1)*U[k+1]+k*U[k],b=f.reduce((s,x,i)=>s+x*U[k-i],0);
    f.push(m((a-b)*inv(U[0])));
   }
   return {J,d:m(C*inv(U[0])),f};
 }
 function check(A){
  const e=A.slice(1).map(x=>({d:m(x.d-A[0].d),g:x.f.map((u,i)=>m(u-A[0].f[i]))}));
  const r=Math.min(...e.map(x=>x.g.findIndex(y=>y!==0)<0?99:x.g.findIndex(y=>y!==0)));
  if(r===99)return {r,pass:e.every(x=>!x.d)};
  const at=e.find(x=>x.g[r]),q=m(at.d*inv(at.g[r]));
  return {r,pass:e.every(x=>m(q*x.g[r])===x.d)};
 }
 let failure=null,success=null,n=0,ok=0,pairs=0;
 for(let L=1;L<p-1;L++){
  const mark=[];
  for(let j=0;j<p;j++)if(m(1+L*j)){let k=0;while(k%p!==j||pow(g,k,p)!==m(1+L*j))k++;mark.push([k,j]);}
  mark.sort((a,b)=>a[0]-b[0]);
  if(p!==11)continue;
  for(let k=0;k<mark.length;k++){
   const j=Array.from({length:mark.length},(_,i)=>mark[(k+i)%mark.length][1]);
   const A=[j.slice(0,3),j.slice(3,6),j.slice(6,9)].map(x=>datum(x,L));
   const z=check(A);
   for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){if(!check([A[a],A[b]]).pass)throw Error("pair");pairs++;}
   n++;if(z.pass){ok++;if(!success)success={L,k,A,z};}else if(!failure)failure={L,k,A,z};
  }
 }
 return {n,ok,pairs,failure,success};
}
const R=run(11);if(R.n!==90||R.ok!==19||R.pairs!==270)throw Error('three-block census');console.log(R);