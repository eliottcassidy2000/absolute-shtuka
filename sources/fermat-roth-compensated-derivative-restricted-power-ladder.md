# The compensated Roth derivative has an exact marked p-power ladder

This extends [Shannon’s bounded one-step transport](https://github.com/eliottcassidy2000/math/blob/9cea62b27c13ba40dd456decc56ee6eb65b2ef1d/research/absolute_shtuka_roth_all_depth_graph_derivative_bounded_membership_transport_20261215.md) and [Euler’s first vertical return](https://github.com/eliottcassidy2000/math/blob/59f543a4b622fa3c32815546cec822b56802bc78/research/roth-compensated-derivation-p-curvature-vertical-mark.md) to every retained digit. It gives the exact derivative polynomial needed to isolate an address, at explicit cap increases. No claim of room inside the original caps or nonzero terminal evaluation.

## Compensated action and closed ladder

At fixed characteristic p let X,Y,Z be the length-n Witt variables as in the [original named address ring](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M36453.lean#L32-L71). For a Witt unit A act by
```
 (X,Y,Z) ↦ (AX, Y, Z+F(AX,Y)−F(X,Y)).
```
These actions commute and fix the whole Witt difference L=Z−F(X,Y), not only its zero set. Let D take the coefficient of t of the pullback for A=1+[t]. Write q_j for Shannon's first-order shift polynomials, and P=p^(n−1), g=x_0 f_X(x_0,y_0). Let T_i be the coefficient of ε of the action of 1+V^i([ε]), ε²=0, for each 0≤i<n.

**Exact identities**
```
 D^(p^r) = Σ_(0≤i≤min(r,n−1)) T_i .
 T_0 = D ;   T_i = D^(p^i) − D^(p^(i−1))  (1≤i<n).
```
In particular T_i fixes all input and output coordinates below i, sends x_i to x_0^(p^i) and z_i to g^(p^i), and takes y_j to zero. On a coordinate z_j with j≥i, the formula is g^(p^i) q_(j−i)(z_i,…,z_j), and it is zero for j<i; analogously on x_j. Here the graph-correction coefficients are actual marked companion moves, not independent flags.

**Proof.** Write m=p^r. D^m on a polynomial is the coefficient of t_1⋯t_m in the commuting product action ∏(1+[t_j]). Set all t_j=t and read the coefficient of t^m. The exponent tuples of total m split into orbits under cyclic permutation of the m positions; coefficients agree within each orbit, and every non-singleton orbit has size divisible by p. The only singleton of total m is (1,…,1). Thus D^m is exactly the coefficient of t^m of the pullback for (1+[t])^m.

In the Witt binomial expansion of (1+[t])^m−1, the kth term is binom(m,k)[t^k]. The integer binomial has p-adic order r−v_p(k), because binom(m−1,k−1) is a unit mod p. Multiplying a Witt integer by [t^k] multiplies its i-th coordinate by t^(k p^i). Thus a term first appears at order k p^(r−v_p(k))≥m, with equality exactly at k=p^s. For this k its one surviving coordinate modulo t^(m+1) is i=r−s and the coefficient is binom(m−1,p^s−1)=1 mod p by Lucas. Since products of the perturbations are zero at this precision, adding the terms gives one t^m in every coordinate from 0 to min(r,n−1), or the sum of the matching isolated infinitesimals. Reconstructing the coefficients from integer ghosts checked 485 coefficients, across 55 coordinate cases and p=2,3,5.

For the individual coordinate formula, multiplying V^i([ε]) by X uses the usual Verschiebung identity and gives V^i([ε x_0^(p^i)]) in this square-zero ring. The corresponding first-order change in F is V^i([ε g^(p^i)]), using the derivative of F as a Witt polynomial. Addition of this infinitesimal leaves all digits below i fixed. In the ghost identities beyond i, the fixed lower contributions cancel and the remaining identities are exactly the shift in the truncated Witt string starting at coordinate i. This gives the q formula.

## Optimal polynomial order, and sharp cost of each named direction

The minimal polynomial of D on the ambient polynomial ring, over the fixed coefficient field, is
```
 (T^p−T)^P = T^(p^n) − T^P.
```
The upper relation follows from saturation of the ladder. For sharpness it suffices to use the X variables. There D^P is the ordinary Euler operator on x_0 and fixes the positive coordinates: the all-ε perturbation of a Witt unit is [1+ε]−1, as follows from the universal integral ghost components p^j ε. On X multiplication by [1+ε] scales x_j by (1+ε)^(p^j), giving the stated Euler action. Let N=D−D^P; it commutes with D^P and fixes x_0. For every 0≤s≤n−2, N^(p^s)=−Σ_(i>s) T_i. Apply N^(P−1)=∏_(s=0)^(n−2)(N^(p^s))^(p−1) to ∏_(i=1)^(n−1)x_i^(p−1), in decreasing s. At each step all higher variables have been removed; the lowest surviving index of the summation acts by the isolated nonzero partial and removes that power with factor (p−1)!. Thus the result is a nonzero power of x_0 times a unit. Multiplying the test by x_0^a for a=0,…,p−1 gives length-P chains for all p distinct semisimple eigenvalues. This also handles n=1 with the empty product. Consequently the displayed degree-p^i polynomial for T_i cannot be shortened **as a polynomial in D over the coefficient field**. This is not a bound against other available reads.

In Shannon's normalized balanced weights, T_i has exact ordinary degree increase p^i(d−1)/P and exact discounted increase p^iκ/P when g is nonzero and κ≥0 (multiply the latter by λ when restoring the source scale). The upper bounds follow from the q degrees on z_j and zero increase on x_j,y_j. Equality is witnessed on the *specified output variable z_i* itself; its image is exactly g^(p^i). This is an operator norm, not a cost every polynomial pays. When g is zero in the field the Z correction vanishes and the claimed sharp positive cost does not apply.

The [actual null recursion](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L78-L101) has two weighted product branches and the relation term. For n≥2, T_i kills the powered head factors; it also kills the full substituted relation space. Apply Leibniz separately on each displayed product, then intersect: increase the ordinary output and multiplier caps by p^i(d−1)/P and all discounted stage caps by p^iκ/P, leaving the relation cap unchanged. This is the same bounded induction as Shannon's, now for the individual address, not for an undifferentiated sum. In the other slot the corresponding Y-axis family commutes with this whole tower (the scaling actions and graph-difference corrections compose). No chart change, branch coefficient field change, or guarantee that actual source caps afford the increment is asserted. The i=n−1 operation in particular costs the full κ at that location, even though a one-step compensated move costs κ/P.

## Exact all-depth loss when a rebasing moves the marked point onto an axis

[Ramanujan's depth-two adapted-frame test](https://github.com/eliottcassidy2000/math/blob/54794ece967ca49ee76780664658b1f6a146a767/research/ramanujan_roth_adapted_axis_vertical_return_smith_defect_20261215.md) gives the tail exponents (0,p). In depth n, work over the DVR at the new axis x'_0=0 with y'_0 a unit; compare only **vertical** moves (those killing the two heads). Assume the old marked heads are both units there, and the rebasing is a Witt linear automorphism with determinant a Witt unit. It identifies the vertical tangent modules integrally: its head map depends only on heads, and the inverse has the same property. The graph-tangent output is fixed by these input moves and the chosen graph difference, so it does not add independent coordinates to this tangent module.

In one slot the columns of the vertical return bank are a unit lower-triangular matrix (the diagonal entries are q_0=1) times the diagonal of (head)^(p^i), 1≤i<n. This is the exact column formula above. The original bank transports a full basis, since both old heads are units. The new bank has therefore exactly the relative Smith exponents
```
  0 repeated n−1 times, followed by p,p²,…,p^(n−1).
```
Including the two head moves instead gives n zeros and 1,p,…,p^(n−1). In particular total vertical loss is (p^n−p)/(p−1); replacing rows inside the smaller lattice cannot fix it. At least n−1 additional primitive directions are necessary, by reduction at the axis. Exactly n−1 unrestricted compensated translations in the missing input slot, one at each higher index, suffice: replace the rescaling-supported coefficient x'_0^(p^i) at each i by 1 and change Z by the corresponding actual change in F. This constructs directions on the unrestricted graph, not their admission to the released bounded recursion.
