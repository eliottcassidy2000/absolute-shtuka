# Clustered Project 03 sampling: the recurrence clock and sharp relocation of noisy times

Normalize the distinct root units by their common residue lift, so x_i≡1 mod p; at time n this only multiplies the known sample by a unit. Work in the integral recurrence algebra R=Z_p[X]/∏(X−x_i), with U=X−1 and s≥2 roots. The time-n row in the initial-sample coordinates is the coefficient vector of X^n in the basis 1,X,…,X^(s−1). Its period modulo p^m need not be a period of the root evaluations viewed without this integral frame.

**Stable relocation of the optimal odd-prime bank.** If s=p+1 and p is odd, replace each of Neményi's first p+3 times by any distinct nonnegative time in the same residue mod p². The bank still corrects one wrong value, or two erased values, at exactly the clean coefficient precision. Matching only mod p can already break noiseless recovery, so p² is the smallest p-power giving this universal relocation guarantee. This is not a requirement on every optimal bank, only a sharp rule for independent relocation of the consecutive one.

## Exact recurrence periods

Put a=floor(log_p(s−1)). For m≥1 the order of X in R modulo p^m is p^(m+a), except possibly at (p,s)=(2,2). To normalize and explicitly handle the exceptional case, divide all roots by the first unit. The normalized roots are then 1,b with b odd. The order is 2^max(1,m+1−v₂(b+1)); use order 2 at b=−1.

To prove the general law, note that the U^i coefficient of the remainder of U^j is a multiple of p^(j−i) for j≥s, by the monic recurrence with U-roots in pZ_p. For 1≤j≤p^h one has v_p binom(p^h,j)=h−v_p(j), from binom(p^h,j)=p^h binom(p^h−1,j−1)/j and the latter binomial being a unit. With h=m+a, terms with j<s in (1+U)^(p^h)−1 are divisible by p^m. Terms with j≥s receive the extra j−i factors; indeed floor(log_p j)≤a+j−(s−1). This proves the upper bound and makes the order a p-power.

For h=m+a−1, inspect the U^(p^a) coefficient. The direct term has valuation m−1. Every remainder term from j≥s has valuation at least m, since for j>p^a, floor(log_p j)≤a+j−p^a−1. The only instance where this argument may fail is p=2,a=0, which is the two-root case. Thus the preceding p-power is not a period. For the exceptional normalized roots, X^n=1+((b^n−1)/(b−1))U, where the coefficient is odd for odd n, and for even n has valuation v₂(n)+v₂(b+1)−1 by elementary 2-adic factorization. When b=−1 all even coefficients vanish.

In particular at s=p+1 the one-step change at the preceding rung is especially simple:
```
X^(p^m) = 1 + p^(m−1) U^p  (mod p^m).
```
The proof just given applies to every coordinate: for j>p only U^p could require the refined bound, and j=p is the sole direct term of valuation m−1. Its divided binomial coefficient is 1 mod p.

## Why the bank survives p² moves although the two-digit clock is p³

Let V be the initial square Vandermonde sample matrix, D its maximum inverse denominator depth, and Z=p^D V^(-1). Take any p+1 retained samples of the consecutive p+3, and let F be their recurrence row matrix. The [replacement-column analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md) gives two separate facts:
```
p F^(-1) is integral       and       Z F^(-1) is integral.
```
The first follows from the at-most-one p in each individually rescaled unknown, or the one-digit exceptional determinant; the second is the output/cofactor cancellation in that analysis. Also a row of Z modulo p is a nonzero scalar times the coefficient row ℓ of U^p, since every scaled Lagrange numerator reduces to a multiple of X^p−1 and at least one denominator has depth D. Hence ℓ F^(-1) is integral: substitute the corresponding row of Z, with an error in p times the row module.

