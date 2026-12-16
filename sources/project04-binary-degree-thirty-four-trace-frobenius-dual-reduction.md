# A putative degree-30 binary four-trace obstruction must be a small Frobenius dual

The [binary bracket 30–38](https://github.com/eliottcassidy2000/absolute-shtuka/blob/86e1f60ec50bf3e5eedbb46f559623e34ce61b19/sources/project04-binary-four-trace-degree-thirty-eight-witness.md) remains open. This note gives a structural reduction of its first unresolved rung. It adapts the [ternary Frobenius tangent argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md), but the binary rank-four detector uses **two** Frobenius images. Rational places give extra valuation that is necessary exactly at degree 30.

Let \(V=(P_0,\ldots,P_3)\) be a primitive binary polynomial vector of degree at most 30 realizing all 15 directions at finite closed places. Choose one distinct irreducible per direction and let \(S\) be their product; let \(a\) be the number of chosen linear factors (\(0,1\), or \(2\)). Then:
1. \(\det(V,V^{[2]},V^{[4]},V')=0\).
2. The primitive part of \(U=*(V\wedge V^{[2]}\wedge V^{[4]})\) is \(W^{[2]}\) for a primitive polynomial vector \(W\) of degree at most **15** (star denotes ordinary complementary minors).
3. The primitive part of \(*(W\wedge W^{[2]}\wedge W^{[4]})\) is \(V^{[2]}\). In particular it is a **square in the same coordinates**, not just Frobenius-dependent as an unmarked vector.

Brackets in exponents indicate entrywise powers. The reduction does not assert that no such degree-15 dual exists.

## The marked orders

At a root of \(S\), use a constant binary target basis change and a nonvanishing coordinate to write \(V\), up to a local unit, as \((1,u)\), with \(u\) a triple vanishing at the local parameter \(z=0\). Scaling by the unit does not change the divisor orders of any determinant or wedge used here: the extra differentiated term is proportional to the first row.

The ordinary determinant is now a unit times
\[
\det(u^{[2]}+u,\ u^{[4]}+u^{[2]},\ u').
\]
Replace the first row by \(u^{[2]}+u+zu'\). In characteristic two all three rows are power series in \(z^2\). The first two are divisible by \(z^2\), so the order is at least four. At an \(\mathbf F_2\)-rational parameter the leading derivative vector is \(b\in\mathbf F_2^3\), and the \(z^2\) coefficient of the second row is \(b^{[2]}=b\). Thus the order-four coefficient vanishes there. The even series has order at least six. For the wedge \(U\), the corresponding two transverse rows are \(u^{[2]}+u\) and \(u^{[4]}+u^{[2]}\); it has order at least three everywhere marked, and at least four at rational marks because \(b\wedge b^{[2]}=0\).

The cheapest 15 distinct irreducibles over \(\mathbf F_2\) have total degree 58, including both linear factors. If only \(a\) linears are used, \(\deg S\ge58+5(2-a)\): each omitted linear must be replaced by another factor of degree at least six. The determinant's required divisor therefore has degree at least \(4\deg S+2a\ge236\). Since all 15 directions occur, the coefficient polynomials are independent over \(\mathbf F_2\). Row-reduce their span by leading degree so the individual degrees are bounded in decreasing order by \(30,29,28,27\); this is a constant invertible binary change. Assign the largest exponents to the largest degrees in each determinant monomial, giving degree at most \(4\cdot30+2\cdot29+28+27-1=232\). So the determinant vanishes identically.

## The dual reduction

The binary Moore criterion makes \(V,V^{[2]},V^{[4]}\) independent over the function field. Hence \(V'\) lies in their span. Differentiating \(U\) only differentiates its \(V\) row, so \(U'\) is proportional to \(U\); its component ratios lie in \(\mathbf F_2(T^2)\). Dividing by the gcd gives the square of a primitive binary vector \(W\).

The minors in \(U\) have degree at most \(4\cdot30+2\cdot29+28=206\). Their gcd has degree at least \(3\deg S+a\ge176\), from the local wedge orders. Thus \(2\deg W\le30\). The relations \(W^{[2]}\cdot V= W^{[2]}\cdot V^{[2]}=W^{[2]}\cdot V^{[4]}=0\) yield \(W\cdot V= W\cdot V^{[2]}=0\) as well. If the coordinates of \(W\) spanned a constant binary space of dimension at most two, its Frobenius span would identify a nonzero constant constraint on \(V\) (take a binary basis for that span and the Moore rank); this would exclude some binary target directions. Therefore \(W,W^{[2]},W^{[4]}\) have full rank three. All three annihilate \(V^{[2]}\), giving the asserted reverse duality.

The remaining test is on four-dimensional binary polynomial spans of degree at most 15 whose primitive Moore dual is an entrywise square and whose square root has degree at most 30. It is much smaller than an unrestricted degree-30 vector, but no completed enumeration is claimed.
