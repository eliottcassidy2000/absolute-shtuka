# Exact graph bottlenecks for two-slot metric charts

The [joint metric-budget formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88807c8c8cba083ddd6cef7abce4905be76ce226/sources/project11-sharp-simultaneous-chart-metric-budget.md) prices common prime-window failures from marginal error budgets. For charts that each read two slots with equal normalized coefficient one, the continuous optimum has an exact graph decomposition. This is the reciprocal-weight step in the [atlas's reciprocal exterior budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/reciprocal-exterior-budgets/README.md) in a different setting; no common integral Witt chart is inferred.

Vertices are the slots, edges are the charts, and \(S_i>0\) are the slot budgets. Remove unused slot vertices. Put \(t_i=1/\lambda_i\) in the joint formula. The price is
\[
 Q=\min\left\{\sum_i S_i/t_i:\ t_i>0,\quad t_i+t_j\le1 \ (ij\in E)\right\}.
\]
This prices only the continuous worst case given the marginal budgets, not attainable error distributions on an indivisible set of primes.

## The algorithm

If every independent set \(I\) satisfies \(S(I)\le S(N(I))\), finish with price \(2S(V)\), where \(S(A)=\sum_{i\in A}S_i\). Otherwise choose an independent set maximizing \(R=S(I)/S(N(I))>1\). Remove \(I\) and its neighbors and add
\[
             \big(\sqrt{S(I)}+\sqrt{S(N(I))}\big)^2
\]
to the price. Repeat on the induced graph left over. Any maximizing tie choice works. This is an exact finite decomposition; finding a maximizing independent set by enumeration suffices for the formula.

The minimizing \(t\)'s are \(1/2\) on the final balanced graph. On a removed block put \(t=\sqrt R/(1+\sqrt R)\) on \(I\) and \(1/(1+\sqrt R)\) on \(N(I)\). Equivalently, the saving from the uniform price \(2S(V)\) is the sum of \((\sqrt{S(I)}-\sqrt{S(N(I))})^2\) over the removed blocks.

## Proof

A nonnegative edge-mass assignment with vertex sums \(S_i\) exists exactly when all independent-set inequalities hold. Necessity follows by charging the edges at \(I\) to their other endpoints. For sufficiency, the dual cone consists of real vectors \(y\) with \(y_i+y_j\ge0\) on edges. The set \(I_a=\{i:y_i<-a\}\) for \(a>0\) is independent and its neighbors lie in \(\{j:y_j>a\}\). Integrating the assumed inequalities over \(a\) gives \(\sum_i S_i y_i\ge0\); finite linear duality proves the claim. On a balanced graph, four times these masses are multipliers for the edge inequalities and their vertex sums are \(4S_i=S_i/t_i^2\). This is exactly stationarity at \(t_i=1/2\).

On a removed block let \(a\) and \(b\) be the proposed values on \(I\) and \(N(I)\). The stationarity demands are \(S_i/a^2\) on one side and \(S_j/b^2\) on the other, with equal totals. They can be transported across the edges between the two sides: the weighted Hall inequalities reduce to \(S(J)\le R S(N(J))\) for \(J\subset I\) and hold by maximality of \(R\). This follows from the usual source-to-sink max-flow formulation of weighted Hall. Assign those edge masses as multipliers; their edges are tight because \(a+b=1\).

The next maximal ratio cannot rise. Indeed if \(J\) is independent in the residual graph, \(I\cup J\) is independent in the current graph, with neighbor set exactly \(N(I)\cup N_{\mathrm{res}}(J)\), a disjoint union. A residual ratio \(>R\) would contradict maximality by weighted averaging, including the case of a newly isolated residual vertex with positive budget. Thus every residual \(t\) is at most \(a\). Edges from \(N(I)\) into the residual graph satisfy their constraint since \(a+b=1\); edges within \(N(I)\) do too since \(b<1/2\). There are no other cross edges from \(I\). These observations give primal feasibility and a full set of nonnegative multipliers with complementary slackness and stationarity. Convexity proves optimality. Strict convexity gives the same \(t\) regardless of ties in the removal rule.

For unit budgets a triangle and any longer cycle have balanced edge masses \(1/2\): the price is \(2n\) for a cycle on \(n\) slots, even or odd. A \(d\)-leaf star costs \((1+\sqrt d)^2\), not \(2(d+1)\); \(d=2\) is the two overlapping charts in the original note. The graph detects a shortage of weighted neighbors, not merely the presence of an odd cycle.
