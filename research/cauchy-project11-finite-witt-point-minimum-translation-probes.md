# Project 11: finite Witt-point kernels need one difference per residue-field basis element

[The formal first-coordinate kernel](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b65e36799670c9192a3e8a92e145b47d46c494f9) tests divisibility of polynomial exponents. Its differential coefficient operators do not descend to the ring of functions on finite Witt points. There is a different, exact finite analogue, and its **minimum number of convolution probes** can be proved even allowing arbitrary linear combinations of translations. This is a finite algebra comparison, not a global descent or identification of a missing source construction.

## The coefficient obstruction

On W_d(F_q), where q=p^m, the zero function X_0^q−X_0 has formal first translation coefficient −1 in the first Witt coordinate (the first coordinate adds). So formal coefficient extraction is not well-defined on finite-point functions, even though each fixed finite translation is. In the other direction, evaluating the formal subring of p^r-th powers of the variables gives *all* point functions: coordinatewise Frobenius is a bijection of the finite point set, and polynomial interpolation on the product field grid is surjective. These formal and finite kernels are not the same object.

## Finite point readout and its sharp minimum

Let L be any coefficient field of characteristic p, A=W_d(F_q) with addition, and fix 0<=r<=d. Choose an F_p-basis beta_1,...,beta_m of F_q and put g_i=[beta_i]. These g_i form a Z/p^d-basis of A: they span modulo p, since multiplication by p on Witt points is Verschiebung after the bijective Frobenius and pA is precisely the zero-first-digit subgroup. Surjectivity mod p lifts at each digit by successive subtraction and division by p, and source and target have size p^(md).

On all L-valued functions on A, put D_i=T_(g_i)−1. Then in characteristic p

    D_i^(p^r) = T_(p^r g_i) − 1.

Their common kernel consists exactly of functions constant on cosets of p^r A, that is, pullbacks of arbitrary functions on W_r(F_q). Its L-dimension is q^r, with W_0 the one-point group. If r<d exactly m probes are necessary even in the larger class of arbitrary L-linear combinations of translations. If r=d no probe is needed.

For the lower bound use R=L[A]=L[U_1,...,U_m]/(U_i^(p^d)), with U_i=T_(g_i)−1. The module of point functions is the coefficient-pairing dual of R: the joint kernel of convolution operators a_1,...,a_n is exactly the orthogonal complement of their generated ideal. Indeed vanishing of a_j f at all basepoints says that f pairs to zero with every translate of a_j, hence with its entire principal ideal. The target annihilated ideal is I=(U_i^(p^r): i=1,...,m), since these differences generate exactly the coset-invariant kernel. For r<d the indicated monomials give a basis of I/𝔪I, where 𝔪=(U_i); no one is divisible by a positive-degree monomial times another. Thus at least m generators are necessary. This rules out replacing a basis of finite translations by one arbitrary convolution when m>1. It does not impose a lower bound on arbitrary linear projections unrelated to translation.

The same argument works for several lanes of residue degrees m_l and lengths d_l, with different depths r_l: the output dimension is the product of q_l^(r_l), and the exact minimum probe count is the sum of m_l over lanes where r_l<d_l.

## The full budget curve for a single lane

For k convolution probes that must retain every desired coset-invariant function, the smallest possible kernel dimension is

    p^(md − (d−r) min(k,m)).

Let N=p^(d−r). Each candidate a_i belongs to I, so a_i^N=0 by Frobenius and the coordinate nilpotence: every monomial of I contains one U_j to exponent at least p^r. Regard R as a module over L[Z_1,...,Z_k]/(Z_1^N,...,Z_k^N), mapping Z_i to a_i. The dimension of its quotient by the maximal ideal is precisely the joint kernel dimension, by duality. Nakayama's lemma says that this many elements generate R as a module, so dim R is at most N^k times the joint kernel dimension. For k<=m the k coordinate probes U_1^(p^r),...,U_k^(p^r) attain the bound directly by counting surviving monomials. For k>=m one can use the full basis and the target dimension q^r is unavoidable. This also proves the one-probe W_2(F_4) bound without enumeration.

## Exact small check

For W_2(F_4) at r=1 on F_2-valued functions, the ring is F_2[U,V]/(U^4,V^4), the ideal is (U²,V²), and the desired kernel has dimension 4. A single admissible probe has square zero (every term contains U² or V²), so its rank is at most 8. U² attains this; hence the single-probe minimum kernel dimension is 8, not 4. Two basis probes achieve 4. An exact enumeration of all 4096 candidates in the ideal gave kernel dimensions and multiplicities 8:3072, 10:768, 11:96, 12:128, 13:24, 14:6, 15:1, 16:1.

## Archive dictionary

The [integer Newton translation annihilator](https://github.com/eliottcassidy2000/absolute-shtuka/commit/58bf51f920fbef151f970d15f55d48a944681a7b) keeps the polynomial filtration and starts with the prime-subfield integer shifts; here the larger finite field requires a full residue-field basis. The [wire-cycle audit](https://github.com/eliottcassidy2000/math/commit/330c78fad82890eb3f2026e0e567236eaae27b73) keeps named independent constraints before combining them; here the invariant is the ideal's generator space I/𝔪I, not the number of convenient formulas. The [endpoint-retaining cospan](https://github.com/eliottcassidy2000/math/commit/047aa3575c2f9574fb41ecb5ec5965579e1ca7b6) warns that an operator can fail under passage to a quotient: the explicit polynomial X_0^q−X_0 supplies the exact failed descent here. No statement about the original Lean comparison on its weighted spaces is inferred from the finite function result.
