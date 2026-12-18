# Trace fibers give precommitted erasure projections at every prime

The [binary cyclic trace bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md) uses the trace itself, which is binary. Over an odd field, use the **indicator of a nonzero trace fiber** rather than trace as the eigenvalue. The same carry geometry then works in base p, with exact shortest cycle length.

Fix a prime p and k≥2, put n=p^k−1, and let S be the cyclic shift on n names over F_p. For any nonempty B⊂F_p^× let
```
T(S)=Σ_(j=0)^(k−1) S^(p^j),    P_B = Σ_(b∈B) [1−(T(S)/b−1)^(p−1)].
```
Then P_B is a projection of rank |B| p^(k−1), with zero diagonal and directed support girth **exactly k**. It follows that it tolerates any k−1 precommitted name deletions over F_p. This gives each rank multiple of p^(k−1) by direct sums. It does not supply an integral lift or cover all feasible ranks.

## Spectrum and named support

Over F_(p^k), S has the n distinct nonzero field elements as eigenvalues. T evaluates to their field traces, and each bracket evaluates to 1 precisely on its named trace value and to 0 elsewhere. The trace is nonzero as a linear map since its representing polynomial has degree p^(k−1)<p^k; every nonzero trace fiber therefore has exactly p^(k−1) nonzero field elements. This gives the claimed rank and idempotence over the ground field.

Each indicator polynomial in T has constant term zero. A degree-j term in T, 1≤j≤p−1, has exponents represented by sums of j powers from 1,p,…,p^(k−1). All such sums are positive and strictly less than n; hence the shift expansion has zero diagonal. The degree-(p−1) coefficient of the sum is −|B|, nonzero in F_p, because b^(p−1)=1. The step (p−1)p^i is present for every i: its digit sum is p−1, and the only way to obtain the single nonzero digit (p−1) at i is by choosing that power p−1 times. There are no carries within a single term with fewer than p tokens.

## The base-p cycle test

A directed closed walk of length s has shift sum congruent to zero modulo n. Replace each step by a sum of at most p−1 powers as above. Whenever p equal powers occur, carry them to one of the next power, with the top wrapping to 1 because p^k≡1 mod n. This preserves the residue, decreases the token count by p−1, and never makes the list empty. At termination each of the k power slots has multiplicity ≤p−1. The integer sum is positive and at most n, so residue zero forces all k slots to have multiplicity p−1. The initial token count is at most s(p−1), hence s≥k. Conversely the k steps (p−1)p^i sum to n with strictly increasing partial sums below n, giving a simple k-cycle.

For every set J of at most k−1 deleted names the support induced on J is acyclic. Therefore I−P_B[J,J] is unitriangular in a topological order. Choose a factorization P_B=C A with AC=I on its image; the determinant identity det(I−A_J C_J)=det(I−C_J A_J) then proves survival under those precommitted deletions, with determinant exactly 1 over F_p.

For k=3,p=3, this gives rank nine on 26 names (or rank eighteen on the same names by taking both nonzero trace fibers), with two protected erasures. For p=2 it specializes to the original binary trace bank, including rank eight on 15 names with three protected erasures. The [rank/girth obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77d5fc82d94b7089b89c99f184ff35b746b53b11/sources/witt-three-precommitted-erasures-rank-four-impossible.md) shows why an arbitrary projection with the correct rank cannot substitute for a girth certificate.

## Transfer limits

The [(3ightarrow27) Paley return chart](https://github.com/eliottcassidy2000/math/blob/437de6075206ad3b6d638b4ea3af39e0b8871444/05-knowledge/results/1105_3315_moore_carmichael_gaussian_frobenius_20261208.md) gives a separate lesson about tracking a field action before passing to a scalar order. The [base-p normalized Witt tower](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fe5a904ea14ea31e133a3b00c97fcd353b2792ae/sources/witt-two-depth-normalized-frobenius-tower.md) uses p-power grouping in another exact comparison, but does not lift the projection. The [direction-erasure tensor bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/232d2d361513aa2536b9e0f53ad901e6a7b2672b/sources/witt-rank-one-tensor-support-and-direction-erasure.md) allows fresh Bézout coefficients, whereas the projections here use fixed coefficients. Changes of prime or truncation, an integral common projection, and the original Lean witnesses are not constructed.
