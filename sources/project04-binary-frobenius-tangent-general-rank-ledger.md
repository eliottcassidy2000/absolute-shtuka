# The binary Frobenius tangent threshold in every rank

Continue the [rank-four Frobenius dual census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b8611b6a65d35796e1e7ad1b645ccb96fc71592/sources/project04-binary-degree-thirty-four-trace-frobenius-dual-reduction.md) and the separate incidence lower bounds [in rank five](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecc1df7d632a789a00909ac6332c4e6868807ba/sources/project04-binary-five-trace-numerator-degree-82-to-127.md) and [rank six](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8835ccebafe893abe73b0b9f9d77a31a886664bc/sources/project04-binary-six-trace-degree-205-to-338.md). The rank-five and rank-six brackets are unchanged. The statement is a structural filter at their first live degrees, not a census of the duals.

Let \(V\) be a primitive binary \(d\)-tuple, \(d\ge4\), attaining every rational projective direction at a finite closed place. Let \(S\) contain a distinct irreducible for each direction, \(a\) of them linear. Put \(D=\deg V\), \(b=2^{d-2}\), and form
\[
J=\det(V,V^{[2]},V^{[4]},\ldots,V^{[2^{d-2}]},V').
\]
There are \(d-1\) Frobenius rows including \(V\), plus the derivative row. Then
\[
S^b\prod_{f\ {\rm linear},\ f\mid S} f^2\mid J,\qquad
\deg J\le 2^{d-1}(D-1)
\]
if \(J\ne0\). In particular \(J=0\) whenever \(b\deg S+2a>2^{d-1}(D-1)\).

At each marked point normalize \(V\) to \((1,u(z))\) as in rank four. Consecutive Frobenius differences give transverse rows \(u^{[2]}+u,\ u^{[4]}+u^{[2]},\ldots,u^{[2^{d-2}]}+u^{[2^{d-3}]}\), followed by \(u'\). Add \(zu'\) to the first difference. Every row is now even in \(z\), and the positive leading-order budgets are \(2,2,4,\ldots,2^{d-3}\), summing to \(b\). At a linear mark the first derivative vector equals its square, so the leading unchanged derivative and the leading second difference are proportional, giving two more orders. For the degree bound use a constant binary basis of distinct degrees (attaining all directions forces independence) and assign the largest row exponents to the highest available coordinate degrees. The sum of degree losses including the derivative is \(2^{d-1}\), giving the claimed bound.

Let \(S_*\) be the minimum sum of the degrees of \(2^d-1\) distinct binary irreducibles. If \(S_*\) is even then \(J=0\) at \(D=S_*/2+1\): using both linear factors gives the extra four orders; omitting a linear factor raises the required total degree by at least one, which contributes at least \(b\) additional orders. The precise values at the first three ranks are:

| rank \(d\) | \(S_*\) | tested \(D\) | primitive dual degree bound |
| --- | ---: | ---: | ---: |
| 4 | 58 | 30 | 15 |
| 5 | 162 | 82 | 41 |
| 6 | 408 | 205 | 103 |

When \(J=0\), let \(U=*(V\wedge V^{[2]}\wedge\cdots\wedge V^{[2^{d-2}]})\). These rows are independent by the Moore criterion, so \(U\ne0\), and \(U'\propto U\) follows by differentiating. Its primitive representative is therefore \(W^{[2]}\). Without the derivative cancellation the corresponding forced common order of the wedge is \(b-1\) at every mark, plus one at every linear mark. The same distinct-degree argument therefore bounds
\[
2\deg W\le (2^{d-1}-1)D-(2^{d-1}-d) -(b-1)\deg S-a.
\]
At each displayed rung the right side is maximized by the cheapest ledger with both linear factors; the final column follows.

**Reverse relation.** Raise the \(j\)-th original equation through \(d-2-j\) Frobenius steps to get
\[
V^{[2^{d-2}]}\cdot W^{[2^{d-1-j}]}=0,\quad 0\le j\le d-2.
\]
Take one square root. It follows that the primitive Moore dual of \(W\) is \(V^{[2^{d-3}]}\). The needed rank of the Moore rows of \(W\) follows as in rank four: if their rank drops, their constant binary span has dimension below \(d-1\); the original relations then put \(V\) in that fixed proper annihilator, contradicting the full direction ledger. The reverse condition is therefore a **Frobenius power of height \(d-3\)**, not uniformly a square in all ranks. It reduces to the exact square condition when \(d=4\).

This is all in the denominator-one marked coefficient chart. It does not say the displayed degree rungs are impossible in ranks five and six; it says all candidates there must pass explicit dual and Frobenius-power tests before any residue census.

## The dual power yields a weighted packet of short constraints

The reverse relation does more than cut the dual degree. Put \(Q=2^{d-3}\). For every \(j=0,\ldots,d-2\), split \(W^{[2^j]}\) by exponents modulo \(Q\):
\[
W^{[2^j]}=\sum_{i=0}^{Q-1}T^i A_{j,i}^{[Q]},\qquad
\deg A_{j,i}\le\left\lfloor\frac{2^j\deg W-i}{Q}\right\rfloor.
\]
Keep only nonzero rows. Since \(V^{[Q]}\) annihilates the left side, it follows by independence of the \(T^i\) over \(\mathbf F_2(T^Q)\) that **every \(A_{j,i}\) annihilates \(V\)**. Any independent \(d-1\) of these rows give primitive complementary minors proportional to \(V\); the sum of their degrees therefore cannot be smaller than \(D\). This is a weighted independence test on one marked packet, not a separate dimension count for each stripe.

* At **rank five, degree 82**, \(Q=4,\deg W\le41\). The four first-stripe rows have degrees at most \(10,10,9,9\). The two next-stripe rows have degrees at most \(20,20\). These six rows together have rank at most three: any four cost at most \(20+20+10+10=60\). If the first stripe alone has rank at least two, the packet through \(W\) still has rank at most three. Otherwise a basis of four can retain two rows in that first stripe, with total cost at most \(10+10+20+41=81\), impossible. In the exceptional rank-one first stripe, \(W\) is projectively a fourth power and its primitive fourth root has degree at most ten. Rank zero would mean \(W=0\).
* At **rank six, degree 205**, \(Q=8,\deg W\le103\). The first three stripes consist of at most eight degree-12 rows, four degree-25 rows and two degree-51 rows. Together they have rank at most four: even the five largest degrees sum to at most \(2\cdot51+3\cdot25=177\). More strongly, if the first stripe has rank at least two and the first two stripes have joint rank at least three, the packet through \(W\) cannot reach rank five. Extend two first-stripe rows to three within the first two stripes, then to five in the packet, costing at most \(2\cdot12+25+51+103=203\).

These rank exclusions leave genuine exceptional branches. They do not decide the first live degrees, but make the next search a test of short polynomial stripes with forced rank defects, rather than a scan of unconstrained degree-41 or degree-103 vectors.
