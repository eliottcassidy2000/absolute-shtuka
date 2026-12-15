# The actual Fibonacci shear leads to a four-log determinant

Continue the [dual-height calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbb27db35b6d57e6797e0b8bb7184fb1ff0ac231/notes/fibonacci-unit-shear-dual-height-benchmark.md), not a substitute with the same finite digits. Localize at either p=2 or p=3. The coherent coordinates (A,B) of γ=φ²⁴ in the 13,β registers are in Z_p². In fact the kernels in the finite coordinate sections shrink to zero. Write β' for real quadratic conjugation, and use the normalized p-adic logarithm. Set
\[
R=\log_p 13,\quad S=\log_p(-89),\quad U=\log_p(\beta/\beta'),\quad V=2\log_p\gamma .
\]
Norm and conjugate quotient give
\[
2RA+SB=0,\qquad UB=V .
\]
They are independent readings: R,S are fixed under local unramified conjugation, while U,V change sign. The identities follow by projecting the same equation γ=13^Aβ^B; using separate, unrelated local lifts for the projections would not prove the next identity.

## Four logarithms and one exact numerator

The four numbers R,S,U,V are Q-linearly independent at each of 2 and 3. Indeed clear denominators; a linear dependence would say that a product of the four algebraic units at p is torsion in the local field, hence torsion as a number field element. At (13), the valuation singles out R. At the two distinct primes above 89 the valuations of −89 are (1,1), those of β/β' are (1,−1); they independently kill the S,U coefficients. The remaining power of γ² cannot be torsion, as seen at the positive real embedding. This also proves from [Brumer's logarithm theorem](https://www.cambridge.org/core/journals/mathematika/article/abs/on-the-units-of-algebraic-number-fields/8390DA0413F8229C2961A35604480784) that both B=V/U and A/B=−S/(2R) are transcendental at each prime. In particular the cubic algebraic model from the finite-prefix argument cannot literally be the actual shear.

For every integer triple (a,b,c), clearing denominators in aA+bB−c gives
\[
2RU(aA+bB-c)=Q_{a,b,c}(R,S,U,V),
\qquad Q_{a,b,c}=2bRV-aSV-2cRU.
\]
This is a nonzero integer polynomial for every nonzero triple. If a and c are nonzero, a hypothetical exact zero would give a rank-one matrix of four logarithms
\[
\begin{pmatrix}U&V\\2bR-aS&2cR\end{pmatrix}.
\]
Its columns are Q-independent because V/U is irrational; its rows are Q-independent because their first entries are nonzero and lie respectively in the negative and positive conjugation eigenspaces. Thus the p-adic four exponentials assertion would already exclude a permanent mixed relation. This is qualitative, not a uniform lower bound on almost-relations.

## What a quantitative source theorem would transfer

The [public p-adic Schanuel comparator](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/PadicLogarithms.lean) states a theorem named **logarithmMeasure**. Its statement bounds minus log of the absolute value of any nonzero, degree-two integer polynomial at independent p-adic logarithms by exp(O((log H)^C)) for coefficient height at most H. The comparator declaration itself has a placeholder proof; the [scope page](https://github.com/openai/math/blob/main/lean/docs/382.md) and accompanying [preprint](https://github.com/openai/math/blob/main/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) are separate source claims. This note does not certify the released proof or identify it with the MIT ERH/abc audit.

If this quantitative statement holds for our four logs, the polynomial here matches its hypotheses exactly at each chosen prime. A shortest dual numerator for L=2M has v_p(aA+bB−c)≥v_p(L), hence at the prime whose depth contributes at least half of log L,
\[
v_p(L)\ll \exp(O((\log(2+\max(|a|,|b|,|c|)))^C)).
\]
Consequently the conditional bound for the full arithmetic lane is
\[
H_{\rm worst}\ll M\exp[-c_0(\log\log M)^{1/C_0}]
\]
for suitable positive constants. This is strictly sublinear, but not even a fixed power saving over linear, much less the M^(2/3) benchmark. A polynomial valuation bound O(log H) on these quadratic log polynomials would supply a power saving. It would take a considerably sharper estimate to reach the optimum.

The older [Fibonacci recurrence and parity guard](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/05-knowledge/results/zeckendorf_ferrers_ternary_double_carry_20261208/README.md) split scalar norms and nonscalar phases before counting marks; the present identity gives exactly the bilinear cost of reuniting them. The separate [local Frobenius carrier calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00fda9a1c0fb078b353ad9121862a93422b2c4b7/notes/erh-local-frobenius-action.md) recovers a local action by reading two images on the same input. Together these make a concrete source question: a quantitative arithmetic proof needs to control the *mixed product*, not just independent bounds on the two marked legs. No conclusion about the actual absolute shtuka is implied.
