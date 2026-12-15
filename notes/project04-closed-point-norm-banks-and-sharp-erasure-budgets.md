# Small-field norm banks from distinct closed points

The [shared norm criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/abf993a2ebf3ceb9f08ddf8c2c7e0fc4f185ee43/notes/project04-shared-norm-rank-cover-for-comparison-fields.md) obtains simultaneous full rank by avoiding a product of determinant zeros. Its sufficient field-size estimate counts all tuples of selected factors and can grow exponentially in the number of reports. Distinct **closed points on the projective line** remove that dependence and also give sharp protection against erased norm reports. This is a local alternative observer motivated by the [original Project 04 coefficient descent](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M93769.lean#L123-L136), not a replacement for all scalar extensions or a new Lean build.

## Exact construction and budget

Suppose the reports have degrees a_i≥1, and there are at least as many distinct closed points of each degree a as reports of that degree. For a≥2 this inventory is the number of monic irreducibles of degree a, (1/a)Σ_(d|a) μ(d)q^(a/d); at a=1 the projective line offers q+1 points. There is no separate lower bound on q. Assign each report its own closed point of degree a_i. Use rank r as the dimension of the coefficient vector of one homogeneous binary form F of degree r−1. At a point with coordinate θ_i∈F_(q^a_i), return the norm of F(θ_i,1); the rational point at infinity returns F(1,0). Norms are those of linear forms in the input coefficients, with base-field polynomial coefficients.

In comparison degree b, set d_i(b)=a_i/gcd(a_i,b). A zero report forces F to vanish on **at least one entire relative Frobenius orbit** of d_i(b) geometric points above its assigned closed point. Distinct assigned points have disjoint orbits even after scalar extension. If a report set J is all zero, its chosen disjoint orbits contain at least Σ_(i∈J)d_i(b) distinct zeros. A nonzero binary form of degree r−1 has at most r−1 projective zeros. Therefore after any s marked erasures the bank detects the origin whenever, for every allowed comparison degree b,
```
r ≤ Σ_i d_i(b) − the sum of the s largest d_i(b).
```
For s beyond the inventory use the empty surviving sum. This is optimal **among all such norm equations with the prescribed degrees**, not only this construction: for any surviving J choose one factor from each norm; their common vanishing takes at most Σ_(i∈J)d_i(b) homogeneous linear conditions over the comparison field, and if r is larger there is a nonzero solution. This also explains why protecting against erasures after returning the norms is not the same as correcting erroneous norm values.

In fact on this bank the largest possible total number of zero reports of a nonzero input is exactly the largest |J| with Σ_(i∈J)d_i(b)≤r−1. The converse to the root bound constructs F by multiplying the binary irreducible factors for one chosen orbit from each point in J and padding up to degree r−1 with any nonzero form. This retains the names of the zero reports, not just their count. Unrestrictedly many linear reports can also be handled by assigning them private coordinates and applying the point construction to the nonlinear reports; the exact weighted erasure statement above is for the point inventory, without claiming that extension for arbitrary erasures on the private coordinates.

## Binary example and comparison geometry

Over F₂, six reports with degrees (2,3,3,4,4,4) can use all six indicated closed places. On the comparison fields of degrees 2,3,4 the totals are (13,16,10). The exact simultaneous rank is therefore 10, or 7 when one report may be erased, attained by the same closed points with a shorter input polynomial. No determinant avoidance on a large field is needed. The six bitmasks below are explicit irreducibles, so the only source of independence is disjointness of the points and the degree bound.

```js
function deg(x){return 31-Math.clz32(x);}
function rem(f,d){while(f&&deg(f)>=deg(d))f^=d<<(deg(f)-deg(d));return f;}
const polys=[7,11,13,19,25,31],gcd=(a,b)=>b?gcd(b,a%b):a;
for(const f of polys)for(let j=2;deg(j)*2<=deg(f);j++)if(!rem(f,j))throw Error('reducible');
const caps=[2,3,4].map(b=>{
 const d=polys.map(f=>deg(f)/gcd(deg(f),b)).sort((x,y)=>y-x);
 return [d.reduce((a,x)=>a+x),d.slice(1).reduce((a,x)=>a+x)];
});
if(JSON.stringify(caps)!=="[[13,10],[16,12],[10,7]]")throw Error("capacity replay");
```

The same proof applies to sections of a line bundle of degree less than the smallest surviving weight on a smooth projective geometrically integral curve, using fiber norms in chosen local trivializations. A line bundle of degree r+g−1 supplies at least r sections by Riemann–Roch, so higher genus may buy closed-point inventory at the price of g more surviving root slots. The projective line is the exact zero-tax case. This is a finite root-count certificate and does not control the heights or the global descent comparison in the original arithmetic task.
