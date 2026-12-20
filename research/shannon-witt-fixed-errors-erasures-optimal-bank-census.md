# Which fixed banks attain the binary two-plane errors-and-erasures budget?

[Neményi's four distance classes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b08ce72427802427f1f028963543ab5a03208f93/research/nemenyi-witt-two-plane-fixed-errors-erasures-full-budget.md) give the optimal number of reports at distance D=2t+e+1. They also have rigid equality cases. Write D=4q+r, 0≤r≤3, on the N=2^d−1 nonzero points of F₂^d, d≥4. Excluding D=1, the optimal multiplicity banks, disregarding report order, are exactly:
```
r=0   uniform q, unique;
r=1   baseline q+1 lowered by one on a largest Sidon set;
r=2   baseline q+1 lowered by one on the three nonzero points of a single plane;
r=3   baseline q+1 lowered by one at a single point.
```
In particular d=4 has respectively 1, 280, 35, 15 optimal banks in the four positive-distance classes covered here. The r=1,3 classification and the count 280 were proved in [the all-noise census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7faa99ae8c4a6075ba7857b02af2b3e2cd991a1/research/shannon-witt-binary-two-plane-fixed-all-noise-budget.md). The r=2 conclusion rules out inequivalent banks with extra repetitions outside several missing points.

**Uniform class.** At the optimum qN, equality in the incidence average makes every nonzero affine two-flat have weight 4q. Fix z≠0 and partition into pairs {x,x+z}, discarding {0,z}. The sum of weights of any two distinct remaining pairs is 4q. There are at least three pairs, hence each pair weight is 2q. Every pair of distinct nonzero points appears in some such test (choose z as their sum). Thus every point weight is q.

**Three-omission class.** Use deviations y from q+1 and Δ=Σ y=−3. If some least deviation is −s with s≥2 and there is another negative point, the same pairing bound as in Neményi's proof gives Δ≥(L−2)s−L−1≥L−5>−3, L=(N−3)/2≥6. If there is only one negative point and the other deviations have minimum u≥0, Δ=−3 implies s≥(N−1)u+3. Put B=s−u. The pairing bound Δ≥(L−2)B−2L−u now gives Δ≥L−6≥0, a contradiction. Therefore each negative point has deviation −1.

Let Z denote the negative points, and P=Σ_(x∉Z)y_x=|Z|−3. Fix a,b∈Z. Every c∈Z other than a,b gives the distinct completion d=a+b+c. If d≠0 then d∉Z and y_d≥1, by the four-point test. For P=|Z|−3 to cover the completions, one completion must be zero, so a+b∈Z. Since the pair was arbitrary, Z∪{0} is a subspace. It cannot have dimension three or more, since such a subspace contains an affine two-flat avoiding zero. Since |Z|≥3 it must be exactly the nonzero part of one two-plane. Then P=0. Every such bank attains the bound by the original construction. There are (2^d−1)(2^d−2)/6 choices by counting ordered bases.

The general pattern distinguishes the exact four-point constraint from six-point differences, much as [quartic tournament edits](https://github.com/eliottcassidy2000/math/commit/1020290c773140d35b856b52127bd799516b55da) distinguish different marked supports. [Root perspectives](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) motivate keeping the chosen z; [coherence versus cost](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) motivates preserving equality cases instead of only the optimal number. These are fixed local banks, not adaptive recovery or global gluing.
