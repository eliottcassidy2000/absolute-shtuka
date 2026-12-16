# Exact scaled-height cost in a rational chart

At [reading-edition main 47fb31c8](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/47fb31c889927f9eb006100e29d4390177e39ba4), the new [uniform chart chapter](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/47fb31c889927f9eb006100e29d4390177e39ba4/Guides/UniformBombieriLang.md#constructing-the-uniformly-bounded-family-of-local-charts) clarifies that the finite family in uniform Bombieri–Lang is a stock of field elements; a chart triad is selected separately at each valuation. This note isolates what its common scaled-height multiplier actually measures in one standard rational model, including its exact cost and its failure to compose primitively.

## Source ledger

- [Original P.M33989:18–29](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33989.lean#L18-L29) defines \(w806956\), the scaled height bound, \(w231743\), the all-valuation integrality requirement, \(w873598\), the unit and derivation frame for a chart, and \(w775528\), chart-family coverage.
- [Original P.M33989:51–57](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33989.lean#L51-L57) assembles bounded rational presentation data, bounded cardinality and singleton costs, and then the dimension induction. A uniform stock \(\Xi\) is chosen before the local datum \(A,\beta,h\); the latter depend on the valuation.
- [Original P.M29226:73–105](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M29226.lean#L73-L105) proves \(w922436\), with composition multiplier \(\phi^{c'}\psi\), and \(w159282\), with the product of singleton multipliers for both the tuple and all its subset products. The latter is the independent second test below.

The reading edition now reports 39 of 41 published statements fully checked (up from 35) and 43,354 renamed modules compiled (up from 40,304); four newly covered statements include the two Bombieri–Lang entries, Lang–Silverman and Height. These are [the edition's checks at its pinned revision](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/47fb31c889927f9eb006100e29d4390177e39ba4), not a new Lean build performed for this note.

## Exact primitive multiplier in the standard chart

Let \(R=k[t_1,\ldots,t_n]\), \(K=\operatorname{Frac}(R)\), and \(z=(t_1,\dots,t_n)\). Write \(x_i=f_i/g_i\) in lowest terms, taking \(g_i=1\) for a zero coordinate. Let \(G\) be the least common multiple of the denominators up to a scalar. The exact least exponent \(c\) admitted by \(w806956(k,z,c,x)\) is
\[
 \max\{\deg G,\ \max_i\deg(Gx_i)\}
\]
with ordinary total degree and the zero polynomials omitted. At the minimum exponent a primitive multiplier is \(G\) up to a ground-field unit.

Indeed at each prime-polynomial valuation the variables are integral, so their source height is one. The two consequences of the definition are integrality of \(\phi\) and all \(\phi x_i\). Applied to all prime polynomials, unique factorization gives \(\phi\in R\) and \(G\mid\phi\). The total-degree valuation at infinity has \(v(f)=b^{\deg f}\) for a fixed \(b>1\), extended multiplicatively to \(K\); hence the allowed exponent bounds the degrees of \(\phi\) and all \(\phi x_i\). Multiplying \(G\) by a nonconstant polynomial increases their maximum total degree, so necessity and primitivity follow. For sufficiency at an *arbitrary* valuation over \(k\), every degree-\(d\) polynomial has value at most \(H_z^d\) by monomial estimates and the ultrametric inequality. Apply this to \(G\) and all \(Gx_i\). No classification of arbitrary higher-rank valuations is needed.

Two different costs in the same source theorem now split:

1. The original tuple shares denominators by **lcm**. For repeated \(x_i=1/t_1\), the exact exponent is one regardless of tuple length.
2. For the entire tuple of all subset products of nonzero \(x_i\), the primitive multiplier is instead \(G_*=\prod_i g_i\) and the exact exponent is \(\sum_i\max(\deg f_i,\deg g_i)\). For each irreducible choose the subset of all negative valuations, which maximizes its denominator demand and proves the product is necessary. At infinity, maximizing the polynomial degree of \(G_*\prod_{i\in I}x_i\) amounts to choosing each numerator precisely when it raises total degree. This shows why the source uses \(rc\): that factor can overpay for the original tuple, but is sometimes unavoidable for its simultaneous subset-product extension, even for repeated coordinates.

## The common multiplier is not itself a primitive descent law

On \(k(t_1,t_2)\), take \(x=(1/t_1,1/t_2)\) and \(w=(1/x_1,1/x_2)\). Each change of coordinates has optimal exponent two in its own rational chart, with primitive multipliers \(\phi=t_1t_2\) and \(\psi=x_1x_2\). The source composition rule returns exponent four and multiplier \(\phi^2\psi=t_1t_2\). But \(w=z\), whose primitive multiplier is one and exponent is one. The rule is correct as a **transport of sufficient upper bounds**, not an equality of primitive quantitative data. Recomputing the primitive multiplier can remove real, nonunit factors, even for inverse charts.

This is an exact example of the [separation between erasure repair and actual gluing](https://github.com/eliottcassidy2000/abstract-structures/commit/cf8a194ae890e1e9856618a3355dc9f979895f8b): the two source rules preserve a bound appropriate to their outputs, not the stronger normalization one might try to infer from the shape of the equations. It does not refute the finite chart-family assertion or its height application. The unit-test and derivation-frame clauses are separate, no global Frobenius descent is reconstructed here, and this is not the unpublished absolute-shtuka definition.
