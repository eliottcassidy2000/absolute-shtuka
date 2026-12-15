
const out=[];
for(const p of [5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){
 const m=x=>((x%p)+p)%p,M=p*p,th=[];
 for(let a=0;a<p;a++){let w=1;for(let i=0;i<p;i++)w=w*a%M;th[a]=w;}
 const inv=Array.from({length:p},(_,i)=> i?Array.from({length:p},(_,j)=>j).find(j=>m(i*j)===1):0);
 let best=0,totalFull=[],maxima=[];
 for(let L=1;L<p-1;L++){
  const q=[];
  for(let j=2;j<p;j++)if(m(1+L*j)){
   const c=(th[m(1+L*j)]-1-j*(th[1+L]-1))/p;
   if(!Number.isInteger(c))throw Error('bad mark');
   q.push([j,m(c*inv[m(j*(j-1)/2)])]);
  }
  const counts=new Uint16Array(M);
  for(let a=0;a<q.length;a++)for(let b=a+1;b<q.length;b++){
   let [j,f]=q[a],[k,g]=q[b],u=m((g-f)*inv[k-j]),v=m(f-u*j);
   counts[u*p+v]++;
  }
  let pos=0;for(let k=1;k<M;k++)if(counts[k]>counts[pos])pos=k;
  const u=Math.floor(pos/p),v=pos%p;
  const w=q.filter(([j,f])=>m(u*j+v)===f).map(([j])=>j);
  if(w.length*(w.length-1)/2!==counts[pos])throw Error('bad incidence');
  if(w.length===q.length)totalFull.push(L);
  if(w.length+2>best){best=w.length+2;maxima=[[L,[0,1,...w],q]];}else if(w.length+2===best)maxima.push([L,[0,1,...w],q]);
 }
 out.push({p,best,totalFull,w:maxima[0]});
}
if(out[0].best!==4||out[1].best!==5||out[1].totalFull.length!==0)throw Error("example changed");
console.log(out);


function exact(p,L,J,upperDigit){
 const M=p*p, mod=x=>((x%p)+p)%p,N=M;
 const bin=Array.from({length:M},()=>new Uint8Array(M));for(let j=0;j<M;j++){bin[j][0]=1;for(let k=1;k<=j;k++)bin[j][k]=mod(bin[j-1][k-1]+bin[j-1][k]);}
 const th=Array.from({length:p},(_,a)=>{let t=1;for(let l=0;l<p;l++)t=t*a%M;return t;});
 const r=[],points=[];
 for(const j of J){
   const c=mod((th[mod(1+L*j)]-1-j*(th[1+L]-1))/p),h=upperDigit(j,c),e=j+p*h,c1=mod(c-L*h);
   const A=new Uint8Array(N),B=new Uint8Array(N);for(let k=1;k<=e;k++){
    A[k]=mod(mod(1+L*j)*bin[e][k]-(k===1?j*(1+L):0));B[k]=mod(bin[e][k]-(k===1?j:0));
   }
   for(let i=0;i<N;i++){
    const v=new Uint8Array(2*N+1);
    for(let k=1;i+k<N;k++){v[i+k]=A[k];v[N+i+k]=mod(-L*B[k]);}
    // δ^{p-1}P=-1 after representing P by its top component in a Jordan basis.
    v[2*N]=mod(-(i<p?L*B[p-i]:0)-(i===0?c1:0));
    r.push(v);
   }
   points.push([j,c1]);
 }
 let k=0;
 for(let c=0;c<2*N;c++){
   const pvt=r.findIndex((row,i)=>i>=k&&row[c]);if(pvt<0)continue;
   [r[k],r[pvt]]=[r[pvt],r[k]];const inv=Array.from({length:p},(_,i)=>i).find(i=>mod(i*r[k][c])===1);
   for(let i=k+1;i<r.length;i++)if(r[i][c]){const f=mod(r[i][c]*inv);for(let j=c;j<=2*N;j++)r[i][j]=mod(r[i][j]-f*r[k][j]);}
   k++;
 }
 const sol=r.slice(k).every(row=>!row[2*N]);
 const pred=Array.from({length:p*p},(_,i)=>i).some(i=>points.every(([j,c])=>mod((Math.floor(i/p)*j+(i%p))*(j*(j-1)/2)-c)===0));
 if(pred!==sol)throw Error("Jordan replay disagreement");
 return sol;
}
let tested=0;
for(const p of [5,7])for(let L=1;L<p-1;L++){
 const slots=Array.from({length:p-2},(_,i)=>i+2).filter(j=>(1+L*j)%p);
 const inv=Array.from({length:p},(_,i)=>i).find(i=>i*L%p===1);
 for(let m=0;m<1<<slots.length;m++){
  const J=slots.filter((_,i)=>m>>i&1);
  exact(p,L,J,()=>0);tested++;
  if(!exact(p,L,J,(_,c)=>c*inv%p))throw Error("readdressed subset failed");tested++;
 }
}
console.log({tested});
