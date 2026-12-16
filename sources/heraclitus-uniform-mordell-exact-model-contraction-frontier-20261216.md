# Uniform Mordell: the exact contraction frontier for the model step

The [new reading-edition guide at 1c7d5c46](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/1c7d5c46b4a94b5e236e97f05daef8680b3569ab/Guides/UniformMordellCountSharp.md) separates project 03's count from project 08's conditional model. This note checks [original project 08, P.M25834:164–176](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-08/src/P/M25834.lean#L164-L176) against [P.M69241:132–214](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-08/src/P/M69241.lean#L132-L214). The guide records the particular choice \(k=2G(n)\). The source inequality permits an exact family of thresholds and final bounds parameterized by \(k\).

Fix the number field \(F\), \(d=[F:\mathbb Q]\), \(L=\log|\mathrm{disc}F|\), genus \(g\) and \(n=12g^3\). Let \(G\) denote the same monotone intermediate growth majorant in the source. Use normalized coefficient-height sum \(h(P)\), the same fixed bidegree bound \(n\), and the same function-field model condition. Set
\[
 a=G(n),\quad e_1=G(a+d)(1+L),\quad
 b_k=G(n+k),\quad e_k=G(b_k+d)(1+L),\quad
 C_k=a e_k+b_k .
\]

## The exact parameterized implication

Assume the number of rational places exceeds
\[
 N_k=G(n+G(a))+G(n+k+G(b_k)).
\]
For every integer \(k\ge a\), there is a model of the same bidegree bound \(n\) and coefficient-height sum at most
\[
 \Phi(k)=\frac{a(1+e_1)+(k+1)C_k}{k+1-a}.
\]
The threshold counts places and does not contain \(d,L\); the height bound does. If several \(k\) are affordable for the same place count, the minimum of these stated caps is valid. This is a threshold/height tradeoff, not an estimate for how many rational places the curve actually has.

**Proof.** Choose a genuine least-height model among those of bidegree at most \(n\), with height \(H_*\). The model-polynomial collection is nonempty by the source's starting model. Intersect it with the height bound of any one model. Each scalar coefficient has nonnegative height bounded by that sum. Northcott for a fixed number field makes the set of possible coefficients finite: the bounded degree and height bound the integer minimal-polynomial coefficients by the elementary symmetric polynomials in the conjugates, with its leading coefficient included in the Mahler measure. There are only \((n+1)^2\) coefficient slots. Thus finitely many candidate polynomials remain and the least height is attained; neither the choice of the generators nor infinitely many generators for one polynomial affect the argument.

The first source inequality leaves at most \(G(n+G(a))\) exceptional places. At all remaining ones the \(t\)-coordinate height is at most \(\Lambda=a(1+H_*+e_1)\); thus the number of such places is strictly greater than \(G(n+k+G(b_k))\). Apply the second source interface with its free \(k\), \(H=\Lambda\), and complexity \(b_k\). It gives a second model of height
\[
 H'\le \frac{a}{k+1}(1+H_*+e_1)+C_k .
\]
It also gives a controlled place, which is not used here. Minimality gives \(H_*\le H'\); rearrange using \(k+1>a\) to get \(H_*\le\Phi(k)\) (and by substitution \(H'\le\Phi(k)\) as well). The two set-cardinality estimates are exactly the strict-inequality use in the Lean comparison; no dimension or height arithmetic was exchanged for cardinality.

## What changes, and what does not

* \(k=a\) is the first contracting integer. It lowers the place threshold relative to \(k=2a\) by replacing both occurrences of \(n+2a\) by \(n+a\), with a less favorable factor \(1/(k+1-a)\). There is no uniform assertion that \(k=a\) gives the smaller height estimate. At \(k\le a-1\), these two scalar inequalities alone are compatible with arbitrarily high \(H_*=H'\), so that is an exact barrier for this comparison method.
* The original proof avoids invoking a real minimum by choosing a model within one unit of the infimum. Keeping its \(H\le H'+1\) and doing the rearrangement without rounding gives \(\Phi(k)+a/(k+1-a)\) for the second model. Thus the precise cost of that convenience is \(a/(k+1-a)\), not a changed geometric input. Even without Northcott one could take \(\varepsilon\)-near minimizers and pass to the best lower bound on the infimum; attaining the bound at an actual model needs the finiteness step or an equivalent closure argument.
* At \(k=2a\), the exact coefficient of \(C_{2a}\) is \((2a+1)/(a+1)\), and that of \(1+e_1\) is \(a/(a+1)\). The guide's coarser factors 2 and 1 follow. Neither refinement lowers the announced Ackermann index 18 without a new analysis of its imported growth majorants. It does not touch the independent project-03 point-count index 11.

The recovered operation is a contraction on the least model height after paying a place-count threshold. This is height bookkeeping in fixed algebraic charts, not an identification of the unpublished global shtuka or an independent rebuild of Lean.
