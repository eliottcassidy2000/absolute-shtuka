# Project 11: the actual terminal read and its dual certificate

**Answer to the witness question.** The released vanishing predicate observes a scalar evaluation of a null polynomial, not the residues used to witness its factor memberships. It still requires one and the same polynomial to meet **every** named factor cut. These are different requirements.

## A source trace through the lowering proof

* [Integration/Vanishing.lean, lines 148–185](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L148-L185) defines the relation image, the two upper cuts with the intersection over factors, and the terminal universal evaluation over the prime-field closure. The Witt depth sets the coordinate domain. The terminal result is equality in the coefficient field, not a demand for an integral tuple modulo p^n.
* [VanishingFromLoweredSystem.lean, lines 38–59](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/ExplicitBounds/V/VanishingFromLoweredSystem.lean#L38-L59) quantifies over **point lifts** satisfying the scaled congruence modulo p^n. It picks one such point, splits P into old a and fresh b, kills a by induction, and uses the lowered evaluation on the homogenized image of b. The quantified point coordinates are not factor-membership coefficients.
* [StageMembershipLifting.lean, lines 66–79 and 184–222](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/ExplicitBounds/S/StageMembershipLifting.lean#L184-L222) works one factor f at a time to prove membership of the **same** explicit weighted homogenization of b in the lowered cut. The coefficient choices certify inclusion. No chosen residues for these coefficients occur in the statement. [TorusRescalingEvaluation.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/ExplicitBounds/T/TorusRescalingEvaluation.lean#L164-L181) transfers scalar vanishing back at the congruent point.

## An exact dual read at a fixed prime

Work over the source coefficient field; take a finite monomial menu containing the expanded supports for the stage under consideration. Let C be the common output upper-cut space and let W_f be the image of the allowed coefficient blocks for factor f, including relation and old terms. Let E be the evaluation functional. The stage output is C intersected with all W_f. Therefore the stage vanishes iff there is a decomposition

    E = e_cut + sum_f e_f,       e_cut|C = 0,  e_f|W_f=0.

This is the annihilator identity for intersections in a finite-dimensional vector space. It can be checked without choosing any particular membership coefficients. Equivalently, put the independent slots into the simultaneous equalizer A and extend E by zero on the witness slots. Then vanishing is exactly rowspace membership of this extended read, or equality of the ranks of A and A with the read appended. Conversely, a nonzero stage evaluation gives a simultaneous counterexample normalized to E(G)=1 by multiplying the output and all its witnesses by one scalar. Induction using N_(j+1)=N_j+fresh_j makes terminal success equivalent to vanishing on each fresh stage under the given recursive presentation.

There is no general license to drop any factor in the dual decomposition. In the ordinary finite linear model take basis vectors x_1,…,x_k, C the whole space, W_f the coordinate hyperplane x_f=0, and E the sum of all coordinates. The full intersection is zero and every omitted factor gives its unit vector with evaluation one. This models the logical necessity of joint membership, not the assertion that a particular source Witt stage realizes all those hyperplanes.

## How the guard calculation changes for an explicitly lifted observer

For a **fixed** integral presentation A and integral read row e (zero on the witness slots), the read at p^h vanishes on every solution at p^(h+t) iff

    p^t e ∈ rowspace(A mod p^(h+t)).

Proof: Smith diagonalization over Z_p reduces a constrained column of valuation v to a readable variable divisible by p^max(0,h+t−v). Annihilating that ideal modulo p^(h+t) is exactly the requirement that the dual coordinate is divisible by p^min(v,h+t). Free coordinates require zero modulo p^(h+t). This identifies the whole annihilator with the row module and applies to p^t e. Thus the [full-output guard](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ce8e77ae4801bbe5487238eb4da1b39ce96e582/notes/weil-project11-sharp-marked-output-witt-lookahead.md) can overcharge the actual scalar observer. This statement about lifted matrices is separate from automatic p^n lifting of the original Witt coefficient field, which has characteristic p.

## Archive routes and remaining gap

* [Hidden mixed directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) is the proper-face warning. Here it is realized as an exact joint-vs-omitted-factor witness.
* [Finite-window monomial menu](https://github.com/eliottcassidy2000/translations/blob/2e50a55acdac03bde7301f99008c1f5214942382/sources/project11-first-fresh-finite-prime-common-monomial-menu.md) shows how to compile the first local stages into an integral CRT presentation. One may append the actual E_p at each place and use the dual test there, but CRT changes heights and does not supply the source estimates or the actual arithmetic supply of successful primes.
* [Projected Frobenius compatibility](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) is a separate named-lift question. A scalar annihilation test cannot certify a map to the Frobenius twist.

This checks the pinned source statements and proof flow, not a fresh Lean build or a proof of the invoked uniform prime-selection bound.
