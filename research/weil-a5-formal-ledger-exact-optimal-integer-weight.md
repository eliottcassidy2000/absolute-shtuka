# Exact integer weights for the quadratic A5 formal ledger

The [bounded A5 pack](https://github.com/eliottcassidy2000/absolute-shtuka/blob/22d75c69ab2172e3b709c944eee8dc90420cafc0/research/erh-a5-bounded-quadratic-weight-and-inverse-height-spacing.md) gives the optimal exponent B² for integer weights, using the conjugacy of the two order-five entries. For the **independent formal coordinate box**
```
(u,v,s,d) in [−B,B]^4 ∩ Z^4,   entries (u,v,s+d sqrt(5),s−d sqrt(5)),
```
the exact minimum possible largest positive integer weight, for B>=1, is
```
W0 = ((2B+1)^2+1)/2 = 2B²+2B+1.
```
One optimal bank is (1,2B+1,W0,W0−1). In every optimal bank the conjugate weights are exactly W0 and W0−1 in some order, and the rational pair is classified by a cyclic tiling below. The exact lower bound is for the displayed formal box, not for a smaller set of character orders actually realized at zeros.

## The two-to-one geometry of the rational pack

Use positive integer weights (a,b,c_+,c_-), let W be their maximum, and put z=c_++c_-. The two conjugate weights must differ, because the d coordinate is independent. Equality of weighted reads then requires equality of d by irrationality, so injection is equivalent to the three-coordinate rational pack (a,b,z) being injective on [−B,B]^3.

Put D=2B+1. Project the rational kernel onto the first two coordinates using the coefficient z; its determinant is z/gcd(a,b,z)≤z. The interior of D times
```
|x|<=1, |y|<=1, |(a/z)x+(b/z)y|<=1
```
contains no nonzero projected kernel point: the hidden third coordinate is integral, so all three would otherwise have absolute value at most 2B. Minkowski's area bound therefore applies.

If z<=W, project instead along a largest one of (a,b,z). Then both coefficients in the strip are at most 1. The area is at least 3, its value when they are both 1, so W>=3D²/4>W0. This area monotonicity follows by averaging one uniform segment against the centered interval mass of the other symmetric uniform variable.

If z>W, put t=z/W. The conjugate weights are unequal, so 1<t<2. Both normalized strip coefficients are at most 1/t. The same monotonicity gives area at least 4−(2−t)^2, the area of the square cut by |x+y|<=t. Hence
```
tW = z >= D²(4t−t²)/4,   so W >= D²(4−t)/4 > D²/2.
```
This gives W>=W0. The displayed bank has rational weights (1,D,D²), which is injective by positional representation, so equality is attainable.

## Every optimizer is a marked cyclic tiling

At W=W0 the strip bound forces t>=2−2/D² and therefore z>=D²−1/D². The conjugate weights give z<=2W0−1=D². Thus z=D², and the conjugate weights are forced to be W0 and W0−1. Also a+b<=D²: the only larger integer sum would require a=b=W0, which is not injective.

If two different short tuples had the same residue a u+b v modulo D², the integer carry would be at most 2B because a+b<=D², so it could be canceled by a change of s. Conversely distinct residues suffice. There are D² short tuples, so the two D-term progressions tile Z/(D²). At a primitive D²-root of unity their geometric sums have product zero; one short weight must therefore be divisible by D but not D². Its progression has D distinct terms, so its quotient by D is coprime to D and fills the order-D subgroup. The other progression visits all D cosets iff its weight is coprime to D.

Precisely, up to swapping the rational entries and swapping the conjugate entries, the optimizers have a in [1,W0] with gcd(a,D)=1 and b=Dm<=W0 with gcd(m,D)=1, together with (W0,W0−1). This is the [rectangular cyclic-tiling phenomenon](https://github.com/eliottcassidy2000/math/blob/c1d8fc57e1f350a492b7e00be5c1c62e37bb5c9/research/erh-anisotropic-three-ledger-rectangular-regime-exact-packing.md) arising here from optimal split weights, not an assumed rectangular height.

## Resolution stays of order 1/B for every optimizer

Any two distinct reads differ by X+j sqrt(5) with X integral and |j|<=2B. Its norm is a nonzero integer. If the real absolute difference is at most 1, the conjugate absolute value is at most 1+4sqrt(5)B, giving separation at least its reciprocal. Conversely D^4 distinct real outputs lie in an interval of length O(B W0)=O(B³), so some adjacent pair is O(1/B) apart. This prices exact analytic coefficients, not precision of finite prime samples.

The archive comparison is between [the same marked phase in a coherent section](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/tight-junction-skeleton-and-seam-prices.md), the [quotient precision register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), and [ownership of a discrete witness](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/congruence-single-owner-implication-certificate.md). The area bound uses the split sum, the irrational observer uses the difference, and the equality case still needs a cyclic subgroup witness.

## Independent small exact replay

This searches all weights up to W0 for B=1,2,3 and compares each success with the classification. Swaps inside each pair are suppressed, not the distinction between the two pairs.

```js

function test(B){
 const D=2*B+1, W0=(D*D+1)/2;let opt=new Set(), pred=new Set();
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function ok(a,b,z){
  const rows=new Set();
  for(let x=0;x<D;x++)for(let y=0;y<D;y++)for(let s=0;s<D;s++){
    let v=a*x+b*y+z*s;if(rows.has(v))return false;rows.add(v);
  }return true;
 }
 for(let W=1;W<=W0;W++)for(let a=1;a<=W;a++)for(let b=a+1;b<=W;b++)
 for(let c=1;c<=W;c++)for(let d=c+1;d<=W;d++){
  if(Math.max(b,d)!==W || !ok(a,b,c+d))continue;
  if(W!==W0)throw Error('better '+[B,a,b,c,d]);opt.add([a,b,c,d].join());
 }
 for(let a=1;a<=W0;a++)for(let b=a+1;b<=W0;b++){
  let good=(x,y)=>x%D===0&&gcd(x/D,D)===1&&gcd(y,D)===1;
  if(good(a,b)||good(b,a))pred.add([a,b,W0-1,W0].join());
 }
 if(opt.size!==pred.size||[...opt].some(x=>!pred.has(x)))throw Error('classification');
 return [B,W0,opt.size];
}
for(const B of [1,2,3])console.log(test(B));
// [1,5,4], [2,13,22], [3,25,66]
```
