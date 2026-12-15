function ringCheck(){
 const N=16,P=[1,1,0,1,1,0,0,0],nil=()=>Array(8).fill(0),basis=(k,c=1)=>nil().map((_,i)=>i===k?c:0);
 const add=(a,b)=>a.map((x,i)=>(x+b[i])&(N-1)),scale=(a,k)=>a.map(x=>(x*k)&(N-1));
 const mul=(a,b)=>{let z=Array(15).fill(0);for(let i=0;i<8;i++)for(let j=0;j<8;j++)z[i+j]=(z[i+j]+a[i]*b[j])&(N-1);
  for(let k=14;k>=8;k--)for(let j=0;j<8;j++)z[k-8+j]=(z[k-8+j]-z[k]*P[j])&(N-1);return z.slice(0,8);};
 const one=basis(0),T=basis(1);
 const pow=(x,k)=>{let y=one;while(k){if(k&1)y=mul(y,x);k>>=1;x=mul(x,x);}return y;};
 const mod2=x=>x.map(v=>v&1),horner=(x,p)=>p.reduceRight((a,c)=>add(mul(a,x),basis(0,c)),nil());
 const poly=P.concat(1),der=poly.slice(1).map((x,i)=>x*(i+1));let s=mul(T,T);
 for(let k=1;k<4;k++){
  let e=horner(s,poly).map(x=>(x>>k)&1),d=mod2(horner(s,der));
  let delta=mod2(mul(e,mod2(pow(d,254))));s=add(s,scale(delta,1<<k));
 }
 if(horner(s,poly).some(Boolean))throw Error("Frobenius");
 const frob=x=>horner(s,x),a=pow(add(T,one),256),t=pow(a,85),u=a,w=pow(a,17);
 const first=add(t,scale(w,2)),second=add(t,scale(u,4));
 if(pow(a,255).join()!==one.join()||[3,5,17].some(l=>pow(a,255/l).join()===one.join()))throw Error("residue generator");
 const fixed=(x,n)=>{for(let j=0;j<n;j++)x=frob(x);return x;};
 const ord=(x,y)=>{let a=add(x,scale(y,-1));for(let j=0;j<4;j++)if(a.some(z=>z&(1<<j)))return j;return 4;};
 const vals=x=>Array.from({length:7},(_,j)=>ord(fixed(x,j+1),x));
 const m=vals(first).map((v,j)=>Math.min(v,vals(second)[j]));let best=99;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++){
  let v=vals(add(scale(first,a),scale(second,b)));best=Math.min(best,v.reduce((x,y)=>x+y,0));
 }
 if(String(m)!=="0,1,0,2,0,1,0"||best!==5||String(vals(add(first,scale(second,2))))!=="0,1,0,3,0,1,0")throw Error("compression");
 return {m,best};
}

console.log(ringCheck());
