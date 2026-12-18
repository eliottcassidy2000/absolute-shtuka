# Exact intersection over exponents in one original Witt sector

The [depth-three local normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md) handles one value of e in one of the three matrix sectors of the original Lean certificate. Here is an exact simultaneous count for **every prescribed subset of e=2,…,p−1 in one fixed sector**, with independently prescribed thresholds. It allows both original slot-weight bounds in the identity or swap sector. It does not compute the intersection across the three different matrix sectors.

## Block coordinates

Use the same adapted coordinates U_0,U_1,U_2,V_j, raw order w_e and cutoff p² g_e. Put X=U_0^(p²) U_2 and Y=U_1^(2p). The cancellation factor at exponent e is X−c_e Y, with c_e=(e−1)/(2e) in K. In the ordinary monomial U_0^a U_1^b U_2^d V^α record

    S=a+p b+p² d,   H=b+2p d,   α=(α_0,α_1,α_2).

For fixed (S,H,α), the admissible values of d form a consecutive integer interval [d_0,d_1], since b=H−2pd and a=S−pH+p²d must be nonnegative. Let L=d_1−d_0. Every monomial in the block factors by the same monomial U_0^(S−pH+p²d_0) U_1^(H−2p d_1) U_2^d_0 V^α, with the residual polynomials given by the degree-L homogeneous forms in X,Y. Evaluation at Y=1 identifies the latter with polynomials F(Z) of degree at most L.

For each e, use the triangular basis (X−c_eY)^j Y^(L−j), j=0,…,L, multiplied by the common factor. Its members have raw values eS−pH+p²j. Distinct j cannot cancel. Moreover different blocks cannot cancel: expanding these members into the previously proved no-cancellation basis never changes the block indices (S,H,α), since X,Y and the new relation share both gradings. Equivalently, the original basis itself is homogeneous for these two U gradings and for the V exponent vector.

## Simultaneous condition and dimension

For each e ask for w_e ≥ p²g_e, and set

    h_e=max(0, ceil((p²g_e−eS+pH)/p²)).

In this block the e-th constraint is precisely that (Z−c_e)^(h_e) divides F(Z). The constants c_e are distinct for 2≤e<p, because the map is (1−1/e)/2. Thus the simultaneous condition is divisibility by the product of the specified root powers. The exact block contribution is

    max(0, L+1−Σ_e h_e).

A basis is the product times 1,Z,…,Z^(L−Σh_e), homogenized back to degree L and multiplied by the common factor. The global answer in this sector is the sum over allowed blocks. Any total-weight bound applies blockwise. For v=0 or 1, the adapted sectors only leave the slots alone or swap them, so the two separate slot-weight ceilings also apply blockwise: their degrees before dividing by p² are S and Σ_j p^j α_j, in the corresponding order. Any nonpositive vanishing threshold, including e=1 when T,s≥0 in the original inequalities, imposes no restriction.

Example: at p=5 the block S=50,H=10,α=0 is spanned by X,Y (L=1). Ask each selected exponent for one extra order digit of size 25 above its baseline eS−pH. Each single exponent leaves one line, but any two distinct exponents leave zero, because they require distinct root factors in a degree-one polynomial. The three cancellation roots at e=2,3,4 are 4,2,1 modulo five.

This is an intersection result for the actual exponent-indexed local vanishing tests in [M01690](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37), conditional only on the cited depth-three normal-form calculation. It is not an intersection across the shear, swap and identity sectors. In particular the adapted shear does not preserve the separate original slot bounds blockwise; the full simultaneous certificate still requires comparing these subspaces after changing coordinates.

## Two matrix sectors really can be intersected at full depth

Let W be the one-slot polynomial space cut off by the original slot-weight ceiling and let A⊆W be the single-slot subspace obtained by applying all the preceding exponent constraints. The ambient two-slot space is W⊗W. In the identity sector the constrained subspace is A⊗W: the V-coordinate exponents are free and cannot cancel in the valuation test. In the swap sector it is W⊗A. Hence the intersection of both full-depth sectors is **A⊗A**, of dimension (dim A)². To see equality, extend a basis of A to one of W and inspect the tensor basis. With asymmetric individual sector thresholds the same argument gives A_left⊗A_right. If an additional total degree cutoff is imposed, take the corresponding truncated convolution of the two graded dimension records instead of a square.

## A slice with all three sectors simultaneously

Restrict to polynomials in the bottom Witt digits x,y alone. In any one sector the order is e times the multiplicity along that sector's collapsed linear form: the other coordinate and the leading center coefficient are independent generic residues, so there is no equal-order cancellation. This bottom-digit statement holds for every positive e, regardless of its residue mod p. The three forms are x,y,x+y, as read from the inverse matrices in [M34780](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L12-L37). Put a=max(0,max_e ceil(p²g_e/e)). The full three-sector intersection on this slice is the divisibility condition (xy(x+y))^a | P. The three linear forms are distinct and pairwise coprime. With integer degree ceilings N_x,N_y on the separate bottom variables, the exact dimension is max(0,N_x−2a+1)·max(0,N_y−2a+1), since the forced product has degree 2a in each variable. No claim is made that this slice attains the full-depth three-sector count.
