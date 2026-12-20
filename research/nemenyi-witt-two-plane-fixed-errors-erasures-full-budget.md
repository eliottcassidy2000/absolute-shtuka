# Full fixed errors-and-erasures budget for an unmarked binary two-plane

For a two-dimensional subspace of F₂^d with d>=4, queries are named membership reads at individual nonzero vectors. Allow repeats, and require recovery with t erroneous reports and e flagged erasures. Set D=2t+e+1=4q+r, where 0<=r<=3, and N=2^d−1. The exact fixed budget is
```
r=0:                qN
r=1 (q>=1):         (q+1)N−A
r=2:                (q+1)N−3
r=3:                (q+1)N−1
```
Here A is the maximum size of a Sidon set of nonzero vectors. The corner D=1 is the separate noiseless problem. In dimension four, the cases of one error and zero, one, two, or three flagged erasures cost 14, 15, 24, and 27 reads, respectively. The three-report savings at residue two comes from the three nonzero vectors of a single plane, not a maximum Sidon omission.

## Proof

A bank works exactly when every pair of its membership words differs in at least D reports, counting multiplicity. If a pair differs in at most 2t+e positions, erase up to e of those and split the rest between the two error explanations; the converse is the triangle inequality after erasures. Every affine 2-flat avoiding zero is a pair difference, and every pair difference has size four or six.

For r=0, average the distance constraint on all nonzero affine 2-flats. Their vertex incidence is uniform by the transitive linear group, so the total must be at least qN. The uniform q bank works. The r=1 and r=3 column arguments in the [odd-distance proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b98f6b1f42f69b131ea27c14ad929e7a10f6348/research/nemenyi-witt-two-plane-fixed-many-error-sidon-budget.md) use only the distance threshold, hence apply with flagged erasures as well.

For r=2 start with baseline q+1 and omit one copy at the three nonzero points of a single plane. Those points sum to zero, so no affine 2-flat avoiding zero contains all three. A six-point difference has at most three omissions, retaining at least 6(q+1)−3>=4q+2 reports. This proves the upper bound.

For the lower bound write y for the deviation from baseline, Δ for its sum, and L=(N−3)/2>=6. Choose a smallest point a with y(a)=−s if any deviation is negative. For a second point b put u=y(b), B=s−u. Pair the remaining points by XOR with a+b, excluding {0,a+b} and {a,b}. Each of the L pairs completes an affine 2-flat and needs excess at least B−2. The single point a+b has y>=−s, so
```
Δ >= (L−1)B−2L−s.
```
If s>=2 and another negative point exists, choose it as b. Then B>=s+1, and the bound is (L−2)s−L−1>=L−5. If the negative point is unique, choose b minimizing the other deviations, so u>=0. A putative Δ<=−4 implies s>=(N−1)u+4, hence B>=(N−2)u+4. Substitution in Δ>=(L−2)B−2L−u gives Δ>=2L−8>=0. Therefore any bank beating the proposed size has every negative deviation equal to −1.

Let Z be those negative points. Four of them cannot form a nonzero affine 2-flat, so Z is Sidon. If |Z|>=3, fix distinct a,b in Z. For each remaining c in Z, its completion a+b+c is distinct, and at most one completion is zero. Every nonzero completion is outside Z and must carry y>=1 to offset the three −1 values. Thus at least |Z|−3 positive contributions offset the omissions, giving Δ>=−3. If |Z|<=2 this bound is immediate. This completes the fixed-bank classification.

For d=4, A=6 from the explicit set in the preceding note and the pair-count upper bound. Its use in the r=1 mixed budget requires q>=1; for D=1 the possible disjoint missed planes matter separately. Neither result models adaptive reads or supplies a global arithmetic construction.

## Equality and exact census for the even distance targets

At D=4q+2, the only optimal multiplicity banks are the ones just constructed: omit one copy at each nonzero point of a plane. Indeed the unique-negative case, assuming Δ=−3, would give s>=(N−1)u+3 and D' = s−u >= (N−2)u+3. The same pair inequality gives Δ>=(L−2)D'−2L−u>=L−6>=0, impossible. The other case with s>=2 was already excluded strictly. Thus all low points have deviation −1. If their number is m>=4, then equality requires that every pair among those low points have a third low point equal to their XOR: otherwise that pair gives m−2 distinct nonzero completions, each costing at least one positive deviation, hence Δ>=−2. Such closure makes the low points together with 0 a subspace; since they are also Sidon it has dimension at most 2, a contradiction. Therefore exactly three points are low, their sum is zero, and every other point is at baseline. There are exactly N(N−1)/6 such banks, one GL(d,2) orbit, and 35 banks in dimension four.

At D=4q, every optimum must attain equality on every affine 2-flat avoiding zero, since the incidence average is exact. Put y=e−q; its total is zero. For any point a, average the equality over all those flats containing a. The stabilizer of a acts transitively on all other nonzero points, so this average is y(a)+3/(N−1) times the sum of the other deviations. It equals (1−3/(N−1))y(a). Thus every deviation is zero and the uniform bank is uniquely optimal. This extends the [positive-error odd-distance census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7faa99ae8c4a6075ba7857b02af2b3e2cd991a1/research/shannon-witt-binary-two-plane-fixed-all-noise-budget.md) to the mixed-noise even-distance targets.
