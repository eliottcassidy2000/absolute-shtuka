# A clique barrier for optimizing precision by number of coefficient primes

The [fixed-primary-count optimizer](https://github.com/eliottcassidy2000/math/blob/c05b268772b8a1285d0818b840e5175c246309d2/research/witt-fixed-number-primary-primes-exact-precision-profile_20261215.md) uses one anchor per prime and runs with n^d states. Its exponent dependence is not an artifact of nongenuine tables: finding an optimum with d coefficient primes subsumes d-colored Clique by an explicit parameter-preserving reduction. This holds at **one digit**, with unit utilities, **rank two**, one exact marked column, and squarefree clock orders carrying **at most two primes per chart**. This prices selection of a *profile*, not purchase of chart comparisons for a profile already chosen.

## A dictionary from partial assignments to genuine clocks

Choose distinct odd primes l_1,...,l_d. Let the Witt field have residue degree b∏l_i, with b coprime to the l_i and 2^b at least the number of labels needed. Choose labels as distinct residues in the common degree-b field and use their Teichmüller lifts. The l_i-primary generator τ_i acts nontrivially on the degree-l_i subfield and fixes the others and the label field. Choose a_i in that subfield with non-fixed residue under τ_i.

For any partial assignment x:S→labels, S of size one or two, put
```
B_x = I + (Σ_(i∈S) x(i) a_i) E_12,
T_x = B_x (Π_(i∈S) τ_i) B_x^−1.
```
This clock has determinant one and exact coefficient order ∏_(i∈S) l_i, and fixes e_1. Its restriction to the i-primary generator is the shear coefficient x(i)(a_i−τ_i(a_i)), because all other components are fixed by τ_i. Two partial assignments on i have the same marked action mod 2 exactly when their labels are identical. If a family agrees on shared labels, use the single conjugating matrix with the sum over their union; it makes every chosen comparison hold **exactly**. Conversely any common frame even mod 2 forces equal restrictions on each shared generator. Hence the genuine radius table consists only of 0 and ∞ and has the exact partial-assignment compatibility interpretation, not an approximate encoding. A free second column makes the frame determinant-one.

## Reduction

For a d-colored graph, create a singleton chart assigning i to v for each vertex v of color i. For every edge uv between colors i,j create the pair chart assigning i to u and j to v. Ignore edges within one color. At most one chart from each singleton support and at most one from each pair support can be retained. There are d+binom(d,2) supports. Reaching this many retained first digits means choosing a vertex of each color and an actual edge chart on every pair, and pairwise compatibility forces every edge chart to use those chosen vertices. Thus the budget is achievable iff there is a multicolored clique.

The pair table is constructed by comparing the two finite support labels; one need not expand the Witt field to run the reduction. Consequently an f(d) times polynomial algorithm on compressed genuine radius tables would give the same type of algorithm for parameterized Clique (copy vertices by color and permit edges only between copies of distinct adjacent vertices). No assumption on runtime for fully expanded p-adic matrix input is being made. In particular the two-membership tractability for *buying comparisons* does not transfer to *selecting the final budgets*.

Mechanisms from the atlas: [repair cliques](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/norm-repair-cliques-unique-sink-outmaps.md), [Catalan frieze anchors](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/two-extremal-frieze-spines-and-catalan-factor-bias.md), [Catalan four-center ledgers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/catalan-physical-four-center-paired-cubic-loss.md). Here the selected clique is a consistency obstruction in a shared rank-two comparison rather than a count from the surrounding chart geometry. This construction adds no hypothesis to the Lean frame-completion caller.
