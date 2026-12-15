# A dyadic sign survives a determinant-one Frobenius seam

This is a same-place algebraic calibration of the [unramified scalar-norm seam](https://github.com/eliottcassidy2000/absolute-shtuka/blob/230ddbe555f1c4bbf80b231dfc1181631f4115d9/notes/unramified-scalar-norm-seam-20261215.md), not a construction of the released object's gluing. It answers the dyadic companion of the odd-prime determinant-one test.

Let R be the integers of the unramified extension of degree f of Q₂, let θ generate its Galois group, and work mod 2^k. Write r=2^a b (b odd) for the rank. Suppose the linear arm has determinant one and the active Frobenius arm commutes with it up to scalar κ. Then κ^r=1. A scalar repair preserving the determinant must solve θ(v)/v=κ^(-1) in the r-torsion of the unit group.

Split units into odd-order Teichmüller units and principal units. On the odd part the criterion is membership in (θ−1) μ_g, g=gcd(b,2^f−1). Explicitly, if θ is x↦x^(2^e) on residues, this is κ_T^(g/gcd(g,2^e−1))=1. Since gcd(e,f)=1, gcd(g,2^e−1)=1, so all eligible κ_T are correctable. (The same holds when f=1 since g=1.) The principal part has the following exact criterion:
- If a=0 it is trivial.
- If a≥1 and k≤a+1, every principal unit is r-torsion and norm one is necessary and sufficient.
- If a≥1 and k≥a+2, norm one is necessary, and there is one extra requirement: the principal part of κ must be +1 mod 4. In particular κ=−1 in even unramified degree has norm one and is repairable as an ordinary scalar seam but not under the determinant-one constraint at these depths.

Proof of the last two claims. For any w=1+2x, w²=1+4(x+x²), so every power 2^a belongs to 1+2^(a+1)R. At short depths the claim follows from principal-unit Hilbert 90: norm onto the principal units of the fixed ring follows by lifting one digit at a time with the surjective residue trace, and kernel and θ−1 image have equal size by counting. At long depths, if w^(2^a)=1 mod 2^k then x+x²=0 in the residue field: otherwise v₂(w²−1)=2 and each further squaring raises valuation by exactly one, yielding a+1<k. Thus w≡±1 mod4. Divide out this fixed sign and apply the logarithm on 1+4R. The principal r-torsion is exactly
```
{±1} × (1+2^(k−a)R)/(1+2^k R).
```
Its coboundaries are +1 mod4. On the displayed second factor the logarithm identifies the norm with trace on 2^(k−a)R/2^k R. Trace is onto (by digit lifting), and θ−1 has kernel the fixed-ring quotient (one can use unramified Witt digits), so its image equals the trace-zero kernel. This proves sufficiency on the prescribed r-torsion, not merely on the whole unit group. In the integral inverse limit the principal torsion is just ±1 and a nontrivial such sign is never a determinant-preserving coboundary.

Concrete witness over the unramified quadratic extension: G=[[0,1],[−1,0]], F=diag(1,−1)θ. Then det G=1 and FG=−GF. The criterion rules out determinant-preserving scalar repair mod 8 and deeper (a=1, so k=2 is still on the short side), and in the limit. This is a retained sign, not an entropy or a Haar-frequency read.
