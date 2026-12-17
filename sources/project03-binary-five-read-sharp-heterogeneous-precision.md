# Five binary reads have an exact heterogeneous precision profile

For three distinct odd 2-adic unit roots, let D be the initial Vandermonde loss and D₂ the corresponding loss for their squares. Assume the squares are distinct and set K=D₂−D≥2. Among the five **consecutive** times 0,1,2,3,4, the coordinatewise smallest precision profile that corrects one arbitrary wrong value (or survives two flagged erasures) is

    time:                 0   1   2   3   4
    digits above t+D:    K   0  K−1  0   K.

This is a sharp heterogeneous refinement of the [five-read root-specific result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce421fc4c5a1dae83a7e6eb6bd87e80b3e94c1a2/sources/project03-binary-three-root-specific-precision-and-five-read-bank.md). For roots in one mod-4 class the extras are (2,0,1,0,2), so five extra digits in total suffice across the whole bank, rather than ten. For (1,3,5) they are (4,0,3,0,4). If squares collide, the even triple cannot recover at any precision.

## Exact proof

For a square bank V with row-specific precisions t+c_j, coefficient recovery is equivalent to c_j being at least the largest denominator loss in column j of V^(-1). Sufficiency is immediate by propagating independent row errors. If a column has exact loss b>c_j, take the change 2^(t+b−1) times that column. It is integral, changes a target bit at modulus 2^t, and all three row changes vanish at their stated precisions.

One wrong coordinate with five reports is equivalent to every three-coordinate projection recovering, by the two-encoding distance test. For the all-even triple (0,2,4), the square-root-power evaluation matrix is Vandermonde on x_i². In each Lagrange numerator the endpoint coefficients are units, and the middle coefficient has valuation exactly one because both squared roots are 1 mod 8. The exact inverse-column losses are D₂,D₂−1,D₂, imposing all three extra precision requirements at the even times.

For a mixed triple with three different time residues mod 4, the recurrence-chart inverse is integral, so D digits suffice everywhere. The only other mixed triples are (0,1,4) and (0,3,4). Their recurrence-chart matrices have determinant of valuation one, and the inverse column of the odd row is integral: the two even rows in its cofactors coincide mod 2. Consequently they cost at most D at the odd row and D+1 at 0 and 4, which the claimed profile covers.

Finally the triple (0,1,3) forces D at both odd rows. In the initial recurrence chart (w₀,w₁,w₂) modulo 2 their rows are w₀,w₁,w₀+w₁+w₂. For each root attaining the maximal Lagrange denominator D, the scaled inverse numerator row is w₀+w₂ modulo 2, because the two omitted roots are odd. Expressed in the (0,1,3) data this is y₁+y₃, with unit coefficients at both odd positions. It proves both lower requirements.

Any violating coordinate therefore admits an integral pair of targets agreeing on three surviving reports, so the other two reports can hide one fault on each of the two alternatives. The proof is about finite-precision sampling, not the exact Lean theorem.
