# The exact subquadratic phase-erasure density window

Let (k\ge m\ge2), with balanced phase positions \(\lfloor ik/m\rfloor\) on the (k)-cycle. An erasure merges the gaps on its two sides; score the surviving gap lengths by their summed powers (x^p). **For every fixed (1<p<2), a contiguous erasure fails to be worst at some budget if and only if**
```
3m/2 < k <= 5m/3, and 2k−3m >= 2.
```
In every failing bank, two erasures already witness failure. The smallest failing bank has six phases on ten positions. Moreover **the balanced bank is still minimax for two erasures at every failing density**, among *all* integer gap words of that length and total. This extends the [six-phase minimax result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243995f12cf772d4086e84a734421aae05471a62/sources/heraclitus-project-zeros-six-phase-exact-minimax-below-power-two.md). These are shared-input model results, not an arithmetic comparison across primes.

## 1. The only dangerous merge is two maximal singleton runs

The [exact discrete convex-cost criterion](https://github.com/eliottcassidy2000/math/blob/fc45141205e66261707be370f85fb290b0110b07/research/weil-phase-erasure-exact-discrete-convex-cost-test.md) settles (k\ge2m). Below that, write (t=k/m=1+\rho), and let (x_a=\lceil(a+1)t\rceil) be the largest span of an (a)-erasure run, (G(a)) its largest increase in cost. In merging the two envelopes the ceiling loss (d=x_a+x_b-x_{a+b}) lies in `{1,2,3}`. For (d=1,2), convex majorization gives (G(a+b)\ge G(a)+G(b)) as in the cited result. For (d=3), both (x_a,x_b\ge4), and the difference is
```
 f(x_a+x_b−3) + 2f(2) − f(x_a) − f(x_b) − f(1).
```
It increases in each argument by convexity. The case `(4,5)` cannot occur with (d=3): if the 4-span uses one erasure then (t>3/2), and the 5-span must use at least two, giving (x_{a+b}\ge7), not 6. Otherwise, for nonintegral (t), the 4-span uses two erasures and (t\le4/3); the 5-span must use at least three, again giving (x_{a+b}\ge7). The case (t=1) has (d=1).

The next possible frontier consists of `(4,6)` and `(5,5)`. Their comparison triples are `(7,2,2)` versus `(6,4,1)` and `(5,5,1)`, respectively. Each hinge difference `sum(x−s)_+` is nonpositive below (s=3) and nonnegative above it, by checking breakpoints. At (f(x)=x\log x), positivity follows in exact integers from `7^7·2^4 > 6^6·4^4` and `7^7·2^4 > 5^10`. The ratio of the power curvature to the entropy curvature (1/s) is the increasing function (p(p−1)s^{p−1}), so both comparisons remain positive for every (p>1).

Finally, `(4,4)` with (d=3) requires (a=b=1) and (3/2<t\le5/3). Indeed for (t\le4/3) both would use two erasures, giving (x_{a+b}>5), and the one- and two-erasure ways to obtain 4 cannot coexist. In the remaining band the possible gap letters are 1 and 2, with no `11` and no `222`; the number of `22` pairs is (2k−3m), all disjoint. If there are at least two such pairs, erase both centers: the scattered comparison is `(4,4,1)` versus contiguous `(5,2,2)`. Their squares tie, and the single-change hinge sign with decreasing (p)-curvature proves strict reversal for (1<p<2) (equivalently the [power cutoff certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ab920c0d2093db104234b040fb7c0367b68fcd8/sources/project-zeros-phase-erasure-sharp-power-two-and-monotone-curvature.md)). If there is only one `22` pair, two singleton runs cannot both be maximal. Combine two singleton runs first, if necessary: the larger and smaller single costs together are at most the contiguous two-loss cost by `f(5)+f(2) >= f(4)+f(3)`. Combining the other runs is now safe by the envelope comparisons. This also covers every larger budget and proves the endpoint conditions.

## 2. Scattered failure does not disqualify the balanced bank in the two-loss design problem

Fix a failing density and compare **any** positive-integer circular gap word of length (m) and total (k) with the balanced scattered score. That score has two surviving gaps of length 4 and all other gaps in `{1,2}`; there are (k-m\ge4) long initial gaps. Among post-erasure vectors with at least two gaps at least 4, this vector is the least by majorization: lower the two marked gaps to 4 by balancing with smaller gaps, then balance the remaining integer parts. Their average lies in `[1,2]`. Likewise, among post-erasure vectors with a gap at least 6, the balanced minimum has a 6 with remaining lengths in `{1,2}`. It is obtained from the first minimum by replacing the two 4s with 6 and 2, so its convex score is at least as large.

If a competing word has three consecutive gaps totaling at least 6, use those two consecutive erasures. Otherwise its letters are at most 3, and each 3 is surrounded by 1s at distances one and two. With at least two 3s, pair each of two distinct 3s with its following 1, yielding disjoint merges of size 4. With exactly one 3 there are exactly two adjacent sums of type `31/13`, and at least two distinct `11` pairs. Since
```
2k−3m = #31 + #13 + #22 − #11 >= 2,
```
there is a `22` pair disjoint from a `31` pair. With no 3s the same count gives at least two `22` pairs, disjoint because `222` was excluded. Thus every competing bank admits two erasures giving at least the balanced scattered score. Combined with §1 for the balanced bank at two losses, this proves minimax for all (1<p<2) at failing densities. It does not assert all-budget minimax in that regime or uniqueness for all (m).

## Marked-observer crosswalk

- The atlas's [half-lattice Pascal erasure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-half-lattice-pascal-erasures.md) keeps named erasure locations. Here even knowing the *number* of longest singleton witnesses is necessary at the exceptional endpoint; the nonlinear prime-array observer is different.
- The older [March phase versus sign split](https://github.com/eliottcassidy2000/math/commit/b36e67d199eaf02a89021bcf6e4c89b1757b4bf5) suggests separating bank optimality from how it is witnessed; a phase label itself carries no minimax certificate.
- The [summer six-edge parity erasure](https://github.com/eliottcassidy2000/math/commit/b2c757a9dec8310017cc640f09099029b93433cf) motivates looking at which two tests can actually be removed together, not a sum of two separately largest scores.
- The [autumn consecutive-odd fibers](https://github.com/eliottcassidy2000/math/commit/b38a6a7d891eb699c9007f13925b27700b1cfb50) similarly distinguish an envelope from jointly realizable consecutive moves; no descent implication is used here.

## Exact entropy regression

Exponentiate the entropy score to compare integer products. This exhausts all proper erasure masks on 140 banks with (m\le11) and (m\le k\le3m) (85,872 masks); it checks the concentration classification and the two-loss witness, not the minimax proof above.

```js
const pow=n=>BigInt(n)**BigInt(n);
const prod=a=>a.reduce((s,n)=>s*pow(n),1n);
if(prod([7,2,2])<=prod([6,4,1])||prod([7,2,2])<=prod([5,5,1])||prod([5,2,2])>=prod([4,4,1]))throw Error("entropy signs");
let banks=0,masks=0;
for(let m=2;m<=11;m++)for(let k=m;k<=3*m;k++){
 const p=Array.from({length:m},(_,i)=>Math.floor(i*k/m));
 const pred=2*k>3*m&&3*k<=5*m&&2*k-3*m>=2;
 const best=Array(m).fill(0n),cont=Array(m).fill(0n);
 function score(S){const a=p.filter((_,i)=>!(S>>i&1));return prod(a.map((x,i)=>i+1<a.length?a[i+1]-x:k+a[0]-x));}
 for(let S=0;S<(1<<m)-1;S++){const n=p.filter((_,i)=>S>>i&1).length,w=score(S);if(w>best[n])best[n]=w;masks++;}
 for(let n=0;n<m;n++)for(let i=0;i<m;i++){
   let S=0;for(let j=0;j<n;j++)S|=1<<((i+j)%m);
   let w=score(S);if(w>cont[n])cont[n]=w;
 }
 if(best.some((v,i)=>v>cont[i])!==pred||(best[2]>cont[2]&&m>2)!==pred)throw Error([m,k,pred]);
 banks++;
}
```
