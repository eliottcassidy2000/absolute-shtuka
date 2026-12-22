# Arbitrary two-root multiplicities: four-state local denominator compiler

Extends the [prime-power ramified digit hull](./project03-ramified-unequal-prime-power-hermite-upper-digit-hull.md) to arbitrary positive multiplicities a,b, not just p-powers. Work over a finite p-adic extension with v(p)=1, two distinct nonzero integral roots alpha,beta, t=v(alpha-beta), z=v(alpha)>=0 on the first shore. Start from the independently derived exact local inverse formula in that note.

The score is max over u+j<=a-1 of (b+u)t+jz+v_p(j!)-v_p binom(b+u-1,u). Since z>=0, a maximum always occurs at j=a-1-u. Write A=a-1, B=b-1. Legendre gives the objective multiplied by p-1:

    (p-1)[(b+u)t+jz] + j-s_p(j)-s_p(B)-s_p(u)+s_p(B+u).

There is no need for a potentially long integer hull search: the exact maximum uses only four live states and O(p log_p(a+b)) arithmetic operations, independent of the multiplicity size except for its digit length.

## Four-state transfer

Process digit positions from lowest to highest. State (c,d) stores the borrow into A-u and the carry into B+u, each in {0,1}. Start at (0,0), score zero. At place P=p^i, choose u-digit x in 0..p-1 and calculate

    j_i = A_i-c-x mod p,    c' = 1[A_i-c-x<0]
    y_i = B_i+d+x mod p,    d' = 1[B_i+d+x>=p].

The digit contribution is

    (p-1)P(x t+j_i z) + P j_i-j_i-B_i-x+y_i.

Keep the largest score per next state. Pad A and B with one leading zero digit, terminate at (0,0), and add (p-1)b t. Divide by p-1. The swapped shore (b,a,t,v(beta)) gives its corresponding maximum. Take the larger. This is an exact rational computation, so ramification needs no floating comparison.

Each legal u<=A corresponds bijectively to one accepted word: final borrow zero is exactly that inequality; final carry zero ensures that all digits of B+u are counted. Conversely any accepted word is a legal integer u. The transfer adds the positional values of u,j and all four digit sums, proving the formula directly. Store predecessor edges for all tied scores to retain every optimizing jet, or count them by addition on ties. Replace each scalar score by the convex hull of its (t,z,constant) coefficients if the desired output is a piecewise-linear chamber decomposition, rather than one scalar evaluation; the four-state DAG remains an exact representation even when that hull is large.

For fixed-point evaluation no assumption of p-power multiplicities or integral collision depth is required. For the p-power ladders the DP and the earlier explicit hull are compatible, but the DP does not need the hull's very special digit structure.

## Replay

Compared the DP against all u=0..a-1 in 12,500 exact integer-weighted cases: p=2,3,5,7; a,b=1..25; (t,z) equal to (1,0),(1/3,0),(3/5,2/5),(8/12,7/12),(0,0). Every case matched. In this replay all scores are multiplied by the common denominator of t,z.

## Three archive transfers

* [Pascal forcing tiny digit automaton](https://github.com/eliottcassidy2000/math/commit/85cfbeaf45a2adc01e88a932c6493b0db8ca0c5f) stores precisely the borrow state across digits. Here we use the max-plus rather than counting semiring.
* [Moving Habiro tame character digit law](https://github.com/eliottcassidy2000/math/commit/8a24ecf54666337a21fadf8851e4ea7f651708b5) retains local digit state lost by total valuation. Here the simultaneous carry and borrow, not either alone, retain the inverse jet's digit-dependent score.
* [Shared Gilbreath one-borrow bank](https://github.com/eliottcassidy2000/math/commit/374836938ecc537892a7c99af62d17010808ef14) separates additional precision from physical support. Here all precision-dependent roots of the local inequality use the same finite state space; changing collision depth changes only edge weights.

This is a compiler for the two-root local inverse bound, not a global comparison/height theorem or Lean formalization.
