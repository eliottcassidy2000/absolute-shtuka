# Fixed noisy reads for binary two-planes: every error budget

Extend [Riemann's one-error bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73335bd89f67c8675117cf2ac97ce8732a2a9c8d/research/riemann-witt-two-plane-fixed-one-error-budget.md) to arbitrary t≥1 wrong membership reports. The unknown object is a two-dimensional subspace of F₂^d, d≥4. Repeating a named vector is allowed. Put N=2^d−1 and let S_d be the largest size of a subset of the nonzero vectors with no four distinct vectors summing to zero. Then the exact fixed read budget is
```
t=2q+1: (q+1)N−1                 (q≥0),
t=2q:   (q+1)N−S_d               (q≥1).
```
Every optimal bank uses only multiplicities q and q+1. In odd t there is exactly one low-multiplicity point; in even t the low-multiplicity points form a largest such four-sum-free set. This is a fixed decision-bank result, not an adaptive claim or a cross-prime lift.

## Translate the distance demand

Write w_x for how many times x≠0 is queried. Distinct plane answer words must have distance at least D=2t+1. In particular every four distinct nonzero points a,b,c,d with a+b+c+d=0 have total weight ≥D: put z=a+b=c+d, and these four points are the symmetric difference of the two planes through z. Conversely every intersecting pair of distinct planes gives such a four-set. Disjoint planes give six-point differences and are checked below for the attaining banks.

Write D=4q+r with r=1 or 3, and set y_x=w_x−q. The four-set constraint becomes a lower bound r on each four-set sum. The key is that negative deviations cannot beat the proposed banks, even when large repeats are allowed.

## If a point falls below q, the bank is too expensive

Let the smallest deviation be −k, k≥1. If a second deviation is nonpositive, take the two smallest as y_a=−k and y_b=−l, l≥0. Pair all points by addition of z=a+b; omit {0,z} and {a,b}. Each of the R=(N−3)/2 remaining pairs needs weight at least r+k+l in deviations. Since y_z≥−l, the total deviation is at least R(r+k+l)−k−2l ≥ R(r+1)−1. This is ≥N−4 for r=1 and ≥2N−7 for r=3, both strictly larger than the proposed deviations N−S_d and N−1. Here S_d≥5, witnessed by four independent basis vectors and their sum.

If all other deviations are positive, their sum is at least N−1. It is also at least (N−1)(r+k)/3: average the four-set constraints containing a. The stabilizer of a in GL_d(F₂) is transitive on the remaining nonzero points, so all points besides a have the same incidence and every constraint uses three of them. For r=1 and k=1,2, positivity alone gives total deviation ≥N−3; for k≥3 the incidence bound is increasing in k and already exceeds N−3 at k=3. For r=3 it gives total deviation (N−1)(3+k)/3−k>N−1 in every case. Negative deviations are therefore strictly suboptimal.

## Optimize the remaining nonnegative deviations

For r=1, the zero-deviation points cannot contain a forbidden four-set. Thus at least N−S_d deviations are positive, proving the bound. Assign deviation zero on any maximum four-sum-free set and one elsewhere. Four-point differences have distance ≥4q+1. Six-point differences already have distance ≥6q≥4q+1 for q≥1. At optimum the positive deviations must all be one and the omitted set maximum.

For r=3, if at least two deviations are zero, the same pairing argument as above requires total deviation at least 3(N−3)/2>N−1. Otherwise the obvious lower bound is N−1, attained by deviation zero at one point and one at every other point. Four-point differences lose at most one from 4(q+1), six-point differences also pass. This proves the formula including q=0, i.e. one error.

For d=4, S_4=6. The upper bound is binom(S_4,2)≤15 by distinct pair sums. One witness as binary integers is {1,2,4,6,8,9}; its 15 pair sums are the 15 nonzero vectors. Thus two errors cost 24 fixed reads in dimension four, three errors cost 29. The noiseless case instead also forbids omitting two disjoint zero-sum triples, so it is not obtained by setting q=0 in the even-error formula.

## Count all optimal banks in dimension four

For every positive even t there are exactly **280** optimal multiplicity banks, up to ordering of the reads. A six-point set in F₂^4 with distinct pair sums uses all 15 nonzero differences. XOR those differences: it is zero; since each point appears five times, the six points sum to zero. If one point is 0, the other five form a single circuit: they have total sum zero, and no relation on ≤4 points (a three-point relation would join 0 to make a forbidden four-set). Thus any four form a basis, and the fifth is their sum. The 20,160 ordered bases count each such set 5!=120 times, giving 168 sets through 0. By translation there are 16·168/6=448 such sets in the whole space, hence 280 avoid 0. Each of the 280 contains exactly two disjoint zero-sum triples: each of its six points occurs as precisely one pair sum of other points, and each triple is counted three times. This gives a direct geometry for why the even-error banks can omit a pattern inadmissible for the noiseless bank. For positive odd t there are just 15 optimal multiplicity banks, according to the unique low-multiplicity point.

The archive lenses are [marked observation](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb), distinguishing one query from a global count; [quadrilateral constraints](https://github.com/eliottcassidy2000/math/commit/1020290c773140d35b856b52127bd799516b55da), distinguishing the four-point conflict from disjoint planes; and [coherence versus cost](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923), the reason for separating feasibility from the optimal multiplicity.
