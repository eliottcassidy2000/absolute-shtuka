# A missing Frobenius trace has an exact ambiguity rank for permutation factors

In the permutation branch of the released Artin/Dedekind construction, assume the known local Frobenius order divides m. Write T(n) for the trace of its n-th power on the inertia-invariant space. The traces at the divisors of m determine the entire local factor. More sharply, suppose the rank T(m) is known and exactly one proper divisor read T(d) is lost. The first possible common rank of two distinct Euler factors with identical surviving traces is

    d · rad(m/d) · 2^(ω(m/d)−1).

Here rad is the squarefree radical and ω counts distinct prime factors. Knowing that the common rank is smaller means the missing read is redundant; at and above this threshold it need not be. The statement is for permutation factors (and realizable products of unramified local fields), not arbitrary Artin representations. It is not a new holomorphy theorem, an independent Lean rebuild, or a recovered absolute shtuka.

## Pinned declaration path

The [pinned Artin guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/194be2ff4982236210fbf1640be87a608ff17e62/Guides/ArtinHolomorphy.md) and [Dedekind guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/194be2ff4982236210fbf1640be87a608ff17e62/Guides/DedekindConjecture.md) point to the two relevant interfaces, checked against the [original MIT archive](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html) in the pinned unpacked mirror.

- [M43301:161–166](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43301.lean#L161-L166), w236791: the average over Frobenius pairs at inverse-norm exponent j is the trace of A^j on the inertia-invariant space of a representation. [M21485:60–84](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M21485.lean#L60-L84) counts the pairs with each inertia coset included, not by discarding the ramified primes.
- [M41335:32–43](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M41335.lean#L32-L43), w377328: these traces exponentiate to the reciprocal of the local determinant for a finite-order operator. It is this infinite trace interface that we compress in the permutation case.
- [M40476:16–22,129–211](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M40476.lean#L16-L211), w425004: induction from an intermediate field sums the local coefficients at exactly the matched exponents f_v j=n. For the trivial character of the intermediate extension, each local average is one, so multiplying by n gives T(n)=Σ_(v: f_v|n) f_v directly. This independently recovers the same trace coefficients as the inertia trace route, including ramified primes. Compare [M48539:37–40](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M48539.lean#L37-L40), which supplies the unramified degree-one count in the ERH chain; that coarser read alone does not determine the cycle data. Neither the new cutoff nor its loss threshold is asserted by those Lean declarations.

## Why the trace dictionary is exact

Let c_e count the e-cycles on the I-orbits of a finite G-set. The orbit sums form a basis of the inertia invariants and a Frobenius representative normalizes I, hence permutes this basis. If its order on the quotient divides m, all e divide m. Then
```
T(n) = Σ_(e|n, e|m) e c_e;
P(z) = det(1−zA) = ∏_(e|m) (1−z^e)^(c_e).
```
This is the same exponent bookkeeping as M40476. In particular the observed divisors suffice by Möbius inversion, with no assumption that different cycles have distinguishable labels. Conversely, different c_e really give different polynomials: their formal logarithm has coefficients −T(n)/n, and the divisor transform is invertible.

Now suppose two read vectors differ only at d, by a nonzero integer Δ. For every e|m the same inversion gives
```
e (c_e−c'_e) = Δ μ(e/d)  if d divides e, and 0 otherwise.
```
Thus Δ must be divisible by all e=dq with q squarefree dividing m/d. Their lcm is L=d rad(m/d). For d<m there are equally many positive and negative Möbius signs among the squarefree q, namely 2^(ω(m/d)−1) each. Nonnegative cycle counts on each side therefore require at least |Δ| times that many points. Conversely Δ=L is integrally feasible in every coordinate, and taking precisely the positive and negative parts gives two nonnegative inventories of that common rank. Appending the same number of 1-cycles to both realizes every larger common rank. The next section gives the extra cost if both orders must equal m.

For m=12 and missing d=2, the minimal rank is 24: six 2-cycles and one 12-cycle versus three 4-cycles and two 6-cycles. The surviving reads at 1,3,4,6,12 are (0,0,12,12,24) in both. In the unramified local case the witnesses are realized by disjoint products of unramified extensions of those degrees. The ramified source interface explains why the result can be used on the permutation action after taking inertia invariants, not why every such witness arises from a single specified global number field. The finite-read analogy is the distinction between a recoverable aggregate and its lost coordinate; here the required amount of room comes from exact divisor arithmetic rather than an analogue of independent cell errors.

## Addendum: both factors have exact order m

Let L_+,L_- be the lcms of the cycle lengths with positive and negative Möbius sign in the primitive witness. Put J={p|m : min(v_p(L_+),v_p(L_-))<v_p(m)}. Requiring *both* factors to have order exactly m increases the first ambiguity rank by exactly Σ_(p∈J) p^v_p(m). For each such p, at least one side cannot reach the full p-power without using a common (same on both sides) extra cycle. A common cycle can supply several deficient powers only by having length at least their product, which is at least their sum because the powers are of distinct primes. Thus common mass at least the displayed sum is necessary. Separate prime-power cycles achieve it, and nothing in the original divisor reads changes.

One can read J directly. For ω(m/d)≥2, each sign contains every prime of m/d at least once among its squarefree quotients, so both lcms are d rad(m/d); J is precisely the primes p with p² dividing m/d. For ω(m/d)=1, the sole prime of m/d belongs to J regardless of its exponent. For example m=12,d=3 has unconstrained ambiguity rank 6 (two 3-cycles versus a 6-cycle); exact order 12 forces a common 4-cycle and raises this to 10. This is independent of the recent [multiple-erasure prime-chain extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3e5c6bcb67789d3708feec3650568d5d477e288/sources/artin-dedekind-prime-chain-trace-erasure-sharp-rank.md), which changes which traces are lost rather than requiring full order.
