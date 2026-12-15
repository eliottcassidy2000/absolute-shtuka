# A valuation envelope for every coupled fixed-field Frobenius staircase

Consider the [marked shift model](https://github.com/eliottcassidy2000/math/blob/e597b784acd36b4524a462fdc2ecb336b48642ce/research/frobenius-transient-arbitrary-coupled-orders-index-bound.md): A=Q_p×K^r, with K/Q_p a fixed finite extension, and
```
F(a,x_1,...,x_r)=(a,a,x_1,...,x_(r-1)).
```
A unital full Z_p-order O must satisfy F(O)⊂O and F(z)−z^p∈pO. Write e,f for the ramification index and residue degree of K. If **e≤p−1**, the unique largest order among all coupled orders is
```
Z_p + (0 × ∏_(i=1)^r π^[1+e(r-i)] O_K)
```
where Z_p is diagonally embedded. Its base-p index exponent in Ω=Z_p×O_K^r is exactly
```
f [r+e r(r−1)/2].
```
In particular the golden quadratic over Q_5 costs **r² at every length**, not just when p exceeds total rank. For arbitrary fixed K the leading term is still fe r²/2 with at most an O_(K)(r) difference between the lower and upper bounds below. This applies to a shift between copies of *one fixed field*, not to a cyclotomic tower of changing fields.

## Proof

Subtract the scalar diagonal. The resulting kernel L=ker(O→Z_p) is a full lattice in 0×O_K^r. The induced shift S on L is zero after r steps, and mod pL it is x↦x^p. Therefore every element of L/pL is nilpotent. Each projection followed by reduction mod π is a ring map from L/pL to a field. It kills every element, so the minimum valuation m_i on the ith projected lattice is at least 1, *without peeling off earlier coordinates*.

The (i+1)st coordinate of Sx−x^p is x_i−x_(i+1)^p. It belongs to the (i+1)st projection of pL, so every x_i has valuation at least
```
m_i ≥ min(p m_(i+1), e+m_(i+1)).
```
If e≤p−1 and m_(i+1)≥1 the second entry is the smaller one. Thus m_i≥1+e(r−i) and O lies in the stated product-ideal order. The latter is admissible: shift of the preceding ideal is contained in p times the next ideal, and pth powers of each ideal also lie in p times itself because (p−1)a≥e for a≥1. The scalar diagonal has a^p≡a mod p; mixed binomial terms are multiples of p in the same coordinate ideal. This proves existence and maximality by inclusion, not just equality of indices.

For general e put s=ceil(e/(p−1)), and let F_0(a)=min(pa,a+e). Then O is contained in the corresponding envelope with depths F_0^(r−i)(1). On the other hand, the [earlier filtered leading-coordinate argument](https://github.com/eliottcassidy2000/math/blob/e597b784acd36b4524a462fdc2ecb336b48642ce/research/frobenius-transient-arbitrary-coupled-orders-index-bound.md) forces each leading-coordinate lattice into π^s. Summing the bounds on the successive indices therefore gives
```
f Σ_(j=0)^(r−1) max(s, F_0^j(1)) ≤ log_p[Ω:O].
```
The product profile s+ej realizes the companion upper bound. If τ=ceil(log_p s), the iteration is p^j through j=τ and p^τ+e(j−τ) thereafter. Thus the two sums differ by at most f r(s+eτ−p^τ). We do not assert that the wild-ramification envelope is itself an admissible order.

The useful distinction is between projecting the whole marked lattice and projecting after a coordinate elimination. The first can price a long shift directly, while the second improves the terminal cutoff. Read in light of [Fermat nested quotient cuts](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fermat-phase-quotient/nested-cut-staircase.md), [modular wedge frieze and five-torsion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/frieze-shear-wedge-five-torsion-and-relative-sign-descent.md), [Pollock next-digit capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/common-shift-ternary-pollock-capacity.md); the transfer is the nested constraint plus one retained valuation register, not an equivalence with those examples. This is a local integral transport statement, not the global section estimate for absolute shtukas.
