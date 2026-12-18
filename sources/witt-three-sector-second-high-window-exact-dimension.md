# One more exact high-window strip in the three-sector Witt intersection

Extend the [binary high-window result](https://github.com/eliottcassidy2000/math/blob/885588c11ce084a8fe5112e1aaef24033b51e584/research/witt-depth-three-sector-intersection-exact-high-window.md). Work in homogeneous integral Witt degree D, with coordinates of weights 1,p,p², no separate slot caps, odd p, and 2≤e_j<p in each of the three sectors. Let h_j≥0 be integer raw cuts. The three collapsing head lines ℓ_j are distinct (choose the sign of the shear to match the source). Write I for a sector with

    e_I D−2p < h_I ≤ e_I D.

The dimension of the simultaneous filtered space is exactly

    Σ_(a=0,1) [D−pa+1− Σ_j m_(j,a)]_+,

where m_(j,a)=ceil(h_j/e_j) for j≠I, and

    m_(I,a)=max(0, ceil((h_I−a(e_I−1)p)/e_I)).

The second summand is identically zero in the previously known strict window h_I>e_I D−p.

**Proof.** In the [depth-three no-cancellation basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md) for sector I, the deficit relative to e_I times degree is 0 for the two head coordinates only if the term uses the collapsing head; the noncollapsing head V₀ has deficit e_I per power. The collapsing first Witt coordinate U₁ costs p, and U₂, the raised-order generator R, and noncollapsing coordinates V₁,V₂ cost at least 2p. No squared U₁ can occur at deficit strictly below 2p. Thus the space must consist of P₀(X₀,Y₀)+U₁P₁(X₀,Y₀), with each P_a homogeneous of degree D−pa. In sector I the normal form reads these two coefficients separately, with order a(e_I−1)p plus e_I times the order of the head line ℓ_I dividing P_a.

In either other sector j, U₁ is a unit with residue affine in the generic noncollapsing first Witt coordinate V₁ and nonzero linear coefficient. To see this, U₁ is the first higher coordinate of one of the three distinct linear slot combinations. In sector j its argument reduces to a nonzero scalar multiple of the noncollapsing slot; in the original three charts that scalar is ±1. Witt translation in that coordinate is linear in the higher slot variables plus a polynomial in head variables. After dividing P₀ and P₁ by their respective powers of ℓ_j, both leading normalized head coefficients depend only on the head residues. They cannot cancel against a nonzero affine function of the independent V₁ residue. Consequently the two P_a must each be divisible by ℓ_j^ceil(h_j/e_j). The total divisibility requirements are products of powers of three distinct linear factors, giving the stated binary-form dimensions independently for a=0 and a=1.

Example p=5, D=12, all e_j=2, and cuts (15,2,2), with I the first sector. The binary part has dimension 3. The extra first-coordinate part has dimension 1, from U₁ℓ_I^5ℓ_2ℓ_3. At h_I=16, this extra line disappears, while the binary dimension remains 3. This illustrates why a test made solely on heads can miss a degree of freedom even near the highest order.

The first-coordinate direction is genuinely new, but the formula does not incorporate separate slot bounds: as the [low-cut slot-cap calculation](https://github.com/eliottcassidy2000/math/blob/9d67a2e74ee0063d8e4d3fa21a5e12f7f9a19515/research/witt-depth-three-three-sector-low-cut-hilbert-series.md) shows, Witt carries can change those caps. This is a homogeneous local theorem, not a full certificate.
