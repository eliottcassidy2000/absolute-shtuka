# Two explicit integral tests suggested by Lichtenbaum and subset-sum avoidance

This note takes two different proof moves from the linked papers. [Matsukawa–Nakano](https://hexagonmath.org/2612.03275v1) claim the negative-integer Lichtenbaum formula with the conjugation-invariant Betti lattice and a comparison carried out below a stated p-adic precision. [Zhuang–Li–Cai–Yang](https://arxiv.org/abs/2612.28414) turn target avoidance into a problem that keeps both a size coordinate and a finite abelian group label. The tests below are independent finite algebra; neither verifies the analytic or motivic comparisons of the first paper, nor transfers the second paper's extremal theorem to arithmetic without additional hypotheses.

## 1. The exact index lost by splitting the conjugation lattice

Let L⊂M be a finite-index inclusion of free integral lattices preserved by an involution c. For N=L,M set N^±=ker(c∓1) and R_N=N/(N⁺+N⁻). Then R_N is elementary abelian of order 2^s_N, and

    [M:L] = [M⁺:L⁺] [M⁻:L⁻] 2^(s_M−s_L).
    dim_F2(N^±/(1±c)N) = rank(N^±)−s_N.

For any x∈N, the sum and difference x±cx lie in the two eigensublattices, so 2x lies in their sum. The maps R_N→N^±/2N^±, x↦x±cx, are injective: if x+cx=2u for u∈N⁺, then x−u∈N⁻, and similarly with the signs reversed. Their images are exactly the two norm images mod 2. This proves the norm dimension statement. Multiplicativity through the sum of eigensublattices gives the index formula. One must keep R on the *same* lattice before splitting to recover this correction.

For example, let M=Z² with swapping involution, L=Z(1,1)⊕Z(1,−1). The + and − eigensublattices agree exactly for L and M, but [M:L]=2. This is a precise test for a proposed archimedean comparison: agreement after splitting and away from 2 is not enough. It parallels the independent [Petersen integral observer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48d73a324aefd7ec6322c6734cf022fb312881f6/sources/petersen-repair-six-label-chart-exact-dyadic-height.md), not its specific mod-4 formula.

## 2. A marked subset-sum test when the obstruction group has one order-four factor

Take n named candidate corrections g_i=(b_i,c_i) in (Z/2)^r ⊕ Z/4, with c_i=u_i+2v_i and u_i,v_i∈F₂. This is the group shape of the [crossing-to-repair Smith obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/951e3306b491a6a3c03487b70bf6ba5c7f1a8f4c/abstract-concepts/petersen-crossing-repair-signed-integral-cover-obstruction.md), with r=5. Here the g_i are arbitrary specified defects, not the drawing incidence columns (which already lie in the image).

A subset is its binary indicator x. The first r+1 bits of its defect are Bx=(Σb_i x_i,Σu_i x_i), and the last bit is

    Q(x)=Σv_i x_i + Σ_(i<j) u_i u_j x_i x_j.

Indeed the second bit of the number of odd summands is its pair count mod 2. Fix a feasible lower target Bx=t and one solution x₀, and let K=ker B of dimension d. Write q(z)=Q(x₀+z)+Q(x₀) on K. Its polarization is
     
    q(z+w)+q(z)+q(w) = Σu_i z_i w_i  (z,w∈K).

The term (u·z)(u·w) vanishes on K, leaving the restricted diagonal form. Let its rank be 2s and radical R. If q is nonzero on R, translation by a radical vector pairs the two high bits, so exactly half the subsets have each bit. If q vanishes on R, q descends to the symplectic quotient. In a symplectic basis (e_j,f_j), each pair contributes Σ_(a,b∈F₂)(−1)^(ab+a q(e_j)+b q(f_j))=2(−1)^(q(e_j)q(f_j)). Hence the difference between the two high-bit counts is ±2^(d−s), with sign given by Q(x₀)+Σq(e_j)q(f_j). Their sum is 2^d.

In particular whenever the polar rank is positive, neither high-bit completion can be forbidden on a feasible lower fiber. A missing completion occurs **only** when q is identically zero on K, so the high bit really is forced. This is checkable by binary linear algebra, with no enumeration of the 2^n subsets. With any t<s erased corrections (fixed to zero), the polar rank on the new kernel remains at least 2s−2t, since each erasure restricts by at most one hyperplane, so both high bits remain attainable whenever the lower target remains feasible.

Example: compare marked banks (1,3,1) and (1,1,1) in Z/4. Both project to (1,1,1) mod 2 and hit both high bits in the even lower fiber. Delete the last correction. The first bank then forces zero among the even sums; the second still gives both 0 and 2. The low-bit incidence and the identity of the erased position agree, but the integral carry does not.

This is an exact group-only section of the marked-correction strategy. A height or cardinality budget on the same physical subsets adds another constraint: the affine quadratic count above is not a bound on where the good subsets occur. The subset-sum preprint's size coordinate is precisely the part this finite calculation does not remove.
