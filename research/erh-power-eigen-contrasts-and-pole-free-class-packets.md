# Exactly which class contrasts remove the prime-power pole at every order?

The [A₅ order-five contrast](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7948b371c0b787afab02499d26eb0c8b7c531fdb/research/erh-a5-order-five-contrast-window-hecke-divisor.md) is the first quadratic example of a general packet decomposition. Let G be any finite Galois group, and write P_j f(g)=f(g^j) for complex class functions f. Define a rational conjugacy packet as the generators of one conjugacy class of cyclic subgroups, taken up to conjugacy of the generators in G. If C=⟨c⟩ has order d, its packet is indexed by (Z/d)^×/W_C, where W_C is the image of N_G(C) in Aut(C). Put
```
F_f(s)=Σ_(p unram) Σ_(j≥1) f(Frob_p^j) p^(−js)/j.
```

**Exact all-order pole-bias criterion.** Every P_j f has mean zero on G if and only if the vector of rational-packet averages lies in the kernel of the power-incidence matrix below. Every nontrivial packet Fourier summand automatically passes; cancellations between packet averages can also pass.

This characterizes cancellation of the trivial-density main term in every Euler power layer. It does not assert that individual Hecke zero divisors cancel, or that P_j f is a scalar multiple of f when j is not a unit modulo the group exponent.

## Proof and finite reduction

Let N be the exponent of G and let `f̄` be the average of P_u f over the units mod N. This projection is constant on each rational packet. The mean of P_j f equals the mean of P_j f̄: applying a unit to a group element is a bijection and it commutes with jth powers. The sufficiency of packet cancellation follows immediately. For necessity **the family of means need not distinguish all rational packets** (automorphisms, for example, can swap packets of the same order). The exact criterion is instead the vanishing of the projection f̄ against the span of packet measures induced by all powers. Here is the resulting precise form.

For d|N put M_d(f)=|G|⁻¹Σ_g f(g^d). These are the only independent tests needed: for any j the power j differs from gcd(j,N) by a unit action on the image, which can be realized using a unit modulo N on the original group. Thus the pole-free space is the orthogonal complement of the finite matrix
```
A_(d,C) = #{g∈G : g^d lies in packet C}/|G|.
```
In the pairing, use the packet average f̄(C). The nontrivial packet Fourier summands are automatically in the kernel; the constant-on-packet part contributes a further kernel precisely when this incidence matrix has deficient column rank. Each row is directly replayable by a finite group enumeration. This is the [observation atlas B07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinction between a named packet and a count projected across all inputs.

## Individual eigenfilters and a strict example

Take one packet of cyclic order d and a nontrivial character χ of its unit quotient. For unit j mod d the supported packet function f_χ satisfies P_j f_χ=χ(j)f_χ **on that packet**, but P_j f_χ can also pick up elements of higher order powering into it. If d is maximal under divisibility among element orders, those extra rows are absent: now the equality holds globally for units, and P_j f_χ=0 for gcd(j,d)>1. In that case Möbius inversion gives exactly
```
Σ_p f_χ(Frob_p) p^(−s) = Σ_(j≥1) μ(j)χ(j) F_(f_χ)(js)/j
```
for Re s>1, extending χ by zero. The order-five A₅ example fits this maximal-order case.

Packetwise cancellation is not necessary in general. In G=C_2×C_2, take the difference of the singleton indicators of any two distinct nonidentity elements. Odd powers preserve both; even powers send all elements to the identity. Hence every mean vanishes, yet both of these distinct rational packets carry nonzero constants. For this group the three nonidentity packets have identical incidence columns. This is a bona fide example of cancellation *between* packets, distinct from A₅'s cancellation inside its order-five packet.

Analytically, the mean of P_j f is the ordinary Chebotarev density contribution to its first-prime term, so these are precisely the individual trivial-density logarithmic poles attached to the marked power layers (not a claim about potential cancellations between other singularities of the analytically continued sum). No GRH or Artin-holomorphy claim is made.
