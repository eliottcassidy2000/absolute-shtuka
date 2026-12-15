# Ramified projective fixed stabilizers stop losing digits at a sharp uniform cutoff

The [unramified no-loss gluing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e4ffedd102df9d3a6b657f7356c81c504960067/sources/witt-projective-special-linear-unequal-budgets-no-extra-loss.md) does not hold at all shallow ramified digits, as the [rank-four fourth-power witness](https://github.com/eliottcassidy2000/math/blob/660fe8376060d662957e5e681980dcd1b9ff1a59/research/fermat-fixed-projective-fourth-power-nonlifting-ramified-20261215.md) shows. There is however an exact uniform finite cutoff for the extra obstruction, even if the field lacks roots of unity.

Let L/F be unramified cyclic over an arbitrary ramified base, τ its generator, and e=v_π(p). Put J=floor(e/(p−1))+1, t=v_π(n), and M=J+t. For every k≥M the reduction map
```
O_F^× ∩ (O_L^×)^n  →  (O_F/π^k)^× ∩ ((O_L/π^k)^×)^n
```
is onto. In particular, whether any shallow fixed determinant mark has an exact lift is decided by lifting it to this **one** modulus π^M; deeper searches add no obstruction. The rank-four example over Q₂(i) has e=2, t=4 and M=7 and fails precisely at the cutoff, so it cannot be uniformly lowered.

## Correct the marked root, not only the determinant

Choose x in O_L^× whose nth power represents the given determinant mod π^k. The ratio δ=τ(x^n)/x^n belongs to U_k(L) and has norm 1 by telescoping. Thus log δ has trace zero, and −log δ/n lives in π^(k−t)O_L with trace zero. In a finite unramified cyclic extension, τ−1 maps O_L onto the trace-zero submodule, with no division by the extension degree. To see this first reduce mod π: the kernel of τ−1 on the residue field is its fixed field and the trace is onto, so the image is exactly the trace kernel. Lift successively, dividing each trace-zero residual by π; completeness gives a solution. The same argument works on π^(k−t)O_L.

Take y in that ideal with (τ−1)y=−log δ/n. Since k−t≥J, x'=x exp(y) is defined, (x')^n is fixed **exactly**, and it equals x^n modulo π^k. This corrects a particular named root modulo π^(k−t) along with the determinant modulo π^k. No root-distance assumption is needed, and the trace-one argument also covers wild relative degree dividing p.

## Consequence for unequal digit budgets

An H-projective-fixed matrix with an SL representative at precision k≥M now lifts to an exactly H-projective-fixed matrix with an SL representative, as in the unramified base argument. In fact the root correction proof keeps its determinant lift at the old precision, so the projective fixed-frame ratio needed in the digit-by-digit gluing is available without losing any earlier projective digits. Therefore the active-bank tests at later budget endpoints suffice **once one compatible initial frame through M has been obtained**, rather than merely independent local frames for lower levels. Below the cutoff a compatibility gap may already exist; this argument does not declare those gates sufficient. The same bound J+t underlies the [scalar return seed test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb715594a7419f5003d03b5aa9ae132a0e0b0182/sources/witt-scalar-return-all-ramification-bounded-seed-and-exact-fibers.md), but here the input is a fixed nth-power determinant and the repair uses an additive trace kernel, rather than a prescribed scalar norm fiber.
