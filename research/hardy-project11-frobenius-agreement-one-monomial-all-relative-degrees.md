# The one-monomial Frobenius agreement threshold for every relative degree

This completes [Shannon's prime-degree boundary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/51d1492c326eefcab24aca315605cb356a19e571/research/shannon-project11-witt-nonlinear-frobenius-one-monomial-threshold.md) for full relative Frobenius. Let q have characteristic p and let E>1 be the relative degree of F_(q^E)/F_q. Use any nonempty finite list of Witt coordinates, of any depths and positive digit weights. Write A and B for the source and target grids, M=|B|, so |A|=M^E. Let σ be coordinatewise relative Frobenius and W the weight of the highest reduced source monomial. Require the entire point register to be readable at strict cutoff W, so only that monomial is excluded.

Then the **least number of source points x with r(σx)≠r(x)**, over all set retractions r:A→B, is

| Relative degree E | Minimum disagreements |
|---|---:|
| E=p | 2(p−1)M/p |
| E=p^s, s≥2 | M |
| E has a prime divisor other than p | 0 |

Thus longer wild orbits improve on the prime-degree disagreement count when p>2, even though perfect agreement remains impossible. A tame prime divisor allows perfect agreement already one monomial below full, even when the full relative degree is divisible by p and an additive invariant retraction is unavailable.

## Reduction to an orbit-labeling constraint

On the field grid, the coefficient of the highest reduced monomial of a function is a nonzero constant times the sum of its values, by summing each variable's powers over the source field. The complete target register is the span of the fiber indicators. Consequently the only restriction at this cutoff is that every fiber cardinality must be divisible by p. The fixed source points are exactly B, assigned their own labels. A nonconstant cyclic orbit contributes one disagreement for each change between consecutive labels, i.e. the number of its constant runs. A constant orbit contributes none.

For E=p, the displayed value is Shannon's exact result. Every label needs at least p−1 further occurrences in nonconstant orbits, hence at least (p−1)M/p such orbits, costing two changes each. A star on each group of p labels attains it.

If E=p^s for s≥2, every nonfixed orbit has length divisible by p. Each target label must occur in at least one nonconstant run, to cancel its fixed-point contribution modulo p. Thus at least M disagreements are necessary. Split the labels into groups of p. Give each group one distinct full-length orbit and p consecutive runs, one per label, with run lengths all congruent to p−1 modulo p. This is possible: their first p(p−1) positions fit, and the remaining E−p(p−1) positions are a multiple of p and can be added to any run. There are at least M/p full-length orbits: points not of full period lie in the fixed grid of σ^(E/p), so their number is M^(E/p), and (M^E−M^(E/p))/E≥M/p. For the inequality use M≥p, E−E/p≥2, and M^(E−2)≥2^(E−2)≥E/p for E≥4. Give all unused nonfixed orbits constant labels. This attains M exactly.

If a prime ℓ≠p divides E, the points in the F_(q^ℓ) grid outside B give precisely (M^ℓ−M)/ℓ orbits of length ℓ. Pick v in {1,…,p−1} with ℓv≡−1 mod p. Assign v such whole orbits to each target label. There are enough: if ℓ=2 then p is odd, v=(p−1)/2 and (M−1)/2≥v. For ℓ≥3, M^(ℓ−1)−1≥ℓ(p−1), using M≥p and p^(ℓ−1)−1=(p−1)(1+p+…+p^(ℓ−2)). Now each fiber has an already assigned cardinality divisible by p. The total number of leftover points is divisible by p, so assign every leftover orbit, constantly, to any single label. The assignment is invariant. Its construction uses only orbit divisibility and fixed labels, not vector-space linearity.

## Exact finite check

For one F₁₆→F₂ lane at depth one, Frobenius has relative degree 4 and |B|=2. The replay enumerates all 16,384 retractions, of which 8,192 have even fibers. Their best agreement is 14/16, attained by 208 maps. This is the threshold just below the full register, not the first cutoff at which any given smaller agreement can be reached.

```js
function check(){
 const square=(a)=>{let z=0;for(let j=0;j<4;j++)if(a>>j&1)z^=1<<(2*j);
  for(let j=6;j>=4;j--)if(z>>j&1)z^=19<<(j-4);return z;};
 let min=16,ways=0,seen=0;
 for(let w=0;w<(1<<14);w++){
  const bank=(w<<2)|2, val=i=>bank>>i&1;
  let mass=0,mismatch=0;for(let i=0;i<16;i++){mass+=val(i);mismatch+=val(i)!==val(square(i));}
  if(mass%2)continue;seen++;
  if(mismatch<min){min=mismatch;ways=0;}
  if(mismatch===min)ways++;
 }
 if(seen!==8192||min!==2)throw Error([seen,min]);
 return [seen,min,ways];
}
if(check().join()!=="8192,2,208")throw Error("optimum");
```
