# Project 04: two sharp trace-menu budgets and the coding-theory boundary

Start from [Shannon's optimal denominator ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/42d3dd70ffc2409dd2ca60ff4af10b14c6a4e483/sources/project04-ground-denominator-trace-probe-frontier.md). Keep its finite-separable coefficient chart, basis over \(k\), canonical ground denominator \(C\), and nonzero leading polar vectors \(u_f\) in the residue fields. There are two quite different meanings of a fixed trace menu. Their exact lengths differ by a factor of the number of poles, and only one uses that factor.

## One full-denominator trace: \((d-1)s+1\) is exactly optimal over an infinite field

Let the coefficient extension have degree \(d\), with \(s\ge1\) allowed ground factors. A fixed list must contain a row whose trace has **all** \(s\) maximal exponents simultaneously, even though the successful row may be chosen after seeing \(g\). The moment-curve list of \((d-1)s+1\) rows works as in the prior note.

For necessity, partition any \((d-1)s\) prescribed rows into \(s\) blocks of at most \(d-1\) rows. For each block choose a nonzero constant polar vector in its common annihilator. Realize those \(s\) vectors as polar data at distinct ground factors, using the rational sum \(g=\sum u_f/f\). Every listed row misses a factor. The construction is within the very same coefficient extension and yields exactly \(s\) irreducible factors. It is therefore a universal lower bound for arbitrary lists, not just for moment-curve lists.

More generally require at least \(b\ge1\) menu indices to be full-denominator traces. The sharp list length is \((d-1)s+b\). The lower argument hides a sublist of \((d-1)s\) indices, leaving fewer than \(b\); the upper bound is the same nonzero-polynomial root count. This counts successful physical indices, not distinct observed denominator values.

## Joint recovery from faulty responses: exactly \(d+2t+h\) over an infinite field

Now keep all responses, with at most \(t\) arbitrarily wrong whole traces and at most \(h\) visibly erased traces. The result to recover is only the ground denominator, not a winning single trace. Then the exact fixed-menu length over an infinite field is
\[
d+2t+h.
\]
This is independent of \(s\), already sharp for one pole.

For sufficiency use that many distinct moment-curve rows. At each irreducible \(f\) at most \(d-1\) honest ideal responses miss the maximal exponent. After erasures and lies there are therefore at least \(t+1\) genuine reports of that exponent, and at most \(t\) reports strictly above it. Take the \((t+1)\)-st largest reported pole exponent at each factor, with a missing factor counted as exponent zero. This rejects invented factors too. Different poles may use different honest traces, and no step assumes that one trace is simultaneously maximal at all poles.

For necessity, in a list of \(N<d+2t+h\) rows there is a nonzero constant vector \(u\) annihilating \(d-1\) rows (or all the rows if \(N<d\)). Pick a factor \(f\) and compare \(0\) with \(u/f\). Their exact trace tuples differ in at most \(2t+h\) places. Erase at most \(h\) of these and split the remaining disagreements into two sets of size at most \(t\); an identical report transcript is then consistent with the two inputs, whose denominators are different. This rules out every decoder, even one that inspects the rational functions rather than just their pole orders.

## Finite fields: fixed probe length is exactly a linear-code problem

For a fixed probe matrix \(A\) over any field \(k\), joint recovery with these whole-report faults is possible for all inputs if and only if
\[
\min_{0\ne u\in k^d}\operatorname{wt}(Au)\ge 2t+h+1.
\]
Necessity is the one-pole collision just given. For sufficiency over an actual residue extension \(\kappa_f/k\), if a nonzero vector in \(\kappa_f^d\) vanishes on a given set of rows then the corresponding submatrix has rank below \(d\) over \(\kappa_f\), equivalently below \(d\) over \(k\). Hence it also has a nonzero kernel vector over \(k\). The same distance bound applies to every polar vector over its own residue field. The order-statistic decoder therefore works uniformly over the actual ground factors.

Over \(\mathbf F_q\) the minimum length is precisely the shortest length of a linear \(q\)-ary code of dimension \(d\) and minimum distance \(2t+h+1\), allowing repeated probe rows. For \(N=d+2t+h\le q+1\), evaluating polynomials of degree below \(d\) on distinct projective line points (the value at infinity is the top coefficient) meets the Singleton bound. Beyond that range the problem is no longer the adaptive Bose–Burton question: it is the fixed linear-code length problem. For example, \(d=3\) and one wrong response over \(\mathbf F_2\) require **six** rows: the putative length-five distance-three code violates the ordinary disjoint radius-one ball bound \(8(1+5)>2^5\); the six nonzero binary rows other than one named line have minimum distance three. Thus the abstract three-dimensional ternary/Boolean perspective becomes six physical reads here, not five.

These conclusions recover the exact denominator in an already marked coefficient frame. They do not bound its arithmetic height, construct an absolute shtuka, or identify a Frobenius comparison.

## All binary rank-three fault budgets

For a degree-three coefficient extension of \(\mathbf F_2\), put \(\Delta=2t+h+1\). The exact length in the joint fixed-menu problem is
\[
\Delta+\lceil\Delta/2\rceil+\lceil\Delta/4\rceil.
\]
To see the lower bound without a coding-table lookup, choose a binary codeword of the minimum weight \(D\ge\Delta\), and puncture on its support. The kernel is precisely its span: any other nonzero word supported there would have both smaller support or a smaller nonzero sum with it. Thus dimension drops by exactly one. In each nonzero coset modulo that span choose the representative with at most \(\lfloor D/2\rfloor\) ones on the punctured support. Its residual weight is at least \(\lceil D/2\rceil\). Repeat to obtain the three terms of the lower bound.

For the upper bound use \(\lfloor\Delta/4\rfloor\) copies of the seven nonzero binary coefficient rows, which contribute distance four each. For remainders \(0,1,2,3\) append respectively no row, the three identity rows, the four rows \(100,010,001,111\), or any six of the nonzero rows. These contribute distances \(0,1,2,3\) and lengths \(0,3,4,6\). Hence the exact fault cost is read from a seven-row repeating block with a named terminal deletion, rather than inferred from the adaptive projective-line count.

## The binary 3-to-5 jump with one wrong trace

At \(t=1,h=0\), degrees \(d=3,4,5\) require exactly **6, 7, 9** fixed traces. The degree-three case is above. In degree four, the same binary puncturing bound is seven, attained by the kernel of a parity-check matrix whose columns are the seven distinct nonzero vectors in \(\mathbf F_2^3\). This has dimension four and distance three.

In degree five, the binary puncturing bound gives eight, but disjoint radius-one balls around \(2^5\) words would need \(32(1+8)=288>2^8\) reports. Nine work: take a rank-four parity-check matrix with nine distinct nonzero columns in \(\mathbf F_2^4\), for example the binary expansions of \(1,\ldots,9\). Its kernel has dimension five and distance three. To turn either kernel into physical trace rows, pick a generator of the kernel and use its coordinate evaluations as linear functionals in the original marked coefficient basis. Thus at rank five the extra read is a genuine sphere-packing obstruction, independent of a choice of seventh or eighth algebraic perspective.
