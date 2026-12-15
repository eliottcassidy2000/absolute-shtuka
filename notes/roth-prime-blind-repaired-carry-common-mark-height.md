# The prime-blind repaired Roth carry has one integral polynomial register

[The squarefree ghost frame](roth-carry-squarefree-ghost-frame-with-normalized-height.md) puts the unmodified Roth carry in one fixed integral polynomial ring. [Shannon's combined repair](https://github.com/eliottcassidy2000/math/blob/a32d4a4279e542a3142c42547d2ca381042b337d/research/absolute_shtuka_roth_prime_blind_combined_carry_mark_original_caps_20261215.md) gives a coefficient recipe fixed before p and already admitted in the released terminal rows. Here is a common integral marked register for that **repaired graph datum**, with height in the same two axes. The witness multiplying it is still p-dependent.

Let F have degree a, \(L=\max(2,\|F\|_1)\), and \(b_n\) be its squarefree big-Witt coordinates in the fixed basis. Write \(D=X\partial_X\). Homogenize the integer multiplier polynomials of the prime-blind repair to one degree M, calling them \(B_0,\ldots,B_d\), with \(B_0=Y^M\). Thus on the unit Y chart the previously constructed recipe is \(Y^{pM}\big(H_p+\sum_{j\ge1}(fA_j)^p D^j H_p\big)\) after the usual pullback of the homogeneous first carry. The common independent integer coefficients are those in the \(B_j\) before any prime is selected. Define the named output at each squarefree index by
\[
 R_n=\sum_{j=0}^d B_j^n\,D^j b_n .
\]
At a prime \(p\), \(b_p=C_{F,p}\), and reduction of \(R_p\) is exactly the homogeneous repaired carry. Setting Y=1 gives the published prime-blind formula, since \(D\) differentiates only the carry, not the multiplier. The common mark depends on n through the standard Teichmüller powers of the fixed polynomials and through the ghost register, not through a choice of coefficient basis at p. In particular no local rescaling of the output is needed to give its good-prime derivative the intended meaning.

Let \(B=\max(1,\max_j\|B_j\|_1)\). Since each \(b_n\) is homogeneous of degree na, \(D^j\) increases its coefficient 1-norm by at most \((na)^j\), with no degree change. The squarefree ghost bound proves
\[
 \|R_n\|_1\le (d+1)B^n(na)^d\,\frac{3L^n}{n}\quad(n>1).
\]
Thus normalized log coefficient height is at most \(\log B+\log L+O((d\log(na)+\log(d+1))/n)\). Evaluation at a common integral point of height M₀ adds at most \((a+M)\log\max(1,M_0)\) to that normalized upper bound. The Bézout coefficient norms making up B are absolute integer data fixed before p; a Cramer certificate prices them separately from the terminal witness height. This is a bound on the numerator graph mark, not on the normalization of P₀ or simultaneous lift of its representation.

## Why the row is kept alongside the ghost frame, not declared a Witt morphism

The \(B_j^n\) scaling itself is coordinatewise multiplication by a fixed Teichmüller element, which is compatible with big Witt multiplication. But the displayed sum is an ordinary sum of coordinate reads and the Euler operator is applied coefficientwise. We do not assert that a derivative of the ghost components is itself a ghost vector. There is a small exact obstruction: for \(F=1+X\) let \(h_n=\phi_nF-F^n\), the ghost frame with its Teichmüller component removed. Then \(D h_2=-2X\), whereas \(D h_6\) is zero mod 3. The necessary squarefree ghost congruence \(D h_6\equiv\phi_3(D h_2)\pmod3\) fails. Thus the fixed differential read belongs as a **marked read of the integral register**, not as an unproved commuting Frobenius lift on new coordinates. The underlying ghosts still provide order-independent prime faces; retaining the mark does not automatically make every operation on the mark commute with truncation.

This is the exact common-lift content: one labelled polynomial coefficient frame gives the topology/jets of the repaired slope at all good primes, with a common normalized height bound for that datum. The original proof still supplies its admissible multiplier and nonvanishing denominator prime by prime. Their common higher-coordinate lattice and physical height remain open.
