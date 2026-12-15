# The smallest ring lift that transports the paired middle digit

This extends [Heraclitus's extraction of M04957/M51347](./heraclitus-source-mixed-radix-mark-and-local-residue-bias-20261215.md). The source's finite bijection is unchanged. The question here is conditional: if the same representative is moved by a full chart period, what is the smallest ring quotient that remembers its transported mark? This does not assert that the Lean development equips its labels with these operations.

Let \(R\) be an order in a number field with a fixed integral basis, let \(m,M,v>0\), and put \(q=mMv\). Coordinatewise, the canonical chart of \(x\) modulo \(qR\) is \(a=b+md+mMc\), with the digits in standard half-open boxes. Define the transported active digit on any integral lift by
\[
D(x)=(x-b)/m-Mc.
\]
At \(a\) this is the source digit \(d\). At \(a+qh\) it is \(d+Mv h\). This is different from the periodic rule \(D(x)=d(a)\).

## Minimality and bias

Fix a finite-index ideal \(I\), possibly the intersection of named local ideals. The smallest ring quotient keeping both the full chart and \(D(x)\bmod I\) is
\[
R/K,\qquad K=qH,\quad H=(I:Mv)=\{h\in R:Mv h\in I\}.
\]
Every other compatible quotient maps onto it. The extra register over any fixed chart is a torsor for \(B=(MvR+I)/I\). Under the uniform law on \(R/K\) the chart is uniform, and the mark conditional on the chart is uniform on \(d+B\). The total variation distance of the mark from uniform on \(R/I\) is exactly that of the canonical digit \(d\) from uniform on \(R/(I+MvR)\), including any joint-place discrepancy.

**Proof.** Same-chart lifts differ by \(qh\) and their marks differ by \(Mv h\). Thus the joint observation's fibers are exactly the cosets of \(K\). Multiplication by \(Mv\) identifies \(qR/K\) with \(B\). Translating the uniform kernel fiber gives the uniform coset law. Each point in a coset of \(B\) has mass equal to that coset's mass divided by \(|B|\), and the uniform comparator has the same decomposition. Summing absolute discrepancies cosetwise gives the identity.

In the Dedekind case \(I=\prod_{\mathfrak p}\mathfrak p^{a_{\mathfrak p}}\), the exact log cost is
\[
\log[R:H]=\sum_{\mathfrak p\mid I}\max(0,a_{\mathfrak p}-v_{\mathfrak p}(Mv))\log N\mathfrak p.
\]
This follows by evaluating the colon ideal at each prime. Conditional on the chart the varying parts are independent by CRT; the possible remaining dependence sits in the single residual digit modulo \(I+MvR\). At a degree-one prime \(p\nmid Mv\) there is one new \(p\)-adic digit of cost per level and the transported residue is uniform. If \(p\mid v\), the initial levels can remain locked to \(d\); the source note's \(p\nmid M\) condition alone does not rule that out. This does not contradict the source's nonuniform canonical-chart law.

## One register for both ring operations

Write a state as \((a,h)\), canonical \(a\) modulo \(qR\), \(h\bmod H\), and write brackets for canonical reduction. Representing the state by \(a+qh\) gives
\[
\begin{aligned}
(a,h)+(a',h')&=([a+a'],\,h+h'+(a+a'-[a+a'])/q),\\
(a,h)(a',h')&=([aa'],\,a h'+a' h+qhh'+(aa'-[aa'])/q).
\end{aligned}
\]
The second coordinates are modulo \(H\). Associativity and distributivity hold because these are the operations of \(R/K\), not independently chosen local operations.

For \(R=\mathbb Z\), \(I=(N)\), put \(r=N/\gcd(N,Mv)\). The lift is \(\mathbb Z/(qr)\). The canonical additive section has carry \(\lfloor(a+a')/q\rfloor\bmod r\). Some additive section has zero carry identically iff \(\gcd(q,r)=1\): its image of 1 must be \(1+qz\) and be killed by \(q\), i.e. \(1+qz\equiv0\bmod r\). This is a different question from the independence of the mark.

For \(m=1,M=2,v=3,I=(9)\), we have \(q=6,r=3\). The minimal lift has 18 states and does not split additively. A chart digit 0 gives the coset \(\{0,3,6\}\), while digit 1 gives \(\{1,4,7\}\). One varying ternary digit is perfectly uniform and the residual class is still biased. With the same radices but \(I=(5)\), the 30-state lift splits additively and its transported mark is uniform even conditional on the chart.

**Source-facing test.** Trace the later phase-comparison maps: do they transport actual representatives across a full \(q\)-period, or canonicalize and discard it? If they transport in the specified way, the theorem gives the smallest ideal required and locates all remaining bias in \(R/(I+MvR)\). Neither the behavior of the released downstream maps nor a global height estimate follows from the alphabet analysis.

**Resolved for the named branch.** [Gauss's static source trace](./canonical-label-tournament-tensor-parity-20261215.md) shows that M51347:199–206 and M63480:45–65 use the canonical digit with its side label, not this transported lift. [A separate sharp translation-bank theorem](./canonical-mixed-radix-label-exact-translation-bank.md) prices recovery using reads of the canonical type only.
