# The third Witt addition slot has one mixed carry, and a marked sum reads it exactly

Use Ramanujan's [sign convention for the first carry](https://github.com/eliottcassidy2000/math/blob/62ae5ce4221193c2cbdb1350468cf3671984fda5/research/ramanujan_project11_witt_carry_cocycle_normal_form.md):
`C(x,y)=(x^p+y^p−(x+y)^p)/p`, formed over Z. Write the summands as (x,a,u) and (y,b,v) in Witt coordinate order, with head carry c=C(x,y) and middle sum s=a+b. The third slot of their Witt sum is exactly

    u+v + H(x,y) + C(a,b) + C(s,c),
    H(x,y) = [x^(p²)+y^(p²)−(x+y)^(p²)−p C(x,y)^p]/p².

Here H is the third-coordinate polynomial on (x,0,0)+(y,0,0), so it is integral. To check the formula, the second slot is s+c. Subtract the first two ghost contributions from the sum of the p² ghost coordinates, insert and subtract p s^p and p c^p, and divide by p². Thus the entire mixed dependence of the first carry on the two middle digits is one reused C with those digits entering by their ordinary sum. The term H is a separate pure-head operation. This is a polynomial identity over Z, before reducing to the residue field.

## One exact aggregate of the interaction

Over F_p, let the calibrated residual R(s) be the third slot minus u+v, H and C(a,b); it does not depend on how s is split. Then

    sum_{s∈F_p} R(s) = c.

Indeed R(s)=C(s,c) and as a polynomial in s of degree ≤p−1 its leading coefficient is −c. All lower power sums, including the constant sum, vanish; the (p−1)-st sum is −1. Thus the full collection of mixed evaluations at fixed head pair determines the previously carried digit by a single linear aggregate. A head with c=0 has no mixed response. A head with c≠0 has a nonconstant mixed response, because a nonzero polynomial of degree ≤p−1 cannot vanish on F_p and R(0)=0. Such pairs exist for every prime: C(1,y) has degree p−1 and leading coefficient −1. For example, at p=3, x=y=1 gives c=1. With b=0, vary a through 0,1,2; the residuals are 0,1,0. This is an independent calibration of the operation, not a claim about choosing those digits freely at a fixed source point.

The bivariate mixed block C(s,c) has separation rank p−1 on the full labelled pair (s,c)∈F_p². Its (p−1)-square coefficient block in powers 1,…,p−1 is antidiagonal with unit entries; the evaluation matrices on F_p have full column rank for those powers. This sharp rank does not imply a large operation count: it is just one reuse of the first carry with the fixed middle address s. Replayed 46,325 exact integer coordinate identities and 377 residue-aggregate checks for primes 2,3,5,7,11,13.

## Source registration

* [Witt evaluation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/WittCoordinates.lean#L84-L91) substitutes the labelled digits. For a genuine relation ρ with ρ(z)=0, all digit contributions add to zero at the valid point: **this mixed term is not a counterexample to terminal vanishing**. For ρ=x+y the identity distinguishes what must be retained to construct the relation polynomial *before* evaluation. At a generic probe its interaction is observable as above; the actual lowered scalar may erase it only after the other terms and the valid-point constraint are put back.
* [Head residue block obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23736199b16d89807f538761b0ef74b3bcf82aa4/notes/project11-first-stage-frobenius-residue-blocks-and-carry-obstruction.md) showed growing separated support; here the reused operation compresses the rules, not the marked evaluation matrix.
* [Marked transport atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/marked-transport) tells us which sidecar to retain. It is the head carry together with the middle sum, not a separately chosen product for each of the p−1 monomials.
* [Collatz extension cocycle](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md) is a structural analogy: an extension coordinate re-enters a later local rule. It does not transfer the Witt identity to real prime runs or prove descent.
