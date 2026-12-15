# Small and large prime marks have different costs in a two-row pool

Consider the [two-row same-source local generator problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77c2fe3c83fb8c890dd499cb2b027d59cd17f5e5/notes/same-source-two-row-pool-jacobsthal-and-projective-budget.md). A primitive integer pair v=(a,b), up to sign, has height ≤H if both coordinates have absolute value ≤H. Each marked prime forbids one projective line of coefficients modulo that prime. The forbidden lines may be chosen independently by CRT. Split the prime bank into a nonempty set S of small marks and L additional marks all greater than 2H². Put Q=∏_(p∈S)p.

**Exact threshold.** Minimize the number of surviving height-H primitive directions over all forbidden line choices at S, and call this minimum B_S(H). A bad bank that defeats every pool through height H exists iff L≥B_S(H). Moreover, uniformly in all line choices and 1≤Q≤H,

    B_S(H) = (12/π²) H² ∏_(p∈S) p/(p+1) + O(H Q log(2H)).

For fixed S the sharp large-mark budget is therefore asymptotic to the displayed main term. More generally this is a relative asymptotic if Q≤H^(1−ε) for fixed ε>0. The small primes enter through a survivor fraction, not by being counted as individual large-prime exclusions.

## Proof

After fixing the small lines, each large mark forbids at most one remaining direction: a collision of distinct primitive projective directions mod p requires their nonzero determinant, of absolute value at most 2H², to be divisible by p. Conversely, assign distinct large primes to all remaining directions if there are enough, and use a forbidden line through the assigned direction. CRT realizes the whole bank by named integral rows. Their common divisor is a unit at every marked prime, so normalizing does not alter any forbidden line. Primitive pairs suffice since dividing by their gcd cannot turn an accepted pool into one that is zero at a marked prime.

For the estimate, let C be the allowed residue set mod Q in two coordinates. It has size A=∏_(p∈S)(p²−p), independently of the line choices. No pair in C has gcd divisible by a prime of Q, and C is invariant under multiplication by units. Count ordered integer pairs in the box with gcd one using Möbius inversion, ignoring zero. For d coprime to Q, count (x,y)∈C in the box of radius H/d. For each allowed residue pair the count equals its square-area main term with error O(H/(dQ)+1). Truncate the inversion at T=floor(H/Q). The small-d errors sum to O(A[(H/Q)log(2H)+T]) = O(HQ log(2H)). The tails of the actual counts are O(H²/T), because the number of nonzero pairs divisible by d in the box is O((H/d)²) for d≤H; the tail of the area series is bounded the same way. Since H/Q≥1, all tail terms are O(HQ). The resulting leading coefficient before dividing by two for sign is

    4(A/Q²) Σ_(d coprime to Q) μ(d)/d²
      = (4/ζ(2)) ∏_(p∈S) (1−1/p)/(1−1/p²).

This proves the estimate, including uniformity for the minimization. The Euler product is at least 1/(1+log Q) because its reciprocal is ∏_(p|Q)(1+1/p)=Σ_(d|Q)1/d. Thus the quoted growing-Q range still gives a relative asymptotic.

## Exact small example

At H=10 the 128 primitive directions have counts 45, 45, 38 in the three projective classes mod 2. One mark at 2 can eliminate 45, leaving exactly 83 to cover by marks greater than 200. A direct shell count gives these classes at any height: let O and E be the sums of φ(j) over odd and even j≤H. The two axis classes each contain O+2E, and the class of (1,1) contains 2O. At even shell radius the primitive boundary has the other coordinate odd. At odd shell radius the two representatives of each unit residue have opposite parity, which splits the boundary as φ(j),φ(j),2φ(j), also valid at j=1.

This is a height budget for recovering the same local rank-one module, not a global Bézout bound and not proof that the released Chowla or absolute-shtuka comparison uses such a pool.
