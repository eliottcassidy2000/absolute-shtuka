# Equality in the Witt socle bound forces a graded étale split

Suppose N is a finite-dimensional commutative associative nilpotent algebra over a perfect field of characteristic p. Put m=p^r≥3, d=dim span{x^m:x∈N}>0, and assume N times this span is zero. If dim N=md, then after scalar extension the associated graded algebra for the power filtration is a direct sum of d positive-degree truncated lines:
```
gr N over an algebraic closure ≅ ⊕_(i=1)^d t_i Kbar[t_i]/(t_i^(m+1)).
```
Here the ith coordinate products with other coordinates vanish. This characterizes the associated graded equality case, not necessarily the original filtered algebra and not an assertion about which Lean witnesses achieve equality.

By the [Cartier generic rank theorem](https://github.com/eliottcassidy2000/math/blob/1d39270848b832f2229bcc05d0a113468088e68b/research/witt-all-prime-socle-eggert-via-iterated-cartier.md), over a suitable extension multiplication by one u has at least d full length-m Jordan blocks. It is nilpotent of order at most m by the socle assumption. Equality means these are its only blocks. Work over an algebraic closure, on which one can choose such a u since the nonvanishing generic minor defines a nonempty open set.

Frobenius mth power kills N²: a product (xy)^m=x^m y^m vanishes and the mth power is additive. Therefore the dimension of N/N² is at least d. But uN⊆N² and has codimension d by the Jordan count. Thus N²=uN. By induction N^j=u^(j−1)N for 1≤j≤m+1. Each graded layer through m has dimension d and multiplication by u identifies each layer with the next until degree m.

Let E=N/N² and use these isomorphisms to identify each nonzero degree of gr N with E. Transport the degree-two product to E by dividing by u in this identification. It is a commutative bilinear multiplication with unit the degree-one class of u. Associativity follows from degree-three associativity and injectivity of multiplication by u between the earlier layers: multiplying a degree-two product of its transported representative with a third degree-one class introduces exactly the missing u. The check uses m≥3. Induction using multiplication by u now identifies every graded product through degree m with multiplication in E, and all higher products are zero.

On E the map taking mth powers is injective: in gr N it is precisely the original mth-power map from N/N² to N^m, with both spaces of dimension d and full image. Thus E has no nilpotent elements (iterate the injective map if needed). A finite-dimensional reduced commutative unital algebra over an algebraically closed field is a product of copies of that field. Its d primitive idempotents, placed in degree one, give the claimed lines. In particular equality forces dim Soc(N)=d as well: the mth-power span already lies in the socle, and the socle is contained in the d-dimensional kernel of multiplication by u.

This adds a structural conclusion to the scalar rank bound, while keeping the Frobenius-generated socle assumption intact. It does not cover m=2, where the degree-three associativity argument is unavailable, or the unrestricted Eggert conjecture.
