# Project 03: which original roots can shifted power packets recover?

The original assembly [M28172](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M28172.lean#L33-L77) invokes grouping for one residue class, then uses the **original** generating tuple for the discriminant. The grouping interface [M75280, w525530](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M75280.lean#L92-L104) outputs nonzero grouped coefficient polynomials. The following describes what *additional shifted groupings* would determine; it does not claim that the source reads them or that its Lean proof has been rebuilt.

## Undo the reindexing before comparing phase coefficients

For a fixed nonzero powered base beta, let alpha_j be the distinct original roots with alpha_j^L=beta. In the residue class t, the grouped coefficient at beta is

    C_t(X) = sum_j alpha_j^t P_j(L X+t).

Use zero at the beta address when the packet omits that coefficient. Compare in the same index frame: B_t(Y)=C_t((Y-t)/L). Then

    B_t(Y) = sum_j alpha_j^t P_j(Y).

It is the change of index as well as the retained shift label that matters. For example if exactly one nonzero coefficient is present, B_1/B_0 recovers its original root, including its sign, even when L is even. B_0 by itself does not do that. If both signs are possible with arbitrary coefficients, B_0 and B_1 recover the weighted pair: P_++P_-=B_0 and alpha(P_+-P_-)=B_1. The rephased reads may be interpreted over K(Y); the recovered weights happen to lie in K[Y].

## Sharp fixed bank for an unknown active support

Let D be the number of distinct possible original roots above beta in the field of the observation model, and allow at most s nonzero weights, with all polynomials unrestricted. The least number of fixed named phases sufficient to recover the weighted support is **min(D,2s)**. Consecutive phases starting at zero attain it: a difference of two such spectra has at most min(D,2s) active roots, so the corresponding initial Vandermonde square is invertible. At most L phases are necessary since D≤L. For the converse, k<min(D,2s) arbitrary fixed phase rows have a nonzero kernel vector supported on at most k+1 columns. Split that support into two sets of size at most s and write the vector as the difference of their weight vectors. Even constant coefficients give indistinguishable inputs. This lower bound is for the abstract polynomial packets; it does not enforce integer initial data or Galois constraints.

One can decode without a list of candidate roots if the upper bound s is supplied and 2s consecutive phases are used. Form the s×s Hankel matrix (B_(i+j)); its rank is the number r of active roots because it factors as a rectangular Vandermonde, invertible diagonal of the nonzero weights, and its transpose. The first r×r block is invertible. Solve the recurrence with leading coefficient one using B_0,…,B_(2r−1), factor its degree-r polynomial, and invert the first r Vandermonde rows for the weights. The labels are roots of that recovered polynomial, not choices of a branch in each phase.

## The source's full generating field can be larger than the recoverable one

An original root with zero coefficient remains invisible **even if every phase is read**. For instance the two possible generating tuples (1) over Q and (1,sqrt(2)) over Q(sqrt(2)), with weights (1) and (1,0), give the same grouped packets for every modulus and residue but have distinct field discriminants. Thus no shift bank alone replaces the original discriminant premise. See the [integral-generator discriminant proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00c7a70101c3f442d96be02ec06ce5252db28bff/sources/heraclitus-project03-integral-generator-discriminant-shortcut-20261215.md).

There is a natural smaller rational recurrence field if the original sequence is separately known to be rational. Normalize the original coefficient polynomials by the common denominator D0 over K, write r_j for one plus their actual degrees, and put F=Q(active alpha_j). The first M=sum r_j rational values give a square confluent Vandermonde system for these normalized coefficients; its determinant is nonzero (or use the initial-zero independence interface in [M75280](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M75280.lean#L24-L31)). Since the entries and outputs lie in F, the normalized coefficients lie in F. To get integral coefficients there, multiply by the relative norm Norm_(K/F)(D0). Its quotient by D0 is integral, being the product of the other conjugates in a normal closure. The product lies in F, so it is integral in F. This gives the active-root field a valid integral lift, with a potentially larger denominator budget, not a free substitution of the smaller discriminant into the original numerical bound.

The useful distinction is between **active weights recoverable from marked shifts** and **inactive generators that no observation of the sequence can name**. This is the arithmetic version of recording the marked comparison before quotienting, but in the inactive case the missing generator must be kept as separate input.
