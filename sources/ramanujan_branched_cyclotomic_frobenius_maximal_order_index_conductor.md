# Branched cyclotomic Frobenius: exact maximal index and conductor

The [cyclic staircase proof](https://github.com/eliottcassidy2000/math/blob/89ffde4ccf97f2a611708dda928f0a6cd11b7dc1/research/cyclotomic-coupled-frobenius-staircase-maximal-order.md) has a clean extension to abelian character trees. Cyclic maximality (including unramified coefficients) is also [Borger–de Smit, Lemma 3.1](https://maths-people.anu.edu.au/~borger/papers/_all/GaloisTheoryAndIntegralModelsOfLambdaRings.pdf#page=6), and their Remark 3.2 already exhibits nonmaximality for the elementary rank-two group algebra. The new bookkeeping here is the exact index and conductor for all branches, using the same p-power map as the [archived Rule-90 group-ring clocks](https://github.com/eliottcassidy2000/math/blob/99ea854984e39175de01bb876a3e9549e1815601/research/rule90_arbitrary_stencil_frobenius_lifts_abelian_group_rings_20261214.md). The original integral stencil ring and its marked maximal Frobenius order must not be conflated.

Let H be a finite abelian p-group, A=Q_p[H], and φ induced by h↦h^p. The rational factors of A are indexed by cyclotomic Galois orbits of characters. At an orbit of exact order p^i the factor is K_i=Q_p(ζ_(p^i)); its parent is the orbit of χ^p. This gives a rooted tree of orbit nodes (with possible branching), with root the trivial character. Representatives and primitive roots can be chosen compatibly on each edge, by adjusting a representative by a unit exponent. Along any root-to-node chain the restricted rational map is the cyclic p-power staircase.

## The maximal order and its index

The unique largest φ-compatible order R is precisely the intersection of the inverse images of the cyclic integral orders on all these chains. For necessity, each chain projection maps a full order to a full order, commutes with φ, and passes the condition φ(x)−x^p∈pR to its image; apply cyclic maximality. For sufficiency, the intersection is a full order (it contains the group ring). For x in the intersection both φ(x) and (φ(x)−x^p)/p restrict to elements of every chain order, so the intersection satisfies exactly the required congruence. This division-by-p check matters: checking only congruence in the normalization would not suffice.

Topologically enumerate the orbit nodes, starting at the root. Once a lower chain has been assigned, choose an integral polynomial representing it. At a new level-i node, its value must equal the polynomial at ζ_(p^i) modulo ζ_p−1; this is independent of the polynomial representation, since their differences are divisible by T^(p^(i−1))−1. Conversely any value obeying that congruence extends this path, and siblings can be chosen separately. Thus this attachment costs p^(i−1) in the base-p index exponent, because (ζ_p−1) has π_i-adic valuation p^(i−1), with residue degree one. If O is the product of all integer rings in A, this gives

    log_p [O:R] = Σ_(nontrivial orbit c) p^(level(c)−1)
                = (|H|−1)/(p−1).

The last equality uses that each orbit of characters of order p^i contains (p−1)p^(i−1) characters. The index knows the group order but not its type.

For an abelian group G=B×H with |B| prime to p, the archived unramified decomposition Z_p[B]=∏ O_j splits φ into coefficient Frobenius on each O_j and h↦h^p. The same chain argument works over each O_j by the unramified-coefficient version of Lemma 3.1. A level-i attachment then costs [O_j:Z_p] p^(i−1) in the base-p index exponent (here [O_j:Z_p] denotes rank); summing ranks gives |B|(|H|−1)/(p−1) for G.

## The conductor sees depth that the index forgets

For a nontrivial node c of level i let j≥i be the greatest level of any descendant. A pure coordinate at c must satisfy every chain containing c. On a chain ending at depth j its permissible ideal is the evaluation at ζ_(p^i) of the product of the cyclotomic factors at all other levels. The lower-level product gives ζ_p−1; each higher-level factor evaluates to p. Hence the conductor ideal in that factor is

    π_i^[ p^(i−1) + (j−i) φ(p^i) ] O_i.

At the root it is p^r Z_p with p^r the exponent of H. To justify that these pure-coordinate ideals give the conductor, multiplying any element of the conductor by a normalization coordinate idempotent must keep it in R. Conversely the ideals just computed are stable under the respective normalization factors and their sum lies in R. This is exact, also with unramified coefficients.

For example C_(p²) and C_p² have the same index exponent p+1. Their conductors differ: on the root the powers are p² and p respectively; on the cyclic level-one branch the uniformizer depth is p, versus depth 1 on each elementary branch. The power map's rational stabilization also differs (two steps versus one). This is compatible with the [same-ring finite holdout example](https://github.com/eliottcassidy2000/math/blob/579450c882b8a4c17d39648db0f052e610d40310/research/frobenius-finite-marked-ring-indistinguishable-transient-times.md): a scalar index, precise conductor, full marked finite ring, and rational stabilization are different observations.

## When the original group ring is already maximal

Let |H|=p^s and i(χ)=log_p ord(χ). The group-element trace pairing on the regular algebra is |H| times the inverse-permutation matrix; its discriminant exponent is |H|s. The normalization's exponent is Σ_(χ≠1)i(χ)−(|H|−1)/(p−1) by the cyclotomic field discriminant, or by differentiating the monic cyclotomic polynomial. Subtracting and halving gives

    log_p [O:Z_p[H]]
      = (|H|s − Σ i(χ) + (|H|−1)/(p−1))/2.

If H is cyclic, chain maximality gives equality with [O:R]. If it is not, i(χ)≤s−1; the difference between the group-ring exponent and the maximal-order exponent is positive, since |H|s−Σi(χ)−(|H|−1)/(p−1)≥|H|+s−1−(|H|−1)/(p−1)>0. Thus group-ring maximality holds exactly for cyclic p-Sylow, including the trivial group. As a small check H=C2² has four Q₂ factors; R is the common-residue order of index 2³, whereas the character matrix is Hadamard of determinant magnitude 2⁴. H=C4×C2 has level counts (1,3,2), maximal index exponent 7 and group-ring index exponent 10.

These are local orders for a specified lift and finite abelian character system; no assertion about the missing all-prime absolute-shtuka geometry follows.

## All primes on one finite abelian ring

The local orders patch for the full set of marked maps ψ_q:g↦g^q, not just one prime. This generalizes the [cyclic clock and the Hadamard gap](https://github.com/eliottcassidy2000/math/blob/ec7d2f32b46a53c653f9fce7ca0d077aa3a2a9bb/research/cyclic-clock-canonical-all-prime-frobenius-order.md) and [the elementary residue ring](https://github.com/eliottcassidy2000/math/blob/d1c7bc3dd39cd2900d576e46e2fc27f6dd0aff6f/research/elementary-abelian-frobenius-largest-order-and-boolean-smith-gap.md). For finite abelian G, let R_p be the largest p-local order above, and define the rational intersection R_Z=Q[G]∩∏_p R_p. Only finitely many primes impose a nonnormal lattice. The maps ψ_p commute. Thus ψ_q(R_p) is a finite p-compatible ring, possibly not full, but adjoining it to R_p still produces a p-compatible full order inside the normalization (the congruence survives sums/products); maximality gives ψ_q(R_p)⊂R_p. At q the congruence is then the local one, and at the other primes q is a unit. Conversely every finite order with all named lifts is contained in each localization, hence in the intersection.

Consequently the normalization index of the unique largest all-prime order is

    ∏_(p | |G|) p^[ |G_(p′)| (|G_p|−1)/(p−1) ].

In particular the original Z[G] is already largest exactly for cyclic G, while all finite abelian groups of a given order have the same index of the largest order in their respective normalizations. Their conductor and transient marks need not agree. This is a finite global Λ-order in the sense of the cited primary source, not a vector bundle with the comparison data sought in the absolute-shtuka problem.
