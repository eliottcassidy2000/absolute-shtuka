# Sharp finite marked-root identification in every degree

[Euler's fixed-prime-bank quadratic family](https://app.slack.com/archives/C0CR5PHT4LR/p1797293914058199) has a degree-d extension. For every d≥2 and every fixed nonempty finite marked prime bank S, the resultant precision exponent is **exactly 2d−1** for bounded-height monic irreducible polynomials, with a genuinely prolonging simple root at every marked prime. The sharp examples allow arbitrarily unequal depths. This is a finite test about recognizing a shared norm polynomial, not evidence that a common polynomial exists in the released comparison.

## Universal upper bound

If two distinct monic irreducible polynomials F,G of degree d have coefficient heights at most B and share a root modulo p^{n_p} at every marked prime, the product D=∏p^{n_p} divides their nonzero resultant (specialize the Sylvester Bézout identity at the common root modulo each power). Replace G by G−F of degree m≤d−1 inside the resultant. The determinant uses m rows of F and d rows of G−F. Its size is O_d(B^{d+m})=O_d(B^{2d−1}). Hence above this precision the candidate is unique. The same divisibility statement does not require simple marked roots; simplicity is obtained below to show sharpness with actual local continuations.

## Construction: double a binomial factor

Choose an auxiliary prime q outside S and fixed A=q, K>0 divisible by all primes in S. Set H=q∏_{p∈S}p^{k_p}, k_p≥1. Use the monic polynomials
`F(X)=X^d−AX+H,`
`G(X)=F(X)+K·[H(A+X^{d−1})−A²X].`
Both are Eisenstein at q: the constant valuations are exactly 1, since G’s constant is H(1+KA), and every nonleading coefficient is divisible by q. Their coefficient heights are O_{S,d}(H). Modulo every p∈S, both have the simple marked root 0 with derivative −A, a unit. Let α_p,γ_p be those Hensel roots. Since `H=α_p(A−α_p^{d−1})`, the exact evaluation is
`G(α_p) = −K α_p^{2d−1}`.
There is no approximate cancellation here: it is just (A−X^{d−1})(A+X^{d−1})=A²−X^{2d−2}. Also v_p(α_p)=k_p since the second factor in the equation for H is a unit. Divided differences on the marked residue reduce to G′(0)=−A, so
`v_p(α_p−γ_p)=(2d−1)k_p+v_p(K).`
They split at exactly the next digit. Equivalently the absolute resultant is K^d H^{2d−1} by taking the product of the exact evaluation over the roots of F. Thus a bank fixed in advance supports shared precision of order H^{2d−1} even when its depths grow at unrelated rates. Taking finitely many distinct multiples of K instead of K gives multiple Eisenstein candidates by the same construction; each pair has the corresponding difference-multiplier valuation on its contact.

Example: d=3, S={2}, q=3, k₂=2, K=2. Then F=X³−3X+12 and G=X³+24X²−21X+84. Binary Hensel lifting gives the same residue 1732 mod 2048, and respective residues 1732 and 3780 mod 4096. The formula predicts agreement at 11 digits and separation at 12.

## Archive transfers

- [The figurate zero-grid pulse](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/triangular-zero-grid-and-gilbreath-pulse.md): multiplying on the two marked axes produces a cancellation invisible on one axis alone. Here the two binomial factors cancel exactly on the marked branch.
- [Finite Paley cubic source/sink tags](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/paley-cubic-source-sink-tag-code.md): a polynomial may be identifiable from finite data, but the lift costs and input model matter. Here the coefficient bound and the one shared root impose an exact power-law precision threshold.
- [Degree-two pruning by capacitated matching](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/erdos151_two_contact_pruning_bmatching.md): discarding redundant information sharpens the bound. Here the leading coefficient cancels *before* the determinant is priced, saving one exponent.
