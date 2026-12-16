# Repairing an octavic power obstruction requires even relative ramification

Extend the [simultaneous rational-unit power ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/586610392b57be1cf1314f044b90a6be2cc50467/sources/gauss-octavic-simultaneous-rational-unit-power-ladder.md) from the minimal dyadic carrier E to larger finite local extensions L. The three ratios are the two within-pair ratios X⁴, Y⁴ and one cross ratio C=−2Y²/(W²X²); at each test we allow a separate rational 2-adic unit multiplier. For the first two even β classes, repairing the first failed test has **minimal relative degree two and necessarily even relative ramification index**. It is achieved by a totally ramified quadratic extension, with unit multipliers all equal to 1. So no enlargement of the residue field can repair either test on its own.

This is a local statement about the first failed powers and the named carrier. The final section proves the same even-ramification requirement for the remaining β≡0 mod 8 class; its degree minimum is still open here. None of this gives a global rational unit lift or supplies comparisons across primes.

## β≡2 mod 4: a square requires a missing ramified squareclass

Here E/Q₂ is the degree-eight D₄ extension, with e=4 and f=2, from the [even-address splitting calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c03c7b58e6c7599944f76f15be59fb1f2caeb32f/sources/gauss-octavic-even-rational-dyadic-splitting-units.md). Its three quadratic subfields have rational classes −1, 5 and −5, all of even valuation. Both within-pair ratios already are squares. Since C=−2(Y/(WX))², repairing the cross ratio with a rational unit r forces L to contain sqrt(−2/r). That rational quadratic field has odd valuation squareclass, so it is disjoint from E over Q₂. The compositum has Galois group D₄×C₂. Its maximal unramified quotient is cyclic, and must have order at most two because the abelianization has exponent two. Consequently the compositum still has f=2 and is totally ramified quadratic over E. Every repair field contains it, so its relative ramification is even. Choosing r=1 gives the sharp extension E(sqrt(−2)).

## β≡4 mod 8: the cross ratio veto survives all odd relative ramification

