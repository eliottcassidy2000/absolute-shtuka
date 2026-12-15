# The Project 11 entropy cutoff is linear

**Status:** source-audited local estimate, not a replacement of the global scale choice and not a Lean patch.

In [M30647, lines 17–35](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M30647.lean#L17-L35) the required estimate is
\[
16\lambda\sqrt{H(2/J^3)+2/J^2}\le1,
\qquad H(q)=-q\log q-(1-q)\log(1-q).
\]
The proof bounds \(H(q)\) by \(\sqrt q\), costing a quadratic cutoff \(J\ge768\lambda^2\). This is a sufficient cofinal cutoff, not the intrinsic cost of this estimate. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/834f8858d2972ae0dd5f35c6027c0a953a6a7b67/RationalAbc/Lifts/PrimeParameterBounds.md) collects it with separate width/radius/log/power inequalities.

## Sharp real threshold
For \(A=16\sqrt2\,\lambda\) and \(A\ge2\), there is a unique real threshold \(J_*>A\) on \(J\ge2\). As \(\lambda\) increases,
\[
J_*=A+\frac{3\log A-\log2+1}{2}
   +O\!\left(\frac{(\log A)^2}{A}\right).
\]
Indeed \(H\) is strictly increasing for \(q<1/2\); the radicand is strictly decreasing on \(J\ge2\) and tends to zero. At \(J=A\) the inverse-square term alone saturates the inequality. For \(q=2/J^3\), the expansion \(H(q)=q(\log(1/q)+1)+O(q^2)\) rewrites the threshold equation as
\[
J^2=A^2\left(1+\frac{3\log J-\log2+1}{J}+O(J^{-4})\right).
\]
The finite upper bound \(H(q)\le q(\log(1/q)+1)\) follows from \(-(1-q)\log(1-q)\le q\), for instance by integration. Testing \(J=A+4\log A\) in this bound gives \(J_*=A+O(\log A)\) for sufficiently large \(A\). Insert this estimate into the equation, expand \(J^2\), and replace the logarithm in the first correction by \(\log A\), with error \(O((\log A)^2/A)\) in \(J\). For integer \(J\) the exact first integer is \(\lceil J_*\rceil\) (before any independent constraints on \(J\)).

## Reusable finite certificate
With \(n,a\ge1,\ t\ge11n+4\), the source's \(\lambda\) satisfies \(\lambda\ge t^2\ge225\). Take \(J\ge(227/10)\lambda\); then \(J\ge5000\). The function \((3\log J+1)/J\) is decreasing there and at 5000 is below \(3/500\) since \(\log 5000<9\). The square of the left side is therefore at most
\[
\frac{512(1+3/500)}{(227/10)^2}
 =\frac{515.072}{515.29}<1.
\]
Keep the other assumptions \(\log J\le t\), \(B\ge(2J^{10})^{n+3}J^{20}\), and \(p\in[J^{10},2J^{10}]\). In particular \(p\ge J^{10}\ge (22\lambda)^{10}\ge768\lambda^2\) and \(p\ge7\), so the width-side prime inequality used by the existing calculation is retained. The explicit numerical conclusions of the local reading-edition package are unchanged. The upstream eventual selection in M30647 lines 40–47 still supplies the stronger hierarchy; replacing that producer or other downstream appearances of the quadratic bound needs a separate audit. [M78262](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78262.lean#L53-L55) is a consumer of this package.

## Numerical checks, independent of the proof
At 75 decimal digits, with stable evaluation via log1p:
- \(\lambda=225\): \(J_*=5104.079790217620904810235\), so the entropy-only threshold is 5105, versus the old sufficient 38,880,000.
- \(\lambda=1000\): \(J_*=22642.5965285740571059754\).
- \(\lambda=10^6\): \(J_*=22627442.5533636369337911\).
- \(\lambda=10^{12}\): \(J_*=22627416998015.79948237927\).

The finite cutoff passes all 6,004 sanity checks (integers 225 through 6225 and \(10^6,10^{12},10^{30}\)). These computations are not needed for the bound.

**Structural takeaway:** keep the rare-event entropy separate from the deterministic \(2/J^2\) variance term. The latter fixes the linear scale and entropy contributes a logarithmic displacement. This concerns a single numerical gate, not the construction of an absolute shtuka.
