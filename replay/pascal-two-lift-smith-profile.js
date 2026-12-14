// Exact BigInt arithmetic for the 55-wheel, depth-127 entropy note.

const N=55,k=127,n=N-1;
function smith(p,a){
 p=BigInt(p);const M=p**BigInt(a),z=x=>(x%M+M)%M;
 const vv=x=>{if(x===0n)return a;let e=0;while(x%p===0n){x/=p;e++;}return e;};
 const inv=(x,m)=>{let [u,v,s,t]=[x,m,1n,0n];while(v){const q=u/v;[u,v]=[v,u-q*v];[s,t]=[t,s-q*t];}if(u!==1n)throw Error("nonunit");return(s%m+m)%m;};
 let A=Array.from({length:n},()=>Array(n).fill(0n));
 for(let j=0;j<n;j++){
  let u=Array(N).fill(0n);u[j]=1n;u[N-1]=-1n;
  for(let h=0;h<k;h++)u=u.map((x,i)=>z(x-u[(i+N-1)%N]));
  for(let i=0;i<n;i++)A[i][j]=u[i];
 }
 const out=[];
 for(let i=0;i<n;i++){
  let h=i,l=i,e=a;for(let u=i;u<n;u++)for(let v=i;v<n;v++){const e0=vv(A[u][v]);if(e0<e){e=e0;h=u;l=v;}}
  if(e===a)throw Error("need additional precision");out.push(e);
  [A[i],A[h]]=[A[h],A[i]];for(const row of A)[row[i],row[l]]=[row[l],row[i]];
  const P=p**BigInt(e),m=M/P,w=inv(A[i][i]/P,m);
  for(let u=i+1;u<n;u++){
   const q=(A[u][i]/P*w)%m;
   for(let v=i;v<n;v++)A[u][v]=z(A[u][v]-q*A[i][v]);
  }
 }
 return out.filter(Boolean);
}
for(const [p,a,exp] of [[2,2,[]],[5,40,[31,32,32,32]],[11,40,[12,12,12,13,13,13,13,13,13,13]]])
 if(smith(p,a).join()!==exp.join())throw Error("bad Smith list "+p);
console.log('Verified dyadic, 5-adic and 11-adic Smith profiles.');
