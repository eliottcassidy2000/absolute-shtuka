const primes=[5,7,11,13,17,19,23];let identities=0,roots=0,regular=0,sharp=0;
for(const p of primes){const P=BigInt(p), mod=(a,m)=>(a%m+m)%m;
 const mul=(a,b,m)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],m);return c;};
 const ex=(a,k,m)=>{let z=1n;while(k){if(k%2n)z=mod(z*a,m);a=mod(a*a,m);k/=2n;}return z;};
 const ev=(a,x,m)=>a.reduceRight((r,v)=>mod(r*x+v,m),0n);
 const polyPower=(a,k,m)=>{let z=[1n];while(k){if(k%2n)z=mul(z,a,m);k/=2n;if(k)a=mul(a,a,m);}return z;};
 const dEv=(a,x,j)=>ev(a.map((v,k)=>mod(v*ex(BigInt(k),BigInt(j),P),P)),x,P);
 for(let s=0;s<88;s++){
  const w=2+s%(Math.min(p-2,7)-1), u=s%3, g=Array.from({length:w+1},(_,e)=>BigInt(((e+1)*(e+7+s*s)+3*s+4)%13-6));
  g[0]=BigInt(1+s%(p-1));g[w]=BigInt(1+(2*s+5)%(p-1));for(let e=1;e<w;e++)if(((s+3)*(e+1)+e*e)%5<2)g[e]=0n;
  const E=g.map((a,e)=>a?e:-1).filter(x=>x>=0), r=E.length-1;
  let a=E[0],b=E[1];for(let j=1;j+1<E.length;j++)if(E[j+1]-E[j]<b-a){a=E[j];b=E[j+1];}
  const Q=(k,e)=>E.filter(j=>j!==k).reduce((v,j)=>mul(v,[BigInt(e-j),1n],P),[1n]);
  const cA=mod(g[a]*Q(a,a)[0],P),cB=mod(g[b]*Q(b,b)[0],P);
  if(!cA||!cB)continue;
  const f=[...Array(u).fill(0n),...g], M=P*P, G=polyPower(f,P,M);
  const H=G.map((v,i)=>{let z=mod((i%p===0?(f[i/p]??0n):0n)-v,M);if(z%P)throw Error("integrality");return z/P;});
  const B=(k,j,x)=>ev(g.map((c,e)=>c?(Q(k,e)[j]??0n)*c:0n),x,P);
  for(let x=1n;x<P;x++){
   const v=ev(f,x,P), v1=dEv(f,x,1);let dj=dEv(H,x,1);
   for(let j=1;j<=r;j++){const A=mod(cA*B(b,j,x)-cB*ex(x,BigInt(b-a),P)*B(a,j,x),P);dj+=A*dEv(H,x,j+1);}
   const target=v? -v*BigInt(b-a)*cA*cB*ex(x,BigInt(b),P):v1;
   if(mod(dj-target,P)!==0n)throw Error("repair");
   if(v)regular++;else if(v1)roots++;
   identities++;
  }
 }
 for(let w=2;w<=Math.min(7,p-2);w++){
  const E=[0,...Array.from({length:w-1},(_,j)=>j+1).filter(j=>(j+w)%3!==0),w], B=BigInt(w+1);const g=Array(w+1).fill(0n);
  for(const e of E){const prod=E.filter(j=>j!==e).reduce((z,j)=>mod(z*BigInt(e-j),P),1n);g[e]=ex(mod(prod*(BigInt(e)-B),P),P-2n,P);}
  const Q=g.map((c,e)=>c*(BigInt(e)-B));
  if(!ev(g,1n,P))throw Error("sharp unit");
  for(let j=0;j<E.length-1;j++)if(dEv(Q,1n,j))throw Error("sharp vanishing");
  if(dEv(Q,1n,E.length-1)!==1n)throw Error("sharp extremal");
  sharp++;
 }
}
console.log({identities,regular,roots,sharp});
