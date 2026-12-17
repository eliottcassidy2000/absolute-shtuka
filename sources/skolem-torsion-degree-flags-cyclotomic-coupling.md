# Exact degree-by-phase budgets for torsion-dominant Skolem packets

The [torsion-packet reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7f367888144aade842e729ff95189a9b93cd7c2/sources/skolem-torsion-dominant-packets-fourier-rank-and-effective-tail.md) combines the tied bases by residue and tests the entire polynomial before falling through to a smaller modulus group. A single number of live phases loses one thing the [source tail bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/91204c7eda34d0d4ea45f8aaf0a454cda17488ae/sources/skolem-original-integer-root-content-and-dominant-degree-gap.md) uses: *the first surviving degree in each phase*. The following records that degree and the coupling between thresholds.

Write F_d(Z)=Σ_f [X^d]P_f(X)Z^f, and at each degree cutoff let W_d be the span of rows F_e for e≥d. Put r_d=dim W_d, and let b_d be the number of phases where some coefficient of degree ≥d survives. All budget statements below concern nonzero ranks; at rank zero all phases are dead. The exact masks come from D_d=gcd(Z^L−1,F_e:e≥d). In particular, a phase in the difference between successive live masks has its degree known exactly, not just bounded above. This can therefore sharpen the singleton degree-gap guard *locally*; no claim is made about non-torsion phases or Lean reconstruction.

## Prime-period packets over a splitting field

For L=p prime, with the s exponents taken from an arbitrary prescribed support S, the sharp inequality is
```
b_d ≥ p−s+r_d.
```
Indeed on k erased phases the restricted p-Fourier matrix has rank min(k,s), by the nonvanishing minor theorem (see [Tao's prime cyclic uncertainty paper](https://arxiv.org/abs/math/0308286)). Its kernel contains W_d, so k≤s−r_d. Conversely prescribe any s−r_d erased phases and use their full kernel. No further row can vanish on that whole kernel, by the same minor theorem. One may choose nested erased sets for increasing rank, and extend a basis along the corresponding nested kernel spaces; the sharp bounds are simultaneously attainable over a splitting field.

## Arithmetic descent can couple the optimum across degrees

Now work over Q and suppose the exponents are allowed in a consecutive window of s slots, after a common shift. (That shift multiplies each phase by a unit and doesn't affect its degree.) The exact single-threshold formula is
```
min b = L − max { Σ_(a in U) φ(a) : U⊂{a:a|L}, Σ_(a in U)φ(a) ≤ s−r }.
```
In fact any common vanishing set must be a union of full cyclotomic orbits. If its monic polynomial is G, the space of all degree-<s polynomials divisible by G has dimension s−deg G. Conversely let the coefficient span contain G and choose the other r−1 rows among its independent multiples of degree <s. The common gcd is then exactly G. Clearing rational denominators if needed keeps the same masks and ranks. Here sharpness concerns a prescribed *window*; for a sparse prescribed nonconsecutive set, the formula is still a lower bound if the window contains it, but attainment need not hold.

The whole degree profile is characterized by **nested divisors** G as rows are added from high degree down: the next G divides the previous one; deg G≤s−r at each nonzero rank; and G cannot change if rank did not increase. Conversely any such chain is realizable. When G drops strictly, add G itself, which cannot belong to the old span because all old rows were divisible by the previous G. When the gcd stays and rank increases, add any unused independent multiple, available by the dimension bound. A rank-neutral step can add zero. Begin with the first nonzero row equal to its prescribed G. The nested condition is thus exact, not a heuristic repair.

Already L=s=3 separates the two settings. Over Q, at ranks one and two the individually sharp numbers of live phases are one and two, but **(1,2) is impossible in one packet**. One live phase at rank one means the first row is a multiple of Φ₃; with two independent rows the degree budget shrinks to one, and the only positive-degree orbit would be Φ₁, not a divisor of Φ₃. The attainable efficient profiles are (1,3) and (2,2), realized respectively with rows (1+Z+Z²,1) and (1−Z,1−Z²). These are two different ways to allocate the source degree margin. An unmarked live-count bound misses this distinction altogether.

This is a refinement of the phase-sensitive Skolem source comparison; it is not an effective tail for arbitrary non-torsion equal-modulus bases.
