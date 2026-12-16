# The isolated size-five carry spectrum is the full multiplication table

At g=5 the actual coefficient gate admits exactly the **339 distinct products in the 31×31 multiplication table**, for every allowed D=1,…,5. The [initial census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa91b560320b004ab9417dc6ace7556b19c30fd1/sources/bombieri-lang-multiterm-carry-size-four-exact-spectrum.md), [three Horner exclusions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7a93f4af7aeb4fc15466287995f7915bf9165ba2/sources/bombieri-lang-size-five-certified-rational-horner-closed-holes.md), and [discriminant test at 363](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c29a5b5a0c68fe2c85e1446f49933ed8eac0905/sources/bombieri-lang-size-five-horner-discriminant-rigidity-363.md) left only 245. The exact last-pair test closes it.

With M=31 let δ=M/(C−1). For C=245, the magnitude and discriminant bounds leave just one rational state admitting a possible nonterminal irrational digit in their outer filter: 1/546 with two digits left, after fixing the positive leading sign. Negate the proposed next digit to call it x, with all conjugates in the complex disk centered at C/546 of radius δ. The final digit up to sign equals y=Cx−C²/546. If x is irrational, its primitive minimal polynomial f has degree 2…5, positive lead a≤M, and nonzero constant of magnitude ≤M. Its j-th elementary symmetric coefficient differs from the value at the disk center by at most a choose(d,j) times [(center+δ)^j−center^j]. This product expansion bound holds for complex conjugates too. The constant also has a lower magnitude bound a(center−δ)^d. Enumerate every primitive integer polynomial in these boxes that passes the lead/discriminant constraint. No irreducibility test is needed for exclusion. The primitive part of (Cq)^d f((qT+C²|n|)/(Cq)) would be the minimal polynomial of y if f were a candidate at residual n/q. Reject if its leading or constant magnitude exceeds M. Every candidate fails. All purely rational paths also miss zero.

The replay verifies the last pair as it arises and checks all rational states. Together with the already proved table sufficiency this gives the full result. It is restricted to the standalone marked carry, not the bounded ideal with multiple donors.

```js
const abs=n=>n<0n?-n:n, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const bin=(n,k)=>{let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r};
function checkLastPair(C,n,q,M,g){
 // alpha lies in disk centered -C*n/q; transform sign to positive center.
 const A=C*abs(n), W=C-1n, lo=A*W-M*q, hi=A*W+M*q, den=q*W;
 let candidates=0;
 for(let d=2;d<=g;d++)for(let a=1n;a<=M;a++){
   if(a**BigInt(2*d-2)*(2n*M*q)**BigInt(d*(d-1))<den**BigInt(d*(d-1)))continue;
   let f=[a], ranges=[];
   // The elementary symmetric coefficients have magnitudes in [a*choose(d,j)*lo^j/den^j, a*choose(d,j)*hi^j/den^j].
   // To bound a complex elementary product use the disk center perturbation; each product differs from center^j by <= hi^j-(A*W)^j.
   for(let j=1;j<=d;j++){
    const k=BigInt(j),D=den**k,G=a*bin(d,j),mid=(A*W)**k,U=G*hi**k,L=G*(2n*mid-hi**k);
    let l=(L>=0n?(L+D-1n)/D:L/D),h=U/D; if(j===d){if(lo>0n&&G*lo**k>L)l=(G*lo**k+D-1n)/D;if(h>M)h=M;}
    ranges.push([l,h]);
   }
   function walk(j){
    if(j<=d){const [l,h]=ranges[j-1];for(let b=l;b<=h;b++){f.push(j%2?-b:b);walk(j+1);f.pop();}return;}
    if(!f.at(-1)||f.reduce(gcd,0n)!==1n)return;
    // x is folded next digit. Last digit up to its sign equals C*x-C²|n|/q.
    // Therefore q*C*x=q*T+C²|n|. Draw the coefficient endpoints after substitution.
    const V=C*C*abs(n), B=C*q;
    let F=Array(d+1).fill(0n);
    for(let j=0;j<=d;j++)for(let i=0;i<=d-j;i++)F[i]+=f[j]*bin(d-j,i)*q**BigInt(i)*V**BigInt(d-j-i)*B**BigInt(j);
    const c=F.reduce(gcd,0n);
    if(c&&abs(F[0]/c)<=M&&abs(F[d]/c)<=M)candidates++;
   }
   walk(1);
 }
 if(candidates!==0)throw Error('possible irrational terminal '+candidates);
}

function test(C0,g){
 const C=BigInt(C0),M=(1n<<BigInt(g))-1n,H=M+1n;
 if(M**3n>=(C-1n)**2n)throw Error('leading could be irrational');
 const rat=[];
 for(let q=1n;q<=H;q++)for(let n=q-H;n<=H-q;n++)if(gcd(n,q)===1n)rat.push([n,q]);
 const abs=n=>n<0n?-n:n;
 const tiny=(n,q)=>abs(n)*(C-1n)<M*q;
 let X=new Map(rat.filter(([n,q])=>n>0n&&tiny(n,q)).map(v=>[v.join(),v]));
 const sizes=[X.size];
 for(let i=0;i<g&&X.size;i++){
  const Y=new Map();
  for(const [n,q] of X.values()){
   // For all conjugates of the next digit, its magnitude exceeds sqrt(M).
   const lo=abs(n)*C*(C-1n)-M*q,den=q*(C-1n);
   if(i+1<g&&(lo<=0n||lo*lo<=M*den*den)){
    let ok=false;
    for(let d=2n;d<=BigInt(g);d++)for(let lead=1n;lead<=M;lead++){
      if(lo>0n&&lead*lo**d>M*den**d)continue;
      if(lead**(2n*d-2n)*(2n*M*q)**(d*(d-1n))<den**(d*(d-1n)))continue;
      ok=true;
    }
    if(ok){if(i!==g-2)throw Error('too early');checkLastPair(C,n,q,M,g);}
  }
   for(const [a,b] of rat){
    const u=C*n*b+a*q,v=b*q;
    if(u===0n)throw Error('zero '+[C0,i,n,q,a,b]);
    if(tiny(u,v)){const d=gcd(u,v);Y.set([u/d,v/d].join(),[u/d,v/d]);}
   }
  }
  X=Y;sizes.push(X.size);
 }
 return sizes;
}
if(test(245,5).join()!=='35,11,1,4,38,97'||test(363,5).join()!=='23,9,9,10,9,7')throw Error('Horner census');
```
