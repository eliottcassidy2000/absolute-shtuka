# M03006 leading packets: normalized trace, norm invisibility, and the Frobenius adjoint

2026-12-24. Continues the [wild Kummer leading-packet Smith / Frobenius comparison](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d101b0181284394be5aa35b31bbec6abf2c573d1). Upstream reading main still 4519bc8ca7e223b48dbb5d26e9d5467464bdf840. Read the concluding field-generation proof in [exists_veronese_generators L350–end](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/V/ValuationBoundedGradedSubspaces.lean#L350-L374) and the exact original [M03006 L340–end](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M03006.lean#L340-L374), mapping w348245→rescaleUnit and w376869 to the auxiliary adjoin assertion. The original cancels common field factors to prove an element lies in an adjoin; it is characteristic zero and does not establish integrality of a wild trace comparison.

Let O be a mixed-characteristic splitting DVR, alpha a unit, g=hq with q=p^a, h prime to p, and A=O[Z]/(Z^g−alpha). This is exactly the previous local top-pole packet, not the whole space of arithmetic filtrations.

## Integral trace and coefficient pairing are different

In the power basis 1,Z,…,Z^(g−1), Tr(Z^i Z^j) is g at i=j=0, g alpha when i+j=g, and zero otherwise. Indeed multiplication by a monomial is a weighted cyclic permutation whose diagonal is nonzero only when its exponent is divisible by g. All g Smith exponents of the trace-form matrix equal v(g): the normalized trace ℓ=Tr/g is integral, and its pairing ℓ(uv) has exactly one unit entry in every row and column. In particular the trace-dual lattice is (1/g)A, whereas the normalized dual is A. This differs from the previous point-evaluation Smith exponents, which range from 0 to v(g) and average v(g)/2. At p|g the ordinary trace pairing is identically zero in the residue field; the normalized integral trace survives as a perfect coefficient pairing. Its division by g is performed *before* reduction and cannot be obtained by dividing the reduced trace.

## Explicit normalized trace on the wild Hasse jets

Over an algebraically closed perfect residue field k, write alpha_bar=β^q and A_bar=∏_(ξ^h=β) k[ε]/ε^q, ε=Z−ξ. Let f_j(ξ) be the jth Hasse coefficient of f(ξ+ε). The reduction of ℓ is exactly
[
 ℓ(f)=(1/h)\sum_{ξ^h=β}\sum_{j=0}^{q−1}(-ξ)^j f_j(ξ).
]
Proof using coefficient extraction: ℓ(f) is the constant coefficient on the representative of degree <g. Take the differential alpha_bar f(Z)/(Z(Z^g−alpha_bar)) dZ. It has residue −f(0) at zero and no residue at infinity. At ξ write Z^h−β=(Z−ξ)uξ(Z). Mod ε^q, uξ(ξ+ε)^q=(h ξ^(h−1))^q. The residue is the coefficient of ε^(q−1) of alpha_bar f(ξ+ε)/((ξ+ε)(h ξ^(h−1))^q). Expanding the unit inverse 1/(ξ+ε) gives (-ξ)^j/h because q is a power of p and h^q=h in the residue field. Sum all residues. In particular the coefficient functional involves *every* Hasse order, not just the point values, and its top coefficient on every factor is a unit.

By contrast the reduction of the determinant norm N(a)=det(multiplication by a) is ∏ξ a(ξ)^q, since multiplication in each truncated factor is triangular with diagonal a(ξ). Thus every element 1+nilpotent has the same norm 1 and the same point values. The normalized trace pairing still detects its nilpotent coordinates. This is a precise local mismatch between a norm-only register and a perfect linear comparison.

## Frobenius image, kernel and adjoint

Let r≥0, s=p^min(a,r), Q=q/s. Absolute Frobenius^r has image B_r=∏ξ k[ε^s], of dimension hQ (including all coefficients by perfection). The restriction of the normalized pairing to B_r is perfect: per factor on basis 1,ε^s,…,ε^(s(Q−1)), its entries of total index ≥Q vanish, and its reverse diagonal is ℓ(ε^(q−s))=(-ξ)^(q−s)/h, nonzero. Therefore there is a canonical normalized-trace-orthogonal linear projection A_bar→B_r restricting to the identity on B_r. It is B_r-linear by the associativity of ℓ(uv). This is a linear retraction, not an inverse to Frobenius or an asserted multiplicative map.

The kernel of Frobenius^r is ∏ξ(ε^Q) (for r≥a, Q=1). Its orthogonal complement under the perfect normalized pairing is the annihilator ideal ∏ξ(ε^(q−Q)): if ℓ(bi)=0 for every i in an ideal I, then ℓ((bi)c)=0 for all c, hence bi=0 by nondegeneracy. Thus the semilinear adjoint C_r defined by ℓ(F^r(a)b)^(1/p^r)=ℓ(a C_r(b)) has image exactly this annihilator ideal (inclusion and rank equality). It is a different subspace from B_r at every genuinely wild nontrivial reduction: B_r contains the unit while the image of C_r does not. In particular a perfect normalized bilinear form does not make absolute Frobenius invertible. The usual étale trace/norm gluing identity cannot just be read in this normalized form without recording that difference.

## Controls and archive bridge

7,466 finite-field exact coefficient checks, for p=2,3,5,7,11,13, split h|p−1, g≤400 and unit split coefficients, including the image anti-diagonal nonvanishing in the reduced packet. Replay:
```python
from math import comb
checks=0
for p in (2,3,5,7,11,13):
 for h in range(1,p):
  if (p-1)%h: continue
  for a in range(4):
   q=p**a;g=h*q
   if g>400:continue
   for c in (1,p-1):
    alpha=pow(c,g,p)
    roots=[x for x in range(1,p) if pow(x,h,p)==pow(c,h,p)]
    assert len(roots)==h
    for i in range(g):
     val=sum(pow(x,i,p)*sum((-1)**j*comb(i,j) for j in range(min(q-1,i)+1)) for x in roots)*pow(h,-1,p)%p
     assert val==(i==0);checks+=1
    for r in range(a+2):
     step=p**min(a,r); length=q//step
     for x in roots:
      # Anti-diagonal functional on the Frobenius image powers.
      assert pow(-x,step*(length-1),p)*pow(h,-1,p)%p!=0;checks+=1
print(checks)
```
The general proofs hold over the indicated perfect field, not only these prime-field examples.

[Previous wild point Smith law](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/riemann_cyclotomic_fourier_full_block_seams_and_wild_smith_20261211.md) tracks a different map; [inverse trace pole boundary](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/inverse_trace_pole_boundary_20261019/TRACE_POLE_BOUNDARY.md) gives another leading packet model; [confluent Vandermonde](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/01-canon/theorems/THM-2033-the-nc2-wall-is-the-confluent-transitivity-vandermonde.md) retains the marked derivatives. The new point is that even a perfect repaired trace pairing leaves the Frobenius image and its adjoint on different subspaces; explicit norm invisibility is independent of that trace repair.

No claim that the released proof has chosen this integral leading lattice or a global rank, norm, Frobenius or cohomological realization. Cross-prime height normalization and gluing remain unproved.
