# Three of the five size-five Lean carry holes are rigorously closed

The [size-four closure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa91b560320b004ab9417dc6ace7556b19c30fd1/sources/bombieri-lang-multiterm-carry-size-four-exact-spectrum.md) leaves five isolated integer multipliers at size five after the general filters. Three more are impossible: **385, 429, 455**. The only remaining candidates from that census are **245 and 363**. This uses exact rational Horner states but does not assume in advance that the coefficients are rational.

Let M=31 and δ=M/(C−1). In any equal-exponent block that vanishes, a nonterminal Horner residual has magnitude strictly below δ in every complex embedding, because the remaining digits have modulus at most M and form a finite geometric tail. For each of these C, δ<1/√M. The leading coefficient is therefore rational: otherwise the product of its conjugates times the leading coefficient of its primitive minimal polynomial (bounded by M) would have modulus less than one, contradicting the nonzero integral constant. Its sign may be fixed positive.

At a rational residual n/q, all conjugates of the next digit have magnitude at least |Cn/q|−δ. If this is greater than √M, the same minimal-polynomial endpoint argument now in the opposite direction forces the digit to be rational. Indeed the constant magnitude would exceed M for degree ≥2. The admitting rational digits are exactly the reduced a/b with |a|+b≤32, plus zero. The replay checks the strict lower inequality on **every reachable nonzero residual** for these three multipliers, not merely one trajectory. Then it tries all rational digits and retains only the new residuals of magnitude <δ, or a zero ending. The degree-five gate gives at most five further digits after the leading one (even at D=1), and no zero ending occurs. For 429 the frontier dies immediately. For 385 and 455 it persists, but never reaches zero. For the remaining two candidates this test is insufficient because it reaches states where an irrational digit has not been ruled out.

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
   if(lo<=0n||lo*lo<=M*den*den)throw Error('next digit could be irrational '+[C0,i,n,q]);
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
for(const [C,want] of [[385,[22,3,3,2,2,2]],[429,[19,0]],[455,[17,2,2,2,2,2]]])
 if(test(C,5).join()!==want.join())throw Error('state count');
```
