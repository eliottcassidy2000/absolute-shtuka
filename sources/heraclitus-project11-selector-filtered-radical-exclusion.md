# Project 11: the Witt selector only charges prime support above k

This follows the independent [stage-one port ledger](./heraclitus-project11-asymmetric-linear-port-exponent-ledger.md) one step farther through the final prime-avoidance register. It is a paper-level source comparison, not a compiled change, an improvement in the released ABC bound, or a definition of an absolute shtuka.

## Call ledger

- [Original M56484, lines 88–114](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M56484.lean#L88-L114): in v285448, the nonzero integer M enters the assumptions only through its logarithmic height. The output requires p>k and p∤M. The null submodule and its evaluation do not depend on M. The separate number-field interface w763284 has the same avoidance mechanism and an additional map/norm output; no terminal number-field theorem is inferred here.
- [Original M03901, lines 48–83](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M03901.lean#L48-L83): the rational caller fixes J=4 log c and takes M=bc. The only downstream uses of p∤M are p∤b and p∤c, to ensure the characteristic-p image of the target is nonzero. The arguments of the null map and the p power evaluation stay fixed.
- [Reading edition, RadicalContradictionViaWittEvaluation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Abc/R/RadicalContradictionViaWittEvaluation.lean): main still compares identical to f2003120. The name of the avoidance witness describes its existing use; it does not restrict the generic selector to the integer bc.

## Exact compressed exclusion register

Let A be the squarefree product of primes >k dividing bc. To additionally avoid a finite set E of auxiliary primes, let R be the squarefree product of primes >k in supp(bc) ∪ E. Take M=R. Since p>k, p∤R is exactly the same as jointly excluding the prime factors of bc and all of E among possible output primes. The height test becomes the integer check R≤c^(4k), with equality allowed. This is the exact cost of describing the *same* exclusion set among all primes >k via a single nonzero integer: every such integer is divisible by R, so |M|≥R. If a caller knows other restrictions on the actual output primes it may be able to compress farther; the minimality does not assume or infer which primes satisfy the null condition.

In the contradiction hypothesis with small radical, the base charge log A is at most (1−1/j) log c, not the 2 log c estimate for log(bc). Thus a disjoint auxiliary mark of logarithmic size at most (4k−1+1/j) log c can be added without changing any stage, point, κ or k. This is slack in the avoidance register only. It neither relaxes the term 1/k in the two stage inequalities nor lowers the threshold expressed by w391297.

## Equivalent prime-volume statement at fixed legal inputs

Before imposing the terminal nonvanishing argument, fix all the non-M inputs and let G be the primes >k that satisfy the selector's null-evaluation conclusion and do not divide bc. Assuming A≤c^(4k), the strengthened avoidance assertion for arbitrary auxiliary sets E is equivalent to:
```
G is infinite, or  A * product(p in G) p  >  c^(4k).
```
If the finite product fits, mark exactly G together with the base avoidance support and the selector must find a prime outside G, a contradiction. Conversely an allowed mark cannot contain this whole finite product, and an integer mark cannot contain an infinite set. Strictness here differs from the weak inequality for an admissible mark. No upper bound on the output primes or unconditional cardinality bound follows from this argument. The original rational terminal call instead proves G empty under its counterexample assumptions, so a single selector application already suffices there. This identifies a reusable interface for other arguments, not a second way to strengthen that conclusion.
