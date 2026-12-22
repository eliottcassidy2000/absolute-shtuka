# Stable-cluster full Smith erasures: exact quenched and random threshold

[Erdős's Artin–Hasse stable cluster theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/851d2143d8c49cc8c7e040c7fcc4f8cb58c8e91f/research/erdos-project03-artin-hasse-all-rank-stable-cluster-smith.md) makes the r-minor valuation equal to W(S)−L_d binom(r,2)+g_r, when the common address cluster depth s satisfies s>L_d+g_r. Here L_d=floor(log_p(d−1)), and g_r is the entirely address-independent coefficient determinant valuation in that theorem.

Take the complete cluster J={c+p^s x:0≤x<p^ell} and d≥2, r*=min(d,p^ell). If s>L_d+max_{r≤r*}g_r, then for every r all Smith minima are governed just by the collision energy of the x-grid. Consequently the [complete positive-Smith erasure polynomial and leading-digit threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83dd04344b052e4421fde17053e95a003d1aaed2/research/shannon-project03-clustered-positive-smith-erasure-polynomial.md) apply at *every* d, beyond the earlier first factorial digit. A retained bank preserves the original entire Smith spectrum iff it contains a balanced r*-set. This uses the actual stable integral theorem, not just the all-depth Lucas rank.

## A sharp random-erasure threshold in the leading-digit family

Let r*=m p^k with 1≤m≤p−1, ell≥k+1. Write B=p^(ell−k−1), T=p^k and b=p−m+1. Each address is erased independently with probability ε. Then a depth k+1 child residue block is empty with probability q=ε^B, independently across those pT blocks.

Since a balanced r*-set has exactly m points in each of the T depth-k blocks, and at most one selected point in any child at the next level, it requires at least m nonempty children in each depth-k block. Conversely that condition supplies a balanced set (choose one surviving address per selected child). Thus the probability that *all original Smith exponents remain unchanged* is exactly
```
[Σ_{j=m}^p binom(p,j)(1−q)^j q^(p−j)]^T.
```
The worst-case threshold from the earlier theorem is bB erased leaves, agreeing with the actual local obstruction of b empty child blocks.

Let k→∞ with p,m fixed and choose any ell(k)≥k+1. The random critical scale is
```
q = exp(−[log T + log binom(p,b) + u]/b),
ε = exp(−[log T + log binom(p,b) + u]/(b B)),
```
for fixed real u. At this scale the full-Smith survival probability tends to **exp(−exp(−u))**. Indeed the per-block failure probability is binom(p,b)q^b(1+O(q)), so T times that probability tends to exp(−u), and raising the success probability to the T-th power gives the limit. The number of failed depth-k blocks also converges in distribution to Poisson(exp(−u)) by the binomial law. This separates adversarial erasures (one catastrophic bucket) from random erasures (the first statistically empty bucket).

When B/log T→∞, the retention fraction 1−ε is asymptotic to (log T)/(bB). Thus an optimal integral bank of r*=mT columns can be recovered from an expected (p/b) T log T retained addresses in this random-retention regime; below the logarithmic criterion the probability of retaining every initial Smith factor tends to zero. For m=1 this is the classical occupancy obstruction, but it is here an exact all-integral-minor result rather than only a rank count.

The formula is for the exact leading-digit family r*=m p^k. Other base-p digits give the previously derived full polynomial, but their random critical scaling may need additional local quotas.

Three archive pulls: [marked simplex persistent rotated-row separation](https://github.com/eliottcassidy2000/math/commit/c96a2ba6139ef1392300d30a8bcde447dd08729d) suggests selecting physical occupancy blocks before projecting a rank; [November O/Z tail-bank Poisson law with local factors](https://github.com/eliottcassidy2000/math/commit/d36f57c903410571fb6c3be0bfd2cb964e362111) suggests preserving the local rare-event factor binom(p,b); [robust fixed-occupancy repair sectors](https://github.com/eliottcassidy2000/math/commit/5c20b34fa21b8f8b4d35a2d61176cdb794b95faf) suggests distinguishing adversarial capacity from the typical erasure scale.

No mixed-root or global absolute-shtuka descent follows from this stable local observation.
