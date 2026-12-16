# Discriminant rigidity excludes multiplier 363 at Lean size five

The [certified Horner audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7a93f4af7aeb4fc15466287995f7915bf9165ba2/sources/bombieri-lang-size-five-certified-rational-horner-closed-holes.md) leaves 245 and 363 after closing the other size-five holes. An extra discriminator closes **363**, leaving only **245** in the full size-five isolated integer spectrum (before any separate degree-specific exclusions).

If the current residual n/q is rational, all conjugates of the next nonterminal coefficient lie in the disk centered at −C n/q with radius δ=M/(C−1), M=31. In particular the difference of any two conjugates has modulus at most 2δ. If its primitive minimal polynomial has degree d≥2 and leading magnitude a≤M, its nonzero integer discriminant has modulus at most
```
a^(2d−2) (2δ)^(d(d−1)).
```
A bound strictly below one is impossible. The disc also puts each conjugate at least |Cn/q|−δ from zero when this quantity is positive. Hence, by the constant coefficient bound, a (|Cn/q|−δ)^d≤M. Combining these **at the same candidate d and leading a** excludes every irrational coefficient from every nonterminal state at C=363. A terminal digit equals the negative of the rational residual times C, so is automatically rational. This sharpens the earlier magnitude-only test without assuming a height bound for the whole minimal polynomial.

Run the exact rational digits as before, checking the two inequalities before proceeding. The six frontiers have sizes 23, 9, 9, 10, 9, 7, but no zero ever occurs. The final frontier is discarded by the total degree g=5. This applies to D=1 as well as every other positive carry degree allowed by the gate.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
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
    if(ok){if(i!==g-2)throw Error('too early');throw Error('unresolved branch');}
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
if(test(363,5).join()!=='23,9,9,10,9,7')throw Error('frontier');
```
