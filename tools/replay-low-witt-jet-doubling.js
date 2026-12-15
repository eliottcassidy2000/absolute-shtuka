const P=[3,5,7,11,17,19];let tests=0, forced=0;
for(const p of P){
 const n=p-1, b=BigInt(p), a0=(c=0n)=>[c,...Array(n).fill(0n)];
 const mul=(A,B,m)=>{let C=a0();for(let i=0;i<=n;i++)if(A[i])for(let j=0;j+i<=n;j++)if(B[j])C[i+j]=(C[i+j]+A[i]*B[j])%m;return C;};
 const pow=(A,k,m)=>{let C=a0(1n);while(k){if(k%2n)C=mul(C,A,m); A=mul(A,A,m);k/=2n;}return C;};
 const mod=(x,m)=>((x%m)+m)%m;
 const log=(X)=>{let L=a0(), M=a0(1n);for(let s=1;s<=n;s++){M=mul(M,X,b);let inv=pow(a0(BigInt(s)),b-2n,b)[0], sign=s%2?1n:-1n;L=L.map((z,j)=>mod(z+sign*inv*M[j],b));}return L;};
 const ord=A=>{const i=A.findIndex((x,j)=>j>0&&x!==0n);return i<0?p:i;};
 for(let N=-37;N<192;N++)for(let seed=0;seed<3;seed++){
   let depth=5, w=a0(BigInt(N));for(let j=1;j<=n;j++)w[j]=BigInt(((N*N+seed*7+j*19)*j+17*seed)%31-15);
   const B=Array.from({length:depth+2},(_,j)=>b**BigInt(j));let A=[w];let apr=mod(w[0],b), s=apr?log(w.map((z,j)=>j?mod(z*pow(a0(apr),b-2n,b)[0],b):0n)).map(z=>mod(z*apr,b)):a0();
   for(let i=1;i<=depth;i++){
     const m=B[depth+1], G=a0(w[0]);for(let j=1;j<=n;j++)if(BigInt(j)*B[i]<=BigInt(n))G[Number(BigInt(j)*B[i])]=w[j];
     const rest=A.map((v,j)=>pow(v,B[i-j],m)).reduce((r,v,j)=>r.map((z,h)=>mod(z-B[j]*v[h],m)),G);
     if(rest.some(z=>z%B[i]))throw Error("ghost integrality");
     A.push(rest.map(z=>z/B[i]));let C=mod(A[i][0],b);
     for(let j=1;j<=n;j++){if(mod(A[i][j]+s[j],b))throw Error("jet mismatch");tests++;}
     if(C){let v=ord(s),L=log(s.map(z=>mod(-z*pow(a0(C),b-2n,b)[0],b)));s=s.map((z,j)=>mod(z+C*L[j],b));if(ord(s)!==Math.min(p,2*v))throw Error("order mismatch"); if(2*v<p)forced++;}
   }
 }
}console.log({tests,forced});
