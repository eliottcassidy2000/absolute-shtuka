# Crossing Witt coalitions: exact periods and an all-prime quasipolynomial test

The [base-two polynomial theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ac7b454a2f45fa3c6a14f6330a7af659d3a4e19a/sources/effective-ridout-witt-prime-polynomial-from-base-two.md) covers laminar strict integer coalition cutoffs. Crossing coalitions can have a genuine period **even when every right-hand side is grid-aligned**. More generally fixed rational oblique cutoffs give an effectively computable eventual quasipolynomial in the base; they still admit a finite exact all-prime gate test, now by residue class.

## A determinant period with no fractional facet offsets

Use depth two (weights 1,p), d+1 marked slots and a slack slot, exact total 2p, d≥2. For every marked slot i require the sum of the *other* d marked slots to be <p. These sets cross. In normalized weight coordinates the simultaneous marked cuts have matrix J−I of determinant magnitude d. Every individual marked weight t_i is <p since it appears in some cut, so each has one representation. Put S=Σt_i. The slack has 3 choices at S=0, 2 for 1≤S≤p, and 1 for p<S≤(d+1)(p−1)/d<2p. At S≤p−1 the cuts impose no further condition. At S=p+j≥p they are exactly t_i≥j+1. Therefore
```
R_d(p) = 2 binom(p+d,d+1)+1 + 2 binom(p−1,d) + H_d(p),
H_d(p) = Σ_(j≥1) binom(p−d j−1,d),
```
where the combinatorial binomial is zero if the upper entry is below d. The generating function of H_d is
```
z^(2d+1) / ((1−z)^(d+1)(1−z^d)).
```
It has a genuine pole at every nontrivial d-th root of unity. Thus the minimal eventual period is d, not a proof artifact; the non-polynomial part is bounded because these poles are simple. The first-order lattice facet formula quite correctly gives no off-grid phase here: the period comes from intersections, not from the individual facets.

For d=3 (four marked slots and one slack), direct differencing gives
```
72 H_3(p) = p⁴−14p³+67p²−126p+72 + 8·[p≡2 mod 3]     (p≥1).
```
Check p=1,2,3 and subtract the formula at p from that at p+3 to recover 72 binom(p−1,3). This also proves there is no ordinary polynomial agreeing with the count even on all sufficiently large primes: there are infinitely many primes in each of the two nonzero classes mod 3. A constant correction of 1/9 to the rational polynomial is a perfectly integral count after summing; it must not be discarded before extrapolation.

## General finite compiler with crossing cuts

Fix all structural parameters (m, r, e, finitely many rational cuts); only the integer base p≥2 varies. After clearing each cut's denominators, its form is L_j(t)<b_j p^r with integral row L_j on the slot weights t and integer b_j. Include the full total row separately. Split each exponent of weight p^ℓ into a quotient at p^(r−ℓ) and r−ℓ base-p digits. The coarse quotients range over a finite set independent of p since their sum is at most e. No digits are needed for the top weight.

At each digit column h<r let U_(j,h) be the fixed signed linear combination of the digits in row j. Set c_(j,0)=0 and use
```
U_(j,h)+c_(j,h) = p c_(j,h+1)+a_(j,h),   0≤a_(j,h)<p.
```
Let B_j be any integer bound on the sum of absolute coefficients of a row in one column. By induction all carries lie in [−B_j,B_j]: if the current carry is in that range, the numerator lies in [−B_j p,B_j p]. The strict cut is exactly L_j(Q)+c_(j,r)≤b_j−1, since the normalized output remainder is in [0,p^r−1]. For the total row require coarse total plus final carry e and every output digit zero. Each assignment of original exponents has a unique coarse/digit/carry record, so summing carries does not duplicate addresses.

Now freeze all coarse quotients and every carry, and leave only digit coordinates and the single parameter p. The digit bounds and residual equations are affine-linear with fixed integer coefficients, because every multiplier of p was frozen. The system is a rational polyhedron and has finite fiber at each p. Equivalently it is a Presburger counting problem with one parameter, so the [Woods counting theorem](https://arxiv.org/abs/1211.0020) gives an effective eventual quasipolynomial (or project its rational generating function onto p). Summing the finite bank gives the same for the count. Degree is at most m r(r+1)/2−r: with the total carry fixed, one original digit per column is determined by the rest. Thus one must retain the period, but there is no unbounded search in the base after the compiler has returned it.

To decide the strict uniform test A_p−D R_p>0 for a fixed integer dimension D, form its constituent polynomials on a common eventual period M. Check the finite start and all prime divisors of M as appropriate; a nonunit residue contains no other primes. In each unit class, a zero polynomial or negative leading coefficient gives failure by Dirichlet. For a positive leading coefficient, a root bound gives a finite test in that class beyond which the sign is positive. This is a finite gate test, not a claim that the global geometric comparison permits arbitrary cuts.

The transferable information is the shared carry, not a per-slot marginal. Compare the [Gilbreath addressed first-hit audit](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fold-right-edge-preimages-and-addressed-bit-audits.md): an endpoint match does not determine its coupled tape. Here the companion warning is that aligned facets do not imply integral intersections.

```js
function C(n,k){if(n<k)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function R(p,d){let x=2n*C(p+d,d+1)+1n;for(let j=0;d*j+d+1<=p;j++)x+=(j===0?2n:1n)*C(p-d*j-1,d);return x;}
function brute(p,d){let x=0n;
 function visit(ts,S){
  if(ts.length===d+1){
   if(ts.some(t=>S-t>=p))return;
   x+=BigInt(1+Math.floor((2*p-S)/p));return;
  }
  for(let t=0;t<p;t++)visit([...ts,t],S+t);
 }
 visit([],0);return x;
}
for(let d=2;d<=5;d++)for(let p=2;p<=8;p++)if(R(p,d)!==brute(p,d))throw Error("fixture");
for(let p=2;p<=100;p++){
 const P=BigInt(p),q=P**4n-14n*P**3n+67n*P**2n-126n*P+72n+BigInt(p%3===2?8:0);
 if(72n*(R(p,3)-2n*C(p+3,4)-1n-2n*C(p-1,3))!==q)throw Error("period three");
}
```
