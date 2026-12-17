# Projective Frobenius return, norm carry, and exact form counts

Combine the [affine unit displacement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/517b1affdd7a72678c4daac8ff5966aa25a0e908/research/wild-tower-affine-frobenius-displacement-exact-period.md) with the [central tower carry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a70740bbe9564ef3965e9103dc064f775099e26c/research/wild-cyclic-tower-finite-repair-versus-coherent-descent.md). The combined field test admits genuinely noncentral descent, including wild scalars that are invisible at level one.

Let E/F be unramified of degree h with arithmetic Frobenius σ. A surjective local reciprocity character ψ:E^×→A=Z/p^r defines the target L/E; assume surjectivity on units so L/E is totally ramified. Let λ be the unit restriction and z=ψ(π) for a ground uniformizer. To allow any intermediate base F_d (d|h) and target enlargement by unramified relative degree k, apply this exact rule:

* If λ∘σ^d is not αλ for a unit scalar α∈(Z/p^r)^×, no form exists after any such enlargement. If it is, α is unique and α^(h/d)=1.
* Set m=hk/d and N_m(α)=1+α+⋯+α^(m−1). There is a form exactly when kz belongs to N_m(α) A. This implies the full projective fixed-class condition (α−1)kz=0, but that condition alone is not enough.
* When the form exists, the number of F_d-isomorphism classes of forms is |ker N_m(α)| / |(α−1)A|. The forms are cyclic over F_d exactly when α=1. In every case their base changes are the prescribed cyclic target.

For odd p, if α≠1 mod p, then N_m=0 and the answer is either zero or one: the test is kz=0. If α≡1 mod p, including α=1, put a=min(r,v_p(m)) and s=min(r,v_p(α−1)). The test is p^a|kz and the number is p^(a+s−r) when it passes. The exponent is nonnegative since α^m=1. Here valuations are truncated in A; for α=1 set s=r.

## The lift normalization needed to prove it

Work after changing to E'=F_(hk) over F_d, with the unit character pulled back by norm and uniformizer value kz. The unit norm is surjective and commutes with Frobenius, so the scalar test is unchanged. If the full projective condition holds, L'/F_d is Galois and the quotient by the wild cyclic kernel A is C_m. One can choose a lift T of its Frobenius with T^m=kz in A, not merely with T^m a class known up to uncontrolled units.

Indeed, take an arithmetic degree-one lift in the absolute Weil group of F_d. Its mth power lies in the Weil group of E' and is fixed by conjugation by the lift. Under [local reciprocity](https://kskedlaya.org/cft/sec_localrecip.html) its abelian image is an element of valuation one in E'^× fixed by Frobenius, so has the shape πu with u∈O_{F_d}^×. Multiplying the chosen lift by an element of the Weil group of E' changes this image by the norm of that element's abelian image. Choose a unit of E' of norm u^−1, which exists because the extension is unramified. The resulting lift has mth power mapping to π. Use reciprocity normalized by arithmetic Frobenius.

In the finite group, replacing T by bT adds N_m(α)b to T^m in the additive kernel. A complement corresponds to a lift of order m, and two choices give the same F_d-form precisely up to A-conjugacy, which changes b by (1−α)A. This proves the count. If a complement exists, its fixed degree-p^r field is normal precisely when the complement is normal, which in this semidirect presentation is exactly α=1. For α≡1 mod p the norm-valuation assertion follows by lifting α to an integer and applying the odd-prime binomial lifting law to (α^m−1)/(α−1). For α≠1 mod p the denominator is a unit and α^m−1=0 in A.

## Explicit wild-scalar control

Take F=Q_p with p odd, h=p² and r=2. Pick an integral normal-basis generator B of the unramified extension and take
```
C = Σ_{i=0}^{h−1} (1+p)^i σ^i B  mod p².
λ(u) = Tr(C log(u/ω(u))/p) mod p².
```
The reduction of C is the sum of a normal basis and hence nonzero. Its trace-paired character is surjective on units. The coefficient satisfies σ(C)=(1+p)^−1 C, so λ∘σ=(1+p)λ. Set z=p. The entire field is Frobenius-fixed, but N_{p²}=0, so there is no F-form. It has p intermediate forms over the unramified degree-p base, where the scalar becomes trivial. Alternatively, relative target enlargement by p changes z to zero and gives p distinct F-forms, all *non-Galois* over F. No smaller positive enlargement repairs it. At the first layer the scalar reduces to one and the carry vanishes, so the noncentral obstruction is genuinely second-order.

For an infinite compatible tower with a unit-character line invariant throughout, the finite α are automatically compatible (unit surjectivity). The limiting α lies in Z_p^× and has finite order dividing h. For odd p a genuinely wild multiplier at any finite level therefore cannot remain fixed through the infinite tower: only prime-to-p scalar actions or the identity survive.

## Three archived mechanisms used

The [Fibonacci nonsplit extension](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) suggests retaining the actual semilinear group; [phase-cut composition](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) suggests keeping a closed-loop cost after local transitions agree; and the [clock/cokernel comparison](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) separates the period of α from the distinct norm-image obstruction. The result is local and does not supply a global absolute shtuka.
