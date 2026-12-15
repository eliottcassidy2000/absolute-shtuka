# A one-digit nonlinear saving on the weighted Witt blind locus

The [common-prefix rank polygon](https://github.com/eliottcassidy2000/math/blob/0d1974a80a5171248cb661664098b49570e204a5/research/ulam-optimal-common-prefix-entropy-rank-polygon.md) assumes a uniform affine solution fiber. Here is a concrete limit on extending the *linear bank* conclusion after adding a nonlinear guard, even if the new locus still affinely spans the entire marked frame. The [marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) motivates keeping the named input coordinates throughout, not replacing them by the dimension of an abstract model.

Use the [actual maximal-arity weighted erasure test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/536a2ecf294f2614f0cba24ad632d0dbc5d5df59/notes/project11-weighted-witt-blind-counts-and-one-slot-repair.md). For an odd prime p≥7, put d=p−2 and

    D = { x in (F_p^*)^d : Q(x)=0 },
    Q(x)=sum_i x_i^2 + 3(sum_i x_i)^2.

The task is exact recovery of all d labeled inputs on the blind locus, with it already promised that x is in D. A digit is an F_p symbol, and the report has fixed length. For p=7 and for every prime p≥31 the optimal nonlinear digit count is d−1 while the optimal fixed linear (or affine) count is d. On n replicas, even one joint fixed linear bank needs dn digits. This is a statement about the specified weighted blind test, not a claim that its locus is the marked preimage in M32461 or that the full source is reconstructed.

## The key distinction is the difference set

For the stated primes, D−D is all of F_p^d. Thus any map with a nonzero linear kernel identifies two legal states. The same argument applies on D^n because differences take products. On the other hand |D| lies in (p^(d−2),p^(d−1)], so a nonlinear lexicographic rank/unrank encoding uses precisely d−1 digits for one copy. Across n copies the analogous count is ceil(n log_p |D|). The same affine span is consistent with both prices; knowing only that span does not see the nonlinear saving.

## Difference-set proof for p≥31

Write A=I+3J, with J the all-ones matrix. Its determinant is 1+3d=−5 in F_p. For v≠0, set c=Av≠0. Asking that y−v/2 and y+v/2 are both in D becomes

    c·y=0,     Q(y)=−Q(v)/4,     y_i≠±v_i/2 for every i.

Choose seven free coordinates, including two nonzero entries of c if possible; freeze the rest outside their respective forbidden sets. If c has only one nonzero entry, include its coordinate i. In this case c·y=0 forces y_i=0, which is legal: (A^−1)_ii=8/5 is nonzero and hence v_i≠0. In the two-entry case no coordinate is forced by the single affine constraint. In both cases each nonautomatic exclusion among the free coordinates cuts the six-dimensional affine constraint space in a hyperplane of dimension five.

The seven-variable quadratic part I+3J_7 has rank at least six. Restricting a symmetric bilinear form to codimension t loses at most 2t ranks, by deleting t rows and columns in a basis extending the direction space. Thus the rank on the six-dimensional constraint is at least four, and on a forbidden five-dimensional hyperplane it is at least two. In m variables an affine quadratic equation of rank r has p^(m−1) solutions up to error at most (p−1)p^(m−1−r/2): insert additive characters and complete the square on each nonsingular coordinate, each of which contributes a Gauss sum of modulus sqrt(p). A nonzero linear term on the radical instead kills that frequency. Consequently there are at least (p−1)p^4 solutions on the constraint, and at most 2p^4 on each of at most fourteen forbidden hyperplanes. Since p−1>28, some point survives. This realizes every v; the difference zero is automatic once D is nonempty.

## Cardinality and exact check at seven

In the full ambient space Q is nonsingular of odd dimension and its zero set has p^(d−1) points: the odd-rank Gauss terms cancel when summed over nonzero scalar frequencies. This bounds |D| above. For the lower bound, the [unit-torus count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/536a2ecf294f2614f0cba24ad632d0dbc5d5df59/notes/project11-weighted-witt-blind-counts-and-one-slot-repair.md) gives |D|/(p−1)^d ≥ 1/p−3p/(sqrt(p)−1)^d. For p≥31 the error is less than 1/(2p), since sqrt(p)−1>4 and 6p²<4^(p−2). Also (p−1)^d > p^d/3 by (1+1/(p−1))^(p−2)<e<3. Thus |D|>p^(d−1)/6>p^(d−2).

At p=7 the exact counts are |D|=1320 and |D−D|=16807=7^5, so three digits are insufficient and four suffice nonlinearly while five are required linearly. Here is independent exhaustive replay:

~~~python
from itertools import product

p = 7
d = p-2
D = [x for x in product(range(1,p), repeat=d)
     if (sum(t*t for t in x) + 3*sum(x)**2) % p == 0]
difference = {tuple((a-b) % p for a,b in zip(x,y)) for x in D for y in D}
assert (len(D),len(difference)) == (1320,16807)
~~~

The proof does not assert anything at the intervening primes 11 through 29. The distinction is also about *fixed* linear maps, not adaptive linear decision trees or weighted mutual information. The finite question this leaves for the pinned Lean comparison is whether its supplied source fiber is affine after division, or whether the legitimate states occupy a nonlinear sublocus whose difference set and cardinality should both be measured before replacing it by a linear-read budget.
