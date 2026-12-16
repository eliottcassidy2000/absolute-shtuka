# Exact single-carry holes in the original Lean coefficient gate

The [source crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/098eb48c96907d738a9b58412f96b7ba06370320/sources/bombieri-lang-lean-size-marked-toric-carry-gates.md) distinguishes the total integer coefficient-mass gate from the individually algebraic gate, and proves a sharp outer endpoint for one carry. Here is the exact interior classification when no fiber can have three monomials.

Set H=2^g. For X=t and Y=C t^D, with positive integer C and g/2<D≤g, the coefficient gate detects a nonzero relation **if and only if C belongs to the multiplication table of 1,…,H−1**. Irrational coefficients add no values of C. For g=3 and either D=2 or D=3, exactly 25 integers in [1,49] are admitted:
`1,2,3,4,5,6,7,8,9,10,12,14,15,16,18,20,21,24,25,28,30,35,36,42,49`.
In particular 40, 45 and 48 all fail even though their prime factors are small and they lie below the sharp endpoint 49.

## Reduction to two coefficients

The [integer size predicate](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M51105.lean#L19-L26) applies to a single coefficient via [M48547](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M48547.lean#L15-L16); [M33179](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33179.lean#L18-L19) requires this separately of every coefficient, as well as the total degree limit. For a nonzero admissible coefficient, remove initial powers of the variable from an integer annihilator. The resulting constant and leading terms are nonzero, so their absolute values are each at most H−1. Gauss's lemma makes the same true for the primitive minimal polynomial: each of its two endpoint coefficients divides the corresponding coefficient of the annihilator. This argument does not assume that the minimal polynomial itself passes the mass limit.

A fiber is defined by i+Dj for monomials X^iY^j. A pair with j separated by k has one exponent i≥kD, so k≤floor(g/D). Here each nonempty fiber therefore has at most two terms, and any nonzero vanishing fiber gives a ratio of nonzero admissible coefficients equal to C up to sign.

## The irrational ratio cannot fill an integer hole

Let α=Cβ with α,β individually admissible and nonzero. Changing a sign preserves admissibility. If the common degree r=[Q(β):Q] is at least two, take absolute field norms:
[
 C^r=rac{|P_α(0)|,|operatorname{lc}(P_β)|}{|operatorname{lc}(P_α)|,|P_β(0)|}le (H-1)^2.
]
Hence C≤H−1, where the rational coefficients C and 1 already work.

If both are rational, write them in positive lowest terms a/b and c/d after taking absolute values. A rational admissible number has numerator and denominator at most H−1, by the same endpoint lemma. Since C=ad/(bc) is integral, coprimality gives c|a and b|d. Thus C=(a/c)(d/b), the product of two integers at most H−1. Conversely if C=uv with u,v≤H−1, the relation Y/v−uX^D is admissible: the two coefficients have linear defining polynomials of mass at most H. This proves the whole interval classification.

The result does not classify the multi-term regime g≥2D or the full generic-tuple closure on arbitrary tuples. It is exact for the original predicates in this binomial regime.

```js
function table(H){return [...new Set(Array.from({length:H-1},(_,i)=>Array.from({length:H-1},(_,j)=>(i+1)*(j+1))).flat())].sort((a,b)=>a-b);}
const S=table(8);
if(S.join()!=="1,2,3,4,5,6,7,8,9,10,12,14,15,16,18,20,21,24,25,28,30,35,36,42,49")throw Error("size-three products");
for(const H of [4,8,16,32]){
 const Q=new Set;
 for(let a=1;a<H;a++)for(let b=1;a+b<=H;b++)
 for(let c=1;c<H;c++)for(let d=1;c+d<=H;d++)if(a*d%(b*c)===0)Q.add(a*d/(b*c));
 if([...Q].sort((a,b)=>a-b).join()!==table(H).join())throw Error("rational ratio");
}
```
