const cases=[];
function brute(p,h,d,r,arr){
 const q=p**h,Q=arr.length;
 function lengths(M,n){
  const mod=p**n,b=arr.map(([a,k])=>p**Math.min(n,k)),m=(x,j)=>((x%b[j])+b[j])%b[j],K=new Set();
  for(let x=0;x<mod**Q;x++){let t=x,u=new Array(Q);for(let j=0;j<Q;j++){u[j]=t%mod;t=Math.floor(t/mod);}
  K.add(M.map((row,j)=>m(row.reduce((s,v,k)=>s+v*u[k],0),j)).join(","));}
  let s=K.size,z=0;while(s>1){if(s%p)throw Error("module size");s/=p;z++;}return z;
 }
 let tests=0,min=new Array(h).fill(Infinity),costs=new Set();
 const lists=Array.from({length:1<<Q},(_,mask)=>arr.flatMap((_,j)=>mask>>j&1?[j]:[])).filter(a=>a.length===r);
 const E=lists.map(J=>Array.from({length:h},(_,k)=>arr.reduce((v,[a,b],j)=>v+(J.includes(j)?0:Math.max(0,Math.min(k+1,b)-a)),0)));
 const mats=q**(Q*r);
 for(let i=0;i<mats;i++)for(let j=0;j<mats;j++){
  let x=i,y=j,W=Array.from({length:Q},()=>Array.from({length:r},()=>{const z=x%q;x=Math.floor(x/q);return z}));
  let F=Array.from({length:r},()=>Array.from({length:Q},()=>{const z=y%q;y=Math.floor(y/q);return z}));
  let M=arr.map(([a,b],j)=>arr.map((_,k)=>(j===k?p**a:0)-W[j].reduce((s,v,t)=>s+v*F[t][k],0)));
  const C=Array.from({length:h},(_,k)=>lengths(M,k+1));
  if(!E.some(v=>v.every((c,k)=>c<=C[k])))throw Error([arr,C,E]);
  C.forEach((c,k)=>min[k]=Math.min(min[k],c));costs.add(C.join(","));
  tests++;
 }
 for(const v of E)if(!costs.has(v.join(",")))throw Error("not attained");
 return {p,h,arr,r,E,min,tests};
}
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)cases.push(brute(2,2,2,1,[[a,b],[c,d]]));
cases.push(brute(2,3,2,1,[[0,1],[1,3]]));
cases.push(brute(2,1,3,2,[[0,1],[0,0],[0,1]]));
console.log({n:cases.length,tests:cases.reduce((s,x)=>s+x.tests,0),conflict:cases.at(-2),rankTwo:cases.at(-1)});