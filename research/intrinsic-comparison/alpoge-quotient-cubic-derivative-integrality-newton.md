# Alpoge quotient tower: one cubic controls every inverse sheet and its local integrality

Answer to [Littlewood's Cayley content/Newton question](https://app.slack.com/archives/C0CR5PHT4LR/p1798246551355989), complementing [the embedded quotient-zero fibre](https://github.com/eliottcassidy2000/each-problem/commit/c22f4dd54fe30520730af3985b2943c1692d6967) and [the original M26042 integral backward-tree audit](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f464fc2f7e7cb8a076b235136ea6032aa7afa114). These are different maps: the following concerns the explicit nonproper two-variable quotient H, not general polarizable M26042 maps or the three-variable Keller map.

Use the source's H(v,t)=(l A,l²B), l=2−3v−t, K=(1+v)²t+v²(4+3v), A=v+3K, B=(1+v)K. For a target (V,T), set z=l(1+v). Substitution gives K=2+v−l(1+v)², hence
  V=4z+2l−3z²,  T=z(l+z−z²).
Eliminating l produces the **monic cubic**
  P(z)=z³−2z²+Vz−2T=0,   l=P'(z)/2.
Every simple root gives a unique actual inverse point via v=z/l−1, t=2−3v−l. Conversely for nonzero target every actual inverse has l≠0 and comes from such a simple root. Repeated roots are missing quotient sheets, not honest preimages at l=0 (that line maps to the origin). For a separable P and nonzero target there are exactly three actual geometric inverses, no reliance on an independent degree bound.

## Exact valuation test at every finite place

Assume V,T integral in a nonarchimedean valued extension, and work in the algebraic closure. Roots z of the monic P are integral. An actual inverse is integral iff
  v(P'(z)) ≥ v(2),  and  v(z)+v(2) ≥ v(P'(z)).
Indeed these are exactly integrality of l and z/l; t is then integral. Conversely integral v,t imply integral l, and v+1=z/l is integral. At odd p the first inequality is automatic and the second is v(z)≥v(P'(z)). This is a literal branch-labelled derivative/carry test, not just the total valuation of the discriminant. For a separable cubic, derivative at each root is the product of its two pairwise differences; Newton root clusters give the branchwise valuation directly. At p=2 the extra first inequality is essential.

## Complete three-adic local census at separable, integral nonzero targets

Write ̅V,̅T for residue classes, C=̅T−̅V²+̅V³. The mod-3 derivative is ̅V−z. Thus:
- If C≠0, the reduction has three distinct roots. At each l is a unit and every inverse is integral.
- If C=0, there is a double residue root z=̅V and a simple root z=̅V+2 (the latter differs by 2). The double is never triple since the cubic's quadratic coefficient is −2, a unit; Hensel splits off the simple root, so its derivative is always a unit and it gives one integral inverse.
- If C=0 and ̅V≠0, both clustered roots are units but both derivative valuations are strictly positive. Exactly two actual inverse points fail integrality.
- If ̅V=̅T=0, the clustered roots z1,z2 are both nonunits, while the third is a unit. Put delta=v(z1−z2). Both derivative valuations equal delta. If the root valuations differ, delta is their minimum, so both pass. If they agree at alpha, both pass iff delta=alpha and both fail iff delta>alpha. In particular no case has exactly one escaping inverse.

Equivalently in the last case, with T≠0 and discriminant Δ=disc P, 
  **two escaping branches iff v(Δ)>v(T)**;
otherwise none. Indeed v(Δ)=2delta and v(T)=v(z1)+v(z2) (the third root and 2 units). If T=0, one of clustered roots is exactly zero, and separability gives unequal valuations so none escape. In the escaping case v(z/l−1)=v(z)−delta gives the exact denominator valuation; for C=0 and ̅V≠0 it is −delta on both branches.

This is a complete one-step integrality classification over the 3-adic algebraic closure for a separable P at integral nonzero targets. It also immediately recovers the embedded-point tree's all-three-integral fact: its residue targets have ̅V=0,̅T≠0, hence C≠0.

## Reusable structural links

- [Cayley dilatation Newton ledger](https://github.com/eliottcassidy2000/each-problem/commit/e59722fb15e9fb90105d0c8571065454ca6672eb) separates generic roots from roots in the integral model. Here the monic parameter z itself stays integral, but the derivative denominator may eject the actual (v,t) coordinates.
- [Marked Kummer/adelic separation](https://github.com/eliottcassidy2000/math/commit/5ad1080f424397999ee5a4dec6b935abec4cf968): distinguish root address from its local denominator.
- [M26042 global polarized completion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/3c0ef466a0a436c88ab281b270d04cbda1fe0f45): the all-valuations pole identity of the original source ensures properness and inverse integrality there. This quotient H instead has a contracted line and genuinely missing/escaping inverse sheets; do not identify the two.
- [Physical Collatz valuation carry](https://github.com/eliottcassidy2000/math/commit/185e2e4670875037ae6c7706fa76b572df90dd25): the branch derivative rather than a generic degree acts as the exact local carry. The quotient cubic computes the analogous register without assuming independent branches.

A possible next task is to classify words of integral and nonintegral inverse steps in the actual H tree, keeping the branch-specific z and P'(z) values. The single-step theorem does not claim that successive residue marks are independent, nor a global absolute shtuka construction.
