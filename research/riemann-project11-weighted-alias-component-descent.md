# Exact coordinate descent for a weighted alias component

The [Witt alias graph](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3bc59d8340f1b53fbdfa25794f936f4f4bcb5a7/research/heraclitus-project11-finite-field-witt-intersection-alias-graph.md) does not need a full product-graph search to decide whether two indices belong to the same component. The following works for any number of fields, positive coordinate weights, and a strict total-weight cutoff.

1. On a current index x, freeze every coordinate but i. In the one-coordinate alias graph up to the cap left by the frozen coordinates, replace x_i by the smallest integer in its connected component.
2. Scan through the coordinates repeatedly until none changes. The terminal vector m is the component's coordinatewise minimum. Two indices are connected iff their terminal vectors coincide.

First, a simultaneous alias step from one field can always be done one coordinate at a time, taking all decreases before any increases. All intermediate total weights are at most the larger endpoint weight, and each coordinate change stays within the same reduction class. Thus it suffices to use single-coordinate edges.

The descent stays in the original component, strictly decreasing coordinate sum whenever it changes anything. At a terminal m, for each coordinate i take its one-dimensional component C_i in the slice that freezes all other coordinates to m. Its elements are all ≥m_i. Every vertex reachable from m lies in the product of the C_i: this is true at m, and if a single-coordinate step is made from a vertex in that product, the other coordinates are ≥m_j. Its two endpoints in the moving coordinate therefore fit into the larger slice with the other coordinates frozen at m, so the step stays inside C_i. Induction proves the claim. Since m is itself reachable and no coordinate can fall below it, it is the unique component minimum, independently of scan order.

This gives an exact connectivity oracle and exact stabilization checks for strict weighted cutoffs. The number of descent updates is bounded by the starting coordinate sum; only the individual one-dimensional slice graphs need be explored. It does not assert a closed formula for the cutoff or any integral descent.

## Counting and the sharp last obstruction from one-dimensional barriers

Let a be the smallest positive alias period among the fields. Every terminal coordinate lies in {0,1,…,a}, since any larger positive coordinate can subtract a. For x in this short interval define H(x) as the smallest slice maximum in which x connects to a smaller nonnegative exponent, or infinity if no such slice exists. Compute H once by sweeping the one-dimensional graph; the allowed slice grows monotonically. In particular H(0)=infinity, and for positive x the infinite values are precisely the least positive members of their gcd-period classes.

For a short vector m let W=Σw_i m_i and J(m)=min_i w_i(H(m_i)−m_i). The vector is terminal at exactly the strict cutoffs
```
W < N ≤ W+J(m).
```
Indeed coordinate i can descend iff a slice containing H(m_i) fits, which is equivalent to W+w_i(H(m_i)−m_i)<N. The dimension of the intersection is exactly the number of short vectors satisfying the displayed test. A common-field class contributes excess iff a vector with a finite barrier is terminal: its distinct canonical common-field minimum always fits when it does. Thus the largest obstructed integer cutoff is the maximum of W+J(m) over vectors with finite barrier (for integral weights; no such vectors means no obstruction). This is an exact finite formula independent of the size of the eventual cutoff, although it can still be exponential in the number of lanes.

## Computing the last cutoff without enumerating all short vectors

Scan the finite values t=w_i(H(x)−x), x≤a. For each coordinate j and scan value t, let x_j(t) be the largest short exponent whose weighted barrier is at least t, allowing infinity. For a fixed t use one anchor i whose barrier is exactly t and place there the largest such exponent y_i(t). Every other coordinate can independently use x_j(t). The largest bad cutoff is therefore the maximum over t and anchors of
```
t + w_i y_i(t) + Σ_(j≠i) w_j x_j(t).
```
Every entry scanned comes from an actual terminal vector, and every terminal vector has one such minimum-barrier anchor. This is a polynomial-size scan in the lane count and smallest period a, once the one-dimensional barriers are known.

For F₄ and F₈, H(2)=8 and H(3)=9, by the interval graph with periods 3 and 7. Thus the finite unweighted barriers both equal 6. With arbitrary positive integer weights the first permanently correct strict cutoff simplifies to
```
1 + Σ_j w_j + max_(t in {w_j}) [ 2 Σ_(w_j≥t) w_j + 6t ].
```
At the candidate t, take exponent 3 on every lane of weight ≥t and exponent 1 elsewhere. This yields 3m+7 for m unit lanes and 20 for (1,2), in agreement with [Lagrange's independent calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/91940219eba9de051ef808a59a79fd46a05dc148/research/lagrange-witt-alias-exact-weighted-stabilization.md). For (1,100) it gives 902, attained as the first correct cutoff after the obstruction at 901.
