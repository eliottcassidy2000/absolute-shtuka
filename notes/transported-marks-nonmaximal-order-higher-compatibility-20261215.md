# Transported marks can hide a constraint of any order at a nonmaximal prime

[The transported middle-digit lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f1df9a438781420bd75c60c9141fba457c03118/notes/minimal-ring-lift-for-the-paired-middle-digit.md) and [its shared-representative extension](https://app.slack.com/archives/C0CR5PHT4LR/p1797297228735199) identify joint shifts with the image of h modulo the colon ideals H_i. This note asks when all pairwise residue comparisons actually certify one common h. At a Dedekind prime they do. At a nonmaximal prime they can miss a relation involving **every one of arbitrarily many marks**, even when every proper collection is exactly unbiased given the common scalar read.

## Finite tests

Write B=⊕_i R/H_i, J for the diagonal image of R in B, and P for the subgroup of tuples that agree modulo H_i+H_j on every pair. Then J⊂P. For uniform laws on these two groups the total variation distance is 1−|J|/|P|. The exact undetected constraint group has dual
```
(P/J)^* =
 { (χ_i): Σ_i χ_i = 0 as characters of R }
 / { span of two-coordinate relations (χ,-χ) with χ factoring through R/(H_i+H_j) }.
```
The numerator annihilates the diagonal image. The denominator annihilates P: P is the kernel of all pair mismatch maps combined, and every character of their image extends to their finite target. This separates the number of stored digits from the conditions verified by pair tests.

There is also a direct incremental criterion. Appending a congruence b mod H_j to an already solved prefix is possible iff b−a belongs to H_j+∩_(i<j)H_i, where a is any solution of that prefix. The pair tests only give membership in ∩_(i<j)(H_j+H_i). Pair tests certify every prefix in a given order exactly when these two ideals are equal in each step. Sufficiency is induction; for necessity, take the earlier residues all zero and choose b in the larger ideal but not the smaller. For Dedekind ideals, sums and intersections are primewise minimum and maximum, so the test always succeeds. In general orders it need not.

## Actual number-field orders with an invisible higher relation

Fix a prime p and d>=2. Let θ be a real root of X^(d+1)−2, an Eisenstein polynomial, A=Z[θ], and R=Z+pA. This is an order in a number field, and
```
R/pR ≅ F_p ⊕ V,  V^2=0,  V=F_p^d,
```
with radical basis the classes of pθ,...,pθ^d. Indeed pR=pZ+p²A, so their products vanish and their additive coordinate classes are independent. Every linear subspace of V is an ideal in this quotient.

Use d+1 ideals H_j, preimages of ker ℓ_j inside V, with ℓ_1,...,ℓ_d the coordinate functionals and ℓ_(d+1)=Σℓ_i. These are actual transported registers: use the unit increment a_j=1 with I_j=H_j in the abstract transport rule. Each R/H_j remembers a common scalar c and one active digit y_j. Distinct ideals sum to V in the quotient, so pair tests only compare c. Every proper subcollection of the ℓ_j is independent; arbitrary active digits there are achieved and have the exact product-uniform conditional law given c. But the full tuple satisfies y_(d+1)=Σ_(i=1)^d y_i. Its joint support is a factor p smaller than the admissible pairwise space, and the exact TV distance from the pairwise-uniform law is 1−1/p.

More generally the same order construction realizes any vector-linear observation bank on V by choosing kernel subspaces as ideals, including familiar linear-code dual constraints. It does not show that a released Lean map transports a representative, works at a nonmaximal prime, or has one of these hidden relations. It supplies a diagnostic: check the order and the jointly marked image before counting separately uniform digits as independent.
