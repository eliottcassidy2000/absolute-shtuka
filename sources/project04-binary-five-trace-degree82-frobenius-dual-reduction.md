# A degree-82 five-trace witness would have a small Frobenius dual

In the denominator-one five-coordinate chart over F₂, [the current lower bound is 82](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecc1df7d632a789a00909ac6332c4e6868807ba/sources/project04-binary-five-trace-numerator-degree-82-to-127.md). A primitive tuple P of degree at most 82 hitting all 31 rational directions at finite closed places must satisfy
`det(P,P²,P⁴,P⁸,P′)=0`
(entrywise Frobenius powers). Moreover, its unique primitive dual W to the first four rows, after square-rooting, has degree at most **37**. The seven rows obtained from W and its binary coefficient splits through depth two have rank **exactly three** over F₂(T). This is a necessary reduction, not an exclusion of 82.

The bridge is the [ternary tangent–dual certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md). Here the effect needing a new calculation is that the low-degree fields repeat Frobenius rows, not merely that each marked place lands on a rational direction.

## 1. All three smallest places are marked

For each rational direction choose a distinct marked irreducible. Their total degree B is at least 162. Row reduction makes the five coordinate degrees distinct; hence the sum of the 31 nonzero trace degrees is at most 31·82 − 26. Each factor charges 15 traces, so B≤167. Both linears must be used: omitting either raises B to at least 168. Let u,v be their labels. On the eight trace masks satisfying u·x=v·x=1, the selected factors charge total 4B−8+4w, where w is the degree at u+v. Since the slice can pay at most 8·82, B+w≤166. In particular the only quadratic is also selected: omitting it would give B≥167.

## 2. Finite-field gains in the two determinants

Let U be the vector of maximal minors of (P,P²,P⁴,P⁸) and J=U·P′. At a root α of a marked factor, take t=T−α, normalize by a unit and change target coordinates over F₂ so P=(1,y), where y has four coordinates and y(0)=0. These operations preserve vanishing orders, including for J, since the extra derivative of a normalization factor adds a multiple of P. Write y=at+bt²+ct³+dt⁴+⋯, and use the P⁸ row to clear the initial column. The three remaining rows r_j=y^{2^j}+y⁸ for j=0,1,2 give minor order at least **7**, by row orders 1,2,4. In J, replacing r₀ by r₀+t y′ increases its order to at least 2 and gives order at least **8**.

For a rational parameter (α∈F₂), normalize the three minor rows by t,t²,t⁴. They start a+bt+ct², a+bt², a+O(t⁴). Add the third normalized row to each of the first two, then add t times the new first row to the new second. The new orders are at least 1 and 3, so U has order at least **11**. At a quadratic parameter (α∈F₄), equality a⁴=a makes the first and third leading rows equal, giving order at least **8** for U.

For J, normalize its four rows by t²,t²,t⁴,1 after the tangent cancellation; all resulting rows have even powers of t. With s=t², they start b+ds, a²+b²s, a⁴+O(s²), a+cs. At a quadratic parameter the third and fourth agree modulo s, giving order at least **10** for J. At a rational parameter, add row 3 to rows 2 and 4. Then add s times row 1 to the new row 2. Their orders in s are at least 2 and 1, giving order at least **14** for J. These bounds use just the residue-field degrees, not a choice of which normals get the three small places.

Thus gcd(U) has degree at least 7B+10≥1144, and J if nonzero has degree at least 8B+16≥1312. On the other hand distinct coordinate degrees bound deg J by 16·82−16=1296: assign the largest columns to Frobenius weights 8,4,2,1,1 and subtract another one for differentiation. So J=0. The minor vector U is nonzero by the Moore determinant criterion applied to any four coordinate polynomials. Their F₂-linear independence is forced by the 31 directions.

## 3. Reduce to a rank-three coefficient split

Since U annihilates P′, differentiation shows that U′ annihilates each of P,P²,P⁴,P⁸. Thus U′ is proportional to U, the projective ratios have derivative zero, and the primitive representative of U is W² for a primitive polynomial W. The same distinct-degree bound gives deg U≤15·82−11=1219; stripping its common divisor and square-rooting yields deg W≤floor((1219−1144)/2)=37. From orthogonality, W²·P=0, and W·P=W·P²=W·P⁴=0.

Write W=W₀²+T W₁²=Σ_{i=0}³ T^i C_i⁴. The rows W, both W_j, and all four C_i annihilate P: split the equations with P² and P⁴ according to the exponent modulo 2 and 4 respectively. Their degree caps are 37, 18, and 9. If the seven-row bank had rank at least four, at least two C_i would be independent (otherwise the two halves span at most one, so the bank has rank at most three). Extend those two to four independent rows from the bank. Their cofactor, of degree at most 9+9+37+18=73, has primitive representative P, contrary to the 82 lower bound.

To see that the rank is not smaller, put E_j=span of all rows through split depth j. One has E_j⊂E_{j+1}^{[2]}, where brackets mean the span of the squared rows over F₂(T), and E_j⊂E_{j+1}. If successive dimensions tie, then E_j=E_j^{[2]}. Its Plücker ratios are fixed under squaring and therefore belong to F₂, so it is a constant subspace. No proper constant subspace can contain W: a constant relation on W would, after changing target basis, make a maximal minor of four independent coordinate polynomials of P vanish identically, contrary to the Moore determinant criterion. Thus the ranks strictly increase from depth zero until dimension five. They must be (1,2,3) here.

The next test is not a blind search over degree-82 numerators. It is a search or classification of rank-(1,2,3) binary coefficient splits for a primitive W≤37, together with the extra equation W²·P=0 and the 31 projective hits. That last equation and the actual hit tests cannot be dropped. This result concerns only the finite chart, not an absolute shtuka existence claim.
