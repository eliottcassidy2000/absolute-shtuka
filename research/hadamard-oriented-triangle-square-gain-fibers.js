for(let n=3;n<=6;n++){
 let ij=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ij.push([i,j]);let bins=new Map();
 for(let t=0;t<2**ij.length;t++){
  let A=Array.from({length:n},()=>Array(n).fill(0));ij.forEach(([i,j],k)=>{A[i][j]=(t>>k&1)?1:-1;A[j][i]=-A[i][j];});
  let b=ij.filter(([i])=>i>0).map(([i,j])=>(A[0][i]+A[i][j]-A[0][j]+3)%3), neg=b.map(x=>(3-x)%3);let k0=[b.join(""),neg.join("")].sort()[0],k="";
  for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)k+=+( (A[0][i]+A[i][j]-A[0][j])%3===0 );
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let a=j+1;a<n;a++)for(let l=a+1;l<n;l++)for(const [u,v,w] of [[j,a,l],[a,j,l],[j,l,a]])k+=+((A[i][u]+A[u][v]+A[v][w]+A[w][i])%3===0);
  let e=bins.get(k)||{k0,items:[]};if(e.k0!==k0)throw Error("signature");e.items.push(A);bins.set(k,e);
 }
 let c={};
 for(const {items} of bins.values()){
   let A=items[0],reach=A.map((row,i)=>row.map((x,j)=>i===j||x===1));for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(reach[i][k]&&reach[k][j])reach[i][j]=true;
   let s=reach.filter((row,i)=>!row.some((x,j)=>j<i&&x&&reach[j][i])).length;
   let cyc=false;if(s===1){
    for(let code=0;code<3**(n-1);code++){let v=[0],x=code;for(let i=1;i<n;i++){v.push(x%3);x=Math.floor(x/3);}if(new Set(v).size<3)continue;if(ij.every(([i,j])=>(A[i][j]+v[j]-v[i]+3)%3!==0)){cyc=true;break;}}
   }
   let expected=2*(s+cyc);if(n===3&&cyc)expected=2;
   if(items.length!==expected)throw Error("fiber");c[expected]=(c[expected]??0)+1;
 }console.log({n,fibers:bins.size,bySize:c});
}