Here E=Q₂(ζ₈). Use the reciprocal choice in [Euler's cross-pair calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6916271fbf0949111bb62cf7d7568f86ebaec9fe/sources/octavic-even-return-cross-pair-fourth-power-veto.md), giving a square root V of C with v_E(V−1)=3 and v_E(C−1)=6 for v_E(2)=4. Changing either reciprocal choice multiplies C by a fourth power, so it does not affect the test. X⁴ and Y⁴ are already fourth powers. Adjoining sqrt(V) suffices for C itself, hence gives a repair of degree at most two.

Suppose an extension L with relative ramification j odd repairs C/r=u⁴ for a rational unit r. Set v_L(2)=4j and π=ζ₈−1, so v_L(π)=j and π⁴/2 reduces to 1. Reduction of u⁴ gives 1, so u has residue 1. For s=v_L(u−1), the binomial expansion gives
```
v_L(u⁴−1) = 4s  if 0<s<2j;
v_L(u⁴−1) ≥ 8j  if s≥2j.
```
The first equality is strict dominance of the fourth-power term over the terms with coefficients 4,6,4. If r≡1 mod 4, then v_L(C/r−1)=6j. That cannot be ≥8j or divisible by four, since j is odd.

If r≡3 mod 4, the target has depth 4j and leading residue 1 after division by π⁴: C≡1 at deeper level 6j and (r−1)/2 has residue 1. Hence s=j and the residue of (u−1)/π has fourth power 1. Over any characteristic-two residue field this residue is 1, so u/ζ₈ lies strictly deeper than j. Its fourth power is C/(−r), again of depth 6j, impossible by the previous valuation argument. There is no assumption on the residue degree of L.

Thus any repair has even j, while adjoining sqrt(V) is a repair of degree at most two. It follows that the explicit quadratic is totally ramified and is minimal.

The shared [marked companion lattice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0968ef3ce0839dda9548ea847d223c5ca333ce70/sources/octavic-one-marked-quartic-order-two-operators.md) and the height chart retain different operations; adjoining an unramified splitting digit can restore a residue mark, but cannot supply the ramification needed by these power tests. Compare [the direct height estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/819dba41b0a5d5ad71bc5c2db6b2c1402c4dc8a3/sources/weil-octavic-box-four-direct-tuple-and-joint-radical-height.md), which does not distinguish either obstruction.

## The eighth-power obstruction also survives all odd relative ramification

When β≡0 mod 8 the first failure is at eighth powers. In fact one within-pair ratio X⁴ alone already forces **even** relative ramification to repair it, even with arbitrary rational unit multipliers. The degree minimum for the whole tuple in this class is not determined here; it is at most eight, by adjoining square roots of the three marked rational-unit-normalized fourth roots supplied by the ladder.

Put Q=X⁴; the identity in the ladder gives v_E(Q+1)=10. Suppose Q/r=u⁸ over L with odd relative ramification j. As above v_L(π)=j and v_L(2)=4j. Let s=v_L(u−1)>0. If s<j, three successive squarings give depth 8s. If j<s<2j, the depths are 2s,4s,4s+4j. If s≥2j, the final depth is at least 12j. At s=j, write α for the leading residue of (u−1)/π. The coefficient of (u⁸−1)/π⁸ in the residue field is α⁸+α⁴. This follows from the unique lowest term in the fourth power, followed by one critical squaring with 2/π⁴ of residue 1.

* For r≡1 mod 4, the target depth is 4j, which would require s=j/2, impossible.
* For r≡7 mod 8, the target depth is 10j. At s=j, the leading coefficient must vanish, giving α=1. Divide u by ζ₈ without changing u⁸, increasing s above j. The depth would now require s=3j/2, again impossible.
* For r≡3 mod 8, the target depth is 8j, so s=j and α²+α+1=0. Hensel gives a root ω of that same polynomial in L with residue α, and u₀=1+ωπ agrees with u through valuation j. The exact residue calculation below gives v_L(Q/r−u₀⁸)=11j. Since u/u₀∈U_(j+1), its eighth power could reach this depth only for s=7j/4, impossible.

For the last calculation only β mod16 matters. The [ladder's transport proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/586610392b57be1cf1314f044b90a6be2cc50467/sources/gauss-octavic-simultaneous-rational-unit-power-ladder.md) matches X through valuation 10 to a root at β=0 or 8, which more than fixes X⁴ modulo U₁₂. Work first over E(ω), where the valuation of a+bω is min(v_E(a),v_E(b)) since ω generates the unramified quadratic. On both reciprocal sheets and both β seeds, Q−r(1+ωπ)⁸ has valuation 11 for odd r≡3 mod8 and either root ω. Changing r by 8 changes nothing below valuation 12. Extension to L simply multiplies valuations by j. Here is the exact replay; the original ladder already justifies the chosen polynomial root-precision cutoffs.

```js

const f=[2n,4n,6n,4n],one=[1n,0n,0n,0n],zero=[0n,0n,0n,0n],pi=[0n,1n,0n,0n];const scale=(a,k)=>a.map(x=>x*k),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>add(a,scale(b,-1n));
function mul(a,b){let x=Array(7).fill(0n);for(let i=0;i<4;i++)for(let j=0;j<4;j++)x[i+j]+=a[i]*b[j];
while(x.length>4){const c=x.pop(),i=x.length-4;for(let j=0;j<4;j++)x[i+j]-=c*f[j];}return x;}
function v2(x){if(!x)return Infinity;let k=0;while(x%2n===0n){x/=2n;k++}return k}
const v=a=>Math.min(...a.map((x,i)=>4*v2(x)+i)),sq=a=>mul(a,a),pow4=a=>sq(sq(a));const p=[one];while(p.length<14)p.push(mul(pi,p.at(-1)));
function roots(n,filter){let R=[];for(let j=0;j<1<<n;j++){let x=zero;for(let i=0;i<n;i++)if((j>>i)&1)x=add(x,p[i]);if(filter(x))R.push(x);}return R;}

function multiplyPair([a,b],[c,d]){
 const bd=mul(b,d);
 return [sub(mul(a,c),bd),sub(add(mul(a,d),mul(b,c)),bd)];
}
function eighth(a){for(let i=0;i<3;i++)a=multiplyPair(a,a);return a;}
const G=[eighth([one,pi]),eighth([sub(one,pi),scale(pi,-1n)])];
if(G.some(g=>v(g[1])!==12))throw Error("unramified component");
for(const beta of [0n,8n]){
 const W=roots(14,w=>v(add(sub(sq(w),scale(w,beta)),scale(one,2n)))>=20);
 if(W.length!==2)throw Error("W");
 for(const w of W){
  const V=sub(scale(one,beta),w);
  const X=roots(11,x=>v(add(sub(sq(x),mul(sub(V,scale(one,2n)),x)),one))>=13);
  if(X.length!==2)throw Error("X");
  for(const x of X)for(const g of G)for(const r of [3n,11n])
   if(Math.min(v(sub(pow4(x),scale(g[0],r))),v(g[1]))!==11)throw Error("contact");
 }
}
```
