# Count descended fields, then follow their actual forms

Combine Euler’s [projectively fixed census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d78e69db3ae2ba5ac8cf70787fd5cbec6cc3bada/research/wild-tower-frobenius-fixed-line-census-and-exact-lifespan.md) with the [twisted complement equation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f52b2def609474f7ef88c5c4af382b3663e74787/research/wild-tower-projective-frobenius-norm-and-complement-count.md). Let E/Q_p be unramified of degree h, p odd, a=v_p(h), u=gcd(h,p−1). Fields over E are totally ramified and cyclic of degree p^r, as in the cited census; their Q_p-forms need not be Galois.

## Exact count of distinct images

Put A_r=Z/p^r, a_r=min(a,r), J=min(a,r−1). The number of distinct E-fields admitting a Q_p-form is exactly
```
p^(r−a_r+J) + (u−1)p^J.
```
Indeed there is one normalized primitive unit line for each admissible α (α^h=1). For α≡1 mod p there are p^(r−a_r) acceptable uniformizer carries, including zero. There are p^J such scalars. For α≠1 mod p there is only the carry zero, and there are (u−1)p^J such scalars.

For any one scalar α, count instead pairs (E-field, Q_p-form). The answer is exactly the number of *fixed E-fields* for that scalar, even if many do not descend. This follows without separate wild and tame cases:
```
|im N| · |ker N| / |(α−1)A_r|
  = |A_r| / |(α−1)A_r| = |ker(α−1)|.
```
The identity holds for any finite abelian kernel and any cyclic action in the normalized carry chart when all invariant carries are available. It works by balancing collapse against the number of complements, not by identifying fixed targets with the image of base change.

## Exact branching for nontrivial wild scalars congruent to one mod p

Take a descended level-r field with α≡1 mod p and α≠1 mod p^r. Let s=v_p(α−1)<r and fix one particular Q_p-form of that field. Its descendants at a level R≥r mean higher degree fields over E with a Q_p-form restricting to this particular Q_p-form. Then:
* No branch survives past R=a+s.
* At each r≤R≤a+s, the exact number of higher (field, form) pairs above the chosen pair is p^(R−r). They all have distinct E-fields.
* For a specified lifted scalar at level R, two level-r forms reach the same higher E-field exactly when their complement addresses agree modulo p^max(0,R−a). Thus each attainable higher E-field has exactly p^(s−max(0,R−a)) forms, realized by different lower forms. At the last level each E-field has exactly one form.

To see this, normalize a Weil lift T once for E/Q_p so its hth power has reciprocal π. This normalization works for every character in the tower. The normal-basis eigenline marks α compatibly. Complements are represented by w (the lift wT), up to (α−1)A_r; thus the address is w mod p^s. Under lifting α to level R its difference from 1 still has valuation s, so admissibility holds precisely for R≤a+s. At every permitted R, each lower α has p^(R−r) lifted scalars. Moreover N_h(α_R)=h modulo p^R: expand the geometric sum as Σ_{i≥1} binom(h,i)(α_R−1)^(i−1). Each i≥2 term has valuation ≥a−v_p(i)+(i−1)s≥a+s, since v_p(i)≤i−2 for odd p. For each lifted scalar, the target carry is therefore forced to z_R=−hw mod p^R, independent of the chosen representative of w. This reduction is compatible with the given lower form. Equality for two carries is precisely the claimed address congruence. Scalar order rules out any farther fixed target, hence any farther form.

Example: p=7, h=49, r=2. Among the 42 fixed level-two fields with nontrivial wild scalar, six descend, each with seven forms. Each of those 42 marked pairs has seven extensions to level three, giving 294 higher fields, all with unique forms and all non-Galois over Q_7. None extend to level four. Here count by fixed field, count by distinct image, and count by the fiber of actual forms give different answers. For the entire level two including α=1 there are 49+42 fixed fields, but just seven distinct descended targets.

## Archived tools that separate the counts

[Rooted versus unrooted tournament fibers](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3) suggest counting actual marks instead of identifying by size; [guarded Ferrers digits](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b) suggest keeping the complement address through reductions; and [period versus cokernel](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) explains why an orbit cutoff and the rate at which forms split are measured by different congruences.

Local field descent only. No assertion about a global shtuka.
