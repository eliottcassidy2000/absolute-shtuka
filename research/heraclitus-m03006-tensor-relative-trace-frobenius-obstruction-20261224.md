# Kummer leading packets: relative trace fusion has a sharp common-prime Frobenius obstruction

2026-12-24. Extends the [normalized trace and Frobenius-adjoint leading packet](https://github.com/eliottcassidy2000/absolute-shtuka/commit/37431f491f4765f5d35dc4ae0ce458604ba90bc7). Checked upstream reading-edition main unchanged 4519bc8ca7e223b48dbb5d26e9d5467464bdf840 and reread actual [rescaleUnit common-degree denominator multiplication / exists_veronese_generators](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/V/ValuationBoundedGradedSubspaces.lean#L260-L315) and [original M03006/w831843 L260–315](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M03006.lean#L260-L315). The original common denominator s·u combines two homogeneous pieces by valuation inequalities in characteristic zero. The local arithmetic tensor comparison below is our extension, not a decoded Lean field asserting tensor compatibility.

## Exact relative degree and normalized trace

Over a mixed-characteristic DVR O take unit leading coefficients α,β, and packets A_g=O[Z]/(Z^g−α), A_h=O[Y]/(Y^h−β). Let B=A_g⊗A_h. The product register W=ZY generates C=O[W]⊂B, free of rank l=lcm(g,h), with W^l=α^(l/g)β^(l/h). In the monomial basis of B, W powers have distinct labels H=<(1,1)> in G=Z/g×Z/h, so the claimed C basis is independent. The relative rank is d=gcd(g,h); indeed (1,0) generates G/H of order d, so 1,Z,…,Z^(d−1) is a free C basis. The unit Z^d belongs to C because (d,0)∈H. Explicitly choose k≡d mod g, k≡0 mod h; W^k differs from Z^d by an O-unit. Thus B=C[Z]/(Z^d−unit).

Multiplication by a pure monomial shifts cosets in G/H; its trace is zero unless the coset vanishes, when it is d times the monomial. Consequently the normalized relative trace E=Tr_(B/C)/d is integral: exactly the projection onto H-graded monomials. Its C-bilinear pairing E(a b) is perfect, by the unit antidiagonal calculation as in the single packet, even at primes dividing d. The ordinary relative trace has the scalar factor d. Global coefficient trace normalizes compatibly: (Tr_(C/O)/l)◦E=Tr_(B/O)/(gh). Division precedes reduction.

## Sharp Frobenius defect on the fused register

Reduce over a perfect residue field k of characteristic p. Let F^r be absolute Frobenius^r on the algebras, and Δ_r=E F_B^r−F_C^r E (semilinear); E denotes the reduction of the normalized integral trace. Then
    rank_k Δ_r = 0 if r=0 or p∤d;
    rank_k Δ_r = l / gcd(l,p^r) if r≥1 and p|d.
In the second case im Δ_r is the *entire* F_C^r(C). This is not a small error supported at one vanishing point.

Proof: F^r sends each monomial of label x∈G to a unit multiple of the monomial of label p^r x. The effect on coefficients is the perfect-field semilinear automorphism. For x∈H the two compositions coincide; for x∉H the second is zero and the first is nonzero precisely when p^r x∈H. If p∤d the quotient G/H of order d has no p-torsion, so no nonzero coset is killed. If p|d, ker(p^r:G→G) contains an element outside H: its p-torsion already contains C_p×C_p but H is cyclic. Consequently every element of p^rG∩H has some preimage outside H, even when it also has a preimage inside H (add the non-H kernel element). Finally p^r G∩H=p^r H: a diagonal label j requires divisibility by p^min(v_p(g),r) and p^min(v_p(h),r), jointly the same divisibility in Z/l. Hence the monomial image and dimension are precisely as asserted.

This result is compatible with the exact absolute image ranks. Writing a=v_p(g), b=v_p(h), their ratio on tensor packet versus product register is
    rank(F_B^r)/rank(F_C^r)=d / p^min(min(a,b),r).
The extra register shrinks exactly by the common wild factor. Perfect relative trace pairing and relative dimension agreement do **not** imply functorial Frobenius compatibility.

## Split retractions versus symmetric self-gluing

Over an algebraically closed field normalize the chosen leading roots so both monomial generators have α=β=1. There exists a noncanonical multiplicative retraction B→C fixing W: choose integers u,v mod l with gu=0 mod l, hv=0 mod l, u+v=1 mod l, which is possible because l/g and l/h are coprime. Send Z→W^u and Y→W^v. This commutes with absolute Frobenius as a ring map, but is not the normalized trace E, and depends on chosen coordinates.

Even this repair cannot always be made exchange-symmetric. For g=h even at p=2, if an algebra retraction R:B→C is invariant under swapping Z and Y, then W=R(ZY)=R(Z)^2. But W is not a square in C=k[W]/(W^g−1): the derivation d/dW passes to this quotient because g=0 in k, and gives derivative 1 on W and zero on squares. Thus no such symmetric multiplicative retraction exists, even after splitting the coefficients. For equal g odd, the symmetric retraction Z,Y↦W^u with 2u≡1 mod g works. This is a literal odd/even gluing distinction, not an assertion about every possible bundle descent datum.

## Controls and crosswalk

25,600 exact label-image controls at g,h≤32, p=2,3,5,7,11, r=0,…,4. The group-label calculation verifies the ranks, including image containment in the diagonal Frobenius image.

```python
from math import gcd,lcm
checks=0
for g in range(1,33):
 for h in range(1,33):
  d=gcd(g,h); l=lcm(g,h)
  H={(i%g,i%h) for i in range(l)}
  assert len(H)==l
  for p in (2,3,5,7,11):
   for r in range(5):
    q=p**r
    image={(q*i%g,q*j%h) for i in range(g) for j in range(h) if (i,j) not in H and (q*i%g,q*j%h) in H}
    expect=l//gcd(l,q) if r>0 and d%p==0 else 0
    assert len(image)==expect;checks+=1
    imgH={(q*i%g,q*i%h) for i in range(l)}
    assert image<=imgH
print(checks)
```

The [single-packet Smith comparison](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/riemann_cyclotomic_fourier_full_block_seams_and_wild_smith_20261211.md) describes the cost of individual point labels; the [projective rank-two prefix tree](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/absolute-shtuka-rank-two-minor-valuation-ferrers-tree.md) separates local slot realization from simultaneous gluing; the [simplex character monodromy gluing](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/gauss-simplex-kummer-all-rank-character-kernel-antipodal-face-smith.md) supplies the distinct example where primitive characters must be retained across a quotient. Here the exact missing datum is the shared p-primary quotient register, even when both source traces were separately repaired.

This is a model for fused Kummer leading coefficient packets, not a reconstruction of the released characteristic-zero proof's actual arithmetic tensor structure or a cross-prime height inequality.
