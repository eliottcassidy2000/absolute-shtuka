# Common integral frieze frames: all good primes at once with a height budget

The [frieze-wedge certificate and primitive bracket model](https://github.com/eliottcassidy2000/math/blob/5c118c561d4fefd59379470d466e9354d2c04294/research/eighth-wedge-zero-count-factoring-and-frieze-quantifiers.md) gave a common determinant-one frame under the primitive gcd hypothesis. This sharpens the comparison to the case the source actually suggests: the bracket need only be a unit on the admissible prime lane, and no one original pair need survive everywhere on that lane. The numerical coefficients of the frame can be chosen before the prime, with an explicit archimedean bound. This is a theorem about a **given common integral carrier**, not an extraction of that carrier from the released Roth selector.

Let \(v_1,\ldots,v_m\in\mathbb Z^2\) span rank two, let \(B=\max_i\|v_i\|_\infty\), and set
\[
 \Delta=\max_{i,j}|\det(v_i,v_j)|,\qquad
 g=\gcd_{i,j}|\det(v_i,v_j)|.
\]
There are basis vectors \(u,w\) of the lattice \(L=\sum_i\mathbb Z v_i\) with oriented bracket g and Euclidean lengths at most \(\sqrt{5/2}\,B\). Each can be expressed in the named columns with coefficient \(\ell^1\)-norm at most \(8B^2/g\), using the same at most \(2+\lfloor\log_2(\Delta/g)\rfloor\) named columns for both. In particular this one frame is invertible over \(\mathbb Z[1/g]\), simultaneously at every prime where *some* original bracket is a unit. If g=1 it is determinant-one already over the integers. If \(p\mid g\), no integer pair of combinations can be a unit frame there.

## A short lattice basis

Smith normal form gives \([\mathbb Z^2:L]=g\). A shortest nonzero u in L is primitive in L, so complete it to an oriented basis and change the second member by an integer multiple of u to get a w whose tangential projection has length at most \(\|u\|/2\). The perpendicular height equals \(g/\|u\|\). One of the original columns is noncollinear with u, and its perpendicular height is a nonzero integer multiple of that value. Hence \(g/\|u\|\le\sqrt2 B\). Also \(\|u\|\le\sqrt2B\). These two bounds give \(\|w\|\le\sqrt{5/2}\,B\). This is a height-in-the-ambient-plane estimate, distinct from the size of the integer expression in the named donors.

## A short expression in one fixed bank

Choose an original pair \(M_0\) with absolute bracket Δ and let \(L_0\) be its span over the integers. The finite group \(L/L_0\) has order \(q=\Delta/g\). Greedily add named columns that enlarge the subgroup until they generate that quotient. Every step multiplies the order by an index \(d_j\ge2\), with product q. Thus at most \(\lfloor\log_2q\rfloor\) further columns are needed, independent of how many primes will be compared. A centered digit at each cyclic step represents any quotient class with coefficient \(\ell^1\)-norm at most \(\sum_j\lfloor d_j/2\rfloor\le q/2\); choose the digits in reverse order and lift the remaining class. This is representation in a finite lattice quotient, not discrete logarithm in an unknown finite field.

Cramer's rule and maximality of Δ give \(\|M_0^{-1}v_i\|_\infty\le1\) for **every** original column. For u or w each of the two coordinates against \(M_0\) has magnitude at most \(\sqrt5 B^2/\Delta\), by the area inequality for the short basis and \(\|v_i\|\le\sqrt2B\). Subtract a centered quotient representative and use the original pair for the difference. The total coefficient norm is at most
\[
 \frac{3q}{2}+\frac{2\sqrt5\,B^2}{\Delta}\ \le\ \frac{8B^2}{g},
\]
using \(\Delta\le2B^2\) and \(\Delta\ge g\). The bank never needs to move when passing from one prime with a surviving pair to another. The inequality is an upper bound, not a claim of sharp coefficient height.

For example the columns \((6,0),(10,0),(15,0),(0,1)\) have nonzero brackets 6,10,15 and no original unit bracket over \(\mathbb Z\). The integer combination \(6+10-15=1\) produces one common unimodular pair. Multiplying the first coordinate in every column by 7 gives g=7: all local frames at p other than 7 can be paid for by the same primitive-on-that-lane frame, while the obstruction at 7 is genuine.

## What the source comparison would use

The [released outer-row window](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M46983.lean#L165-L265) and the [frieze budget audit](https://github.com/eliottcassidy2000/math/blob/389b3a4172c04705208e6bd08f7448acd1f842f3/research/frieze_unit_gates_factoring_and_polynomial_hierarchy_20261215.md) distinguish a payload from a row already multiplied by the existing unit witness. If the named column entries are in half of both allowed reserves, the fixed integer combinations preserve those monomial bounds, their bracket uses the full reserve, and it is paid by multiplying by that witness once. Coefficient height still has to be charged; the theorem gives a bound on the precise fixed scalars needed in the **constant integral frame model**. It does not claim the reductions of selected local points are values of a common \(\mathbb Z\)-column, nor that the constant coefficient bound controls a general polynomial denominator or the actual arithmetic height used by Roth.

The comparison now has a falsifiable promotion test: supply common integral names and a bound B, determine one exact bracket ideal, and compare the height of its fixed frame against the source reserves. Local survival of some independently chosen pair is not sufficient without the common names. This separates a finite frame glue from the missing absolute-shtuka construction.

## Higher-dimensional simplex payloads

The same construction works in dimension d. Let the named columns in \(\mathbb Z^d\) span rank d and have Euclidean norm at most R. Let g be the gcd and Δ the greatest absolute value of their d-column determinants. Then a common oriented basis of their lattice has determinant g, uses a bank of at most \(d+\lfloor\log_2(\Delta/g)\rfloor\) columns, and each basis vector admits coefficients of \(\ell^1\)-norm at most
\[
 \left(\frac{d+1}{2}+d\sqrt{\frac{d+3}{4}}\right)\frac{R^d}{g}.
\]
For the geometric part, a shortest lattice vector is primitive, of length ≤R. Orthogonally project along it; the projected lattice is generated by projections of the original bounded columns and has rank \(d-1\). Induct to find a basis with norm at most \(\sqrt{(d+2)/4}\,R\). Lift each of those basis vectors reducing its component along the primitive vector to at most R/2. The result, with that vector, is a basis of norm at most \(\sqrt{(d+3)/4}\,R\) (in rank one the claim is trivial). Maximal minors again give bound 1 in the reference coordinates for all original columns. Hadamard's determinant bound gives \(\sqrt{(d+3)/4}R^d/\Delta\) for each reference coordinate of a short basis vector. The same centered quotient ledger of length at most \(\Delta/(2g)\) and the d coordinates of the correction give the displayed inequality.

Thus a **simplex** read can be charged by placing each of its d column factors at most one d-th of both reserves, forming its determinant in one payload and multiplying the common unit witness once. The determinant root-ideal and the fixed named bank are the relevant data; pairwise section existence or orientation parity alone does not manufacture that simplex or its weight bound.
