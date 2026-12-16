# Quadratic cyclotomic actions at every power of two

For n=2^m≥8 let F=K(ζ_n) be quadratic, with τ(ζ_n)=ζ_n^q and K of characteristic zero. Let L=F(√u) be quadratic over F and let ν=[N_(F/K)(u)] in K*/K*². The exact number of nth-power radicand classes generating the embedded L over K is given by:

| q mod n | Existence criterion | Number when it exists |
|---|---|---:|
| −1 | ν=1 | 2 |
| 1+n/2 | ν=[ζ_n^(2+n/2)] | 1 |
| −1+n/2 | ν∈{1,[−1]} | 1 |

Otherwise the number is zero. Thus the inversion result is not a general square-norm criterion: for q=1+n/2, a square norm always **fails**, and the unique allowed norm class is nonsquare.

## Proof

Write ζ=ζ_n and put μ=μ_n. If α^n∈K generates L, then the nontrivial involution of L/F sends α to −α (its multiplier lies in μ, which the involution fixes). In particular α=b√u, and t=α²=b²u belongs to F. Conversely such an α generates L iff t∉K, equivalently η=τ(t)/t≠1. Its nth power is in K precisely when η∈μ_(n/2). The ratio η has norm one.

For each of the three q in the table, every norm-one element of μ_(n/2) is a ratio τ(ζʲ)/ζʲ. This is immediate by comparing the exponents modulo n: for q=−1, q−1 has valuation 1 and q+1 is zero mod n; for q=1+n/2, the norm-one subgroup is {±1} and q−1=n/2; for q=−1+n/2, q−1 has valuation 1 and q+1=n/2, so both subgroups consist of the even powers of ζ. Consequently each allowable t is kζʲ for some k∈K*, and the generation test is (q−1)j not divisible by n.

There exists such a t in the F-square class of u for any particular j iff ν=[N(ζ)ʲ]. The forward direction is by taking norms. For the reverse, N(u/ζʲ) is a square. If its square root is c, Hilbert 90 writes (u/ζʲ)/c=v/τ(v). Thus u/ζʲ is in the F-square class of the base element k=cN(v). Then α=√(kζʲ) belongs to L, and its class is [(-1)^j k^(n/2)].

- q=−1: N(ζ)=1; j=1 and j=2 both pass. The [inversion theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4ea15d1442db1c1a82332b12a9f96c5bf9c43c8/sources/classgroups-even-power-inverted-cyclotomic-norm-gate.md) gives exactly two radicand classes, by the parity of the ratio on b when one takes u descended to K.
- q=1+n/2: only odd j pass. Here ζ² lies in K, ζ does not, so ζ² is nonsquare in K. Its odd power ζ^(2+n/2) is likewise nonsquare. Identifying the correct norm bit is essential.
- q=−1+n/2: j=1 and 2 both pass, and N(ζ)=−1. Also i∉K, so the two norm classes are distinct.

For either non-inversion action, once one root α succeeds, every candidate root β has the form bα with b∈F* and τ(b)/b∈μ norm-one. Every such multiplier equals τ(ξ)/ξ for some ξ∈μ, as verified above (the full μ-norm-one subgroup is already in μ_(n/2) here). Thus b/ξ∈K*, so βⁿ/a is a base nth power. This proves uniqueness, not just existence.

At n=8 the three quadratic fixed fields in Q(ζ₈) are Q(√2), Q(i), and Q(√−2), for q=7,5,3 respectively. Taking u=ζ₈, the latter two branches each give the unique radicand [−1] via ζ₁₆; the first branch permits two. Over K=Q(i), taking a nonsquare u already in K instead gives trivial norm class and no generator. Explicitly u=3 stays nonsquare in Q(ζ₈) (the quadratic subfields are just Q(i), Q(√2), Q(√−2)), so even the embedded field of degree four with u=3 is excluded.

Archive cross-checks: [cyclotomic coatom erasures](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ad715fc49a3e589da76956ea32d28c148fe337c/sources/artin-intermediate-field-coatom-erasure-exact-threshold.md), [opposite-port tower recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/opposite-port-regular-tower-recovery.md), and [the pinned comparison of even-power fields](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5db81e78606edaac140fd165ed9f4e5e9c9ad91b/sources/classgroups-composite-radical-fiber-cyclotomic-intersection.md) distinguish three ways a phase can survive quotienting. The only source step refined here is the embedded-field count.
