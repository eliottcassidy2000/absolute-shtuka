# A marked tournament realizes the all-prime shift cost

The [trace ideal reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88d99e6ad949f528147d9f6f12bb1a14e2e62bba/sources/project11-colliding-product-trace-ideal-exact-shift-toll.md) gives the exact fixed-product comparison in terms of D and traces of a companion matrix C. Here is a tournament realization with an exact characterization of what the unmarked trace loses. It works with integer, possibly signed weights. It is not a claim about an unweighted tournament invariant or the terminal M05058 existence theorem.

## Inflate a directed triangle and distinguish one shore

Use three D-vertex shores L, M, R. Orient all cross-shore arcs in the cyclic direction, and complete the within-shore arcs arbitrarily. Give weights C_ij to L_i→M_j, delta_ij to M_i→R_j, and delta_ij to R_i→L_j. All within-shore weights are zero. Thus even a diagonal of C is represented by a physical cross-shore edge, not a self-loop. The weighted tournament matrix under this order is
```
T = [0  C  0;
     0  0  I;
     I  0  0].
```
Let E_L be the projection on the distinguished shore. Then T³=diag(C,C,C), and for every j≥0,
```
tr(E_L T^(3j)) = tr(C^j),    tr(T^(3j)) = 3 tr(C^j).
```
Nonmultiples of three have trace zero. These are integral equalities and commute with reduction in the very same frame. The weight product on each of the marked three-step routes recovers C_ij exactly, so the full marked model is reversible before the trace compression. No other choice is made at ramified primes.

The ideal from the first D marked returns, including the zero-th return D, determines the least scalar for every prime/depth comparison. At primes other than 3 one may erase the shore mark and divide the trace by 3 locally. At 3, exactly one extra digit of the unmarked trace is sufficient, and one is necessary in general for that readout. The quotient can otherwise suppress a genuine terminal shift cost: at precision 27 the full unmarked traces of U^27 and U^25(U−3V)(U+3V) coincide at every length. For the latter, odd power sums vanish and the second power sum is 18; all higher even ones are divisible by 27. Multiplication by 3 hides the 18. But the shift condition modulo 81 charges scalar 1 for U^27 and scalar 3 for the split product. The marked second return separates them already modulo 27.

More generally an h-cycle of shores (h≥3) with one C transfer and all other transfers identity gives h times the trace if no shore is marked, at a loss of v_p(h) digits. This does not need identical transfer matrices on all shores: for different compatible rectangular transfers, cyclic matrix-trace identities give the same multiplicity on every shore. Algebraically this is why a coarse all-vertex sum cannot distinguish the basepoint's contribution from the number of phases in its orbit.

A companion walk has an even smaller description before inflation: in the companion convention with subdiagonal ones, it follows the spine until its last column. There it chooses a signed coefficient, closing a directed cycle with a marked length. The familiar identity −t(det(I−tC))'/det(I−tC)=Σ_{j≥1}tr(C^j)t^j pairs the coefficient register (cycle closing) with the return register (closed walks). All operations are formal integral power series. The degree/zero-th mark supplies D, which cannot in general be omitted from the cost.

The original theorem has an additional weighted null-space membership and evaluation guard. The construction here gives a literal tournament dictionary for one local-to-global cost input, not a proof that the necessary named witness exists.