Moving each retained time by a nonnegative multiple of p² changes F to F'=F+p vℓ+p² E, with integral v,E, by the rung identity at m=2 and because X^n U^p≡U^p mod p. (The original times 0,…,p+2 are each their smallest allowed nonnegative representative for odd p.) It follows that F'F^(-1) lies in I+p Mat over Z_p, and is therefore invertible integrally. Thus Z(F')^(-1) remains integral. Any two erasures leave such a system, so the usual distance-three argument also corrects one wrong value. The preservation is at the actual coefficient target, not just at the rank of the recurrence rows.

For the smaller modulus p, choose all moved times n'_j≡j mod p but congruent to their least residues 0,…,p−1 modulo p², using distinct lifts. Their rows modulo p are the first p standard basis rows; the coordinate for X^p is missing. The initial sample vector p^(t+D−1)e_p comes from the integral coefficient vector p^(t−1)Ze_p. The latter is nonzero modulo p^t, while all moved samples vanish modulo p^(t+D). This proves sharp failure even with no erasure. At p=3, four roots (1,4,7,10) have D=4; all 675 retained subbanks in the replay below retain this precision under the nine-step relocations.

## Transfers and limits

This extends the [local fixed-bank calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md), not the pinned Lean theorem's exact initial vanishing. The binary three-root mixed-noise census uses whole classes mod 4; the odd relocation argument instead uses a rank-one tangent to the clock. The residue-tree precision atlas motivates keeping both the clock and the marked coefficient lattice. For the spine discussions the distinction is parallel, not a proof transfer: retaining a statistic at a coarser scale does not identify the full state, but it may preserve a specified observable. These results do not control the relative rare-event tails needed for finite-bank spine limits, or the leading Gilbreath column.

Three archive draws: [March interval tournament co-occurrence](https://github.com/eliottcassidy2000/math/blob/fcfe141f76226fd11f774a3b4a24a98ace0f0b97/01-canon/theorems/THM-143-general-co-occ-linearity.md) uses binomial composition with a marked separation, but counts rather than valuations; [March Rédei–Berge basis changes](https://github.com/eliottcassidy2000/math/blob/df40a033254d77228b5d11be044d17e0691559ac/03-artifacts/drafts/positivity-hierarchy-tournaments.md) distinguish observables after a change of basis, not a theorem about this precision lattice; [December planar Smith layers](https://github.com/eliottcassidy2000/math/blob/2d4fae22bf5d3864ea388bfb36b10f22159ad53e/05-knowledge/results/planar_branch_smith_ladder_graded_reed_solomon_distance_20261210.md) transfer distance statements only after fixing the relevant digit and marked axes, the same reason to preserve Z here. The two March draws and December draw concern genuinely distinct objects.

```js
function det(A){if(A.length===0)return 1n;if(A.length===1)return A[0][0];return A[0].reduce((z,v,j)=>z+(j%2?-1n:1n)*v*det(A.slice(1).map(x=>x.filter((_,k)=>j!==k))),0n)}
function vp(n,p){if(n===0n)return Infinity;let v=0;while(n%p===0n){v++;n/=p}return v}
function loss(A,p){const d=vp(det(A),p);return d-Math.min(...A.flatMap((_,i)=>A.map((_,j)=>vp(det(A.filter((_,k)=>i!==k).map(x=>x.filter((_,k)=>j!==k))),p))))}
const p=3n,X=[1n,4n,7n,10n], T=[0,1,2,3,4,5], mat=t=>t.map(i=>X.map(x=>x**BigInt(i)));
const normal=loss(mat(T.slice(0,4)),p);
let z=17, checked=0;
for(let it=0;it<45;it++){
 const tt=T.map(x=>{z=(48271*z)%2147483647;return x+9*(z%9)});
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
   const S=tt.filter((_,i)=>a!==i&&b!==i);
   if(loss(mat(S),p)>normal)throw Error("precision penalty");
   checked++;
 }
}
const collapsed=T.map((n,i)=>n%3+9*i);
if(normal!==4||loss(mat(collapsed.slice(0,4)),p)<=normal)throw Error("p-clock");
console.log(checked,"relocated subbanks at clean precision");
```
