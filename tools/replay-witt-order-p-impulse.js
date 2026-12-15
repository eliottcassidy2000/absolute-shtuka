const ps=[3,5,7,11,13];let checks=0, pulses=0, deepShells=0;
for (const p of ps){
 const P=BigInt(p), n=p, zeros=(a=0n)=>[a,...Array(n).fill(0n)];
 const m0=(z,m)=>(z%m+m)%m;
 const mul=(A,B,m)=>{let C=zeros();for(let i=0;i<=n;i++)if(A[i])for(let j=0;j+i<=n;j++)if(B[j])C[i+j]=m0(C[i+j]+A[i]*B[j],m);return C;};
 const pow=(A,k,m)=>{let C=zeros(1n);while(k){if(k%2n)C=mul(C,A,m);A=mul(A,A,m);k/=2n;}return C;};
 const inv=a=>pow(zeros(a),P-2n,P)[0];
 const logpart=(C,U)=>{let L=zeros(), W=zeros(1n);if(!C)return L;const V=U.map(t=>m0(t*inv(C),P));for(let l=1;l<p;l++){W=mul(W,V,P);const h=(l%2?1n:-1n)*inv(BigInt(l))*C;L=L.map((z,j)=>m0(z+h*W[j],P));}return L;};
 function check(g,u, trace=false){
   let depth=6, B=Array.from({length:depth+2},(_,j)=>P**BigInt(j)), Ale=[g], M=B[depth+1];
   const num=u-g[1]**P;if(num%P!==0n)throw Error("bad input");
   const pulse=m0(num/P,P);if(pulse)pulses++;
   let S=logpart(m0(g[0],P),g.map((z,j)=>j?m0(z,P):0n)); const log=[];
   for(let i=1;i<=depth;i++){
     let G=zeros(g[0]); if(i===1)G[p]=u;
     const rest=Ale.map((v,j)=>pow(v,B[i-j],M)).reduce((r,v,j)=>r.map((z,h)=>m0(z-B[j]*v[h],M)),G);
     if(rest.some(z=>z%B[i]))throw Error("nonintegral ghost");
     Ale.push(rest.map(z=>z/B[i]));
     const U=Ale[i].map((z,j)=>j?m0(z,P):0n), y=m0(Ale[i][0],P);
     for(let j=1;j<=p;j++){const q=i===1&&j===p?pulse:0n;if(m0(U[j]+S[j]-q,P))throw Error("bad jet");checks++;}
     let T=logpart(y,U);S=S.map((z,j)=>m0(z+T[j],P));
     if(i>=2&&U[p]&&U.slice(1,p).every(t=>!t))deepShells++;
     if(trace)log.push([Number(y),U.map(Number)]);
   }
   if(trace)console.log(log);
 }
 for(let N=-10;N<110;N++)for(let seed=0;seed<4;seed++){
   let a=BigInt((N*N+seed*57)%31-15), b=BigInt(((N+seed)*(N+seed))%37-18), x=BigInt(seed-1), y=BigInt((N+100)%7-3);
   let g=zeros(BigInt(N));g[1]=a*x+b*y;
   for(let j=2;j<=p;j++)g[j]=BigInt(((N*N+seed*7+j*19)*j+17*seed)%31-15);
   check(g,a*x**P+b*y**P);
 }
 if(p===5)check([2n,5n,0n,1n,0n,0n],5n,true);
}
console.log({checks,pulses,deepShells});
