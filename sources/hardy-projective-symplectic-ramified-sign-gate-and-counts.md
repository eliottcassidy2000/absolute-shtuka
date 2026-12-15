# Ramified symplectic sign gate: exact threshold and scalar fiber

The [unramified Witt two-digit gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/46e0b94f989616025ed9a804fadf1ff0af3878c0/sources/witt-projective-symplectic-central-return-two-digit-gate.md) scales with absolute ramification, not with the matrix rank.

Let K be a finite extension of Q_2 with common uniformizer π, e=v_π(2), and residue field of size q. Let L/K be unramified of degree h, with generator σ. A symplectic clock T=Aσ on an even positive rank has scalar return T^h=λI, λ=±1. A symplectic projective frame at precision π^k exists exactly when
    Norm(c)=λ,   c²=1    modulo π^k.
The necessity is that projective conjugation inside the symplectic group leaves a scalar symplectic matrix. For sufficiency divide by c to obtain an honest cyclic action, then descend the perfect alternating form over the finite étale quotient extension and choose a symplectic basis. This uses alternating Gram–Schmidt, not division by two.

**For h even and λ=−1, the exact last good precision is k=2e.** For h odd the sign itself works at every precision. Every rank realizes the obstruction: take hyperbolic blocks diag(u,u⁻¹) with an integral unit u of norm −1.

## Root classification and counts

Write a=v_π(c−1), b=v_π(c+1) for an integral representative; the condition is a+b≥k. If a<e then b=a, and if a>e then b=e, while if a=e the other valuation is at least e. Equivalently the complete root groups modulo π^k are:
* k≤2e: 1+π^ceil(k/2) O_L modulo π^k.
* k>2e: the two disjoint cosets ±(1+π^(k−e) O_L) modulo π^k.

For every positive j the unramified norm on principal units of depth j maps onto the base units of depth j, also at finite precision: each successive layer is the surjective residue-field trace, so lift the desired norm one digit at a time. Hence at k≤2e a prescribed sign has exactly q^((h−1)floor(k/2)) correcting scalars, and both signs are attainable (they may coincide in the quotient). At k>2e each principal-unit norm is 1 modulo π^(k−e), which cannot equal −1 since k−e>e. The outer sign contributes its hth power. Thus for odd h either prescribed sign has q^((h−1)e) correcting scalars; for even h the positive return has twice that number and the negative return has none. These are counts of correcting scalars, not counts of symplectic bases.

For example K=Q_2(i) has e=2. Over its unramified quadratic extension a negative-return projective symplectic clock passes through π⁴ and first fails at π⁵. At π⁴ exactly four correcting scalars remain. Unlike the special-linear gate, increasing symplectic rank does not delay this sign obstruction. The residue quadratic refinement and its Arf type remain a separate obligation.
