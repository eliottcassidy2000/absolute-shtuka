# What periodic scalar tests do and do not buy for prime selection

The [fixed-input split head-type theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1775255d37e8768ce18d4fee86e08de2a83b685/sources/project11-split-fixed-input-presburger-head-types.md) gives an ultimately periodic test in B=p^(n−1). Here is the exact arithmetic step from that test to one prime for several depths. It reuses the period as a fixed number; it does not give a bound uniform as the source height and cut data vary.

Let M be a certified eventual modulus, G=(Z/M)^×, and S⊂G the eventual accepting unit classes. Enlarge the finitely many excluded primes so that p is above the eventual threshold and coprime to M. Treat n=1 separately: B=1 can lie in the transient. For exponent e=n−1≥1 the pass is a^e∈S, where a=p mod M.

## Dilation rules out a nontrivial unit table in the actual split model

The [patched head-type theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b23e7a12615576d8ea9df81e67f230bd59255143/sources/project11-split-fixed-input-presburger-head-types.md#dilation-removes-the-apparent-good-prime-residue-dependence) proves that nonvanishing in the rational head model persists under **every** integer dilation B→mB. The [given-prime Frobenius embedding](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b57959380b55ff4c7fd974a603cf78e524ac871b/notes/project11-depth-period-stabilizes-on-power-chains.md) already gives the unit-class conclusion: for each a∈G take a sufficiently large good prime p≡a. Its depth reports are periodic and monotone, so the outcome for a equals that for a^ord(a)=1. Consequently for the fixed split hypotheses above, S is either empty or all G. The joint densities below describe tables *without* the persistence theorem; their intermediate values are ruled out in this split case.

All-integer dilation has a stronger consequence for the nonunit head addresses. Write M for any eventual period and F for the eventual failing residue classes. If a∈F and gcd(a,M) divides b, the congruence ma≡b mod M has a positive solution m. Take a sufficiently large representative A≡a and dilate it by m. It follows that b∈F. Therefore F is completely encoded by a unique antichain D of divisors of M, its minimal failing gcd values:
```
for B beyond the threshold: failure ⇔ some d∈D divides B.
```
Conversely any such finite divisibility union is periodic and dilation-closed. This is a classification of the numeric closure, not a claim that every antichain can arise from the source.

The **least eventual integer period** is L=lcm(D), with L=1 for the empty antichain. L is plainly a period. If m is a divisor of M and also a period, suppose d∈D does not divide m. There is a residue b≡d mod m with gcd(b,M)=gcd(d,m): at each prime power in M, keep the prescribed low digits and, where they are zero, arrange exactly the valuation contributed by m whenever there are any higher digits left. This is CRT. Its gcd is a proper divisor of d, so b is not failing, contradicting that m is a period. An arbitrary competing period P can be reduced to gcd(P,M), since on the eventual residue table shift by P generates exactly the cosets modulo that gcd. This proves minimality.

In particular, on B=p^e beyond threshold at a comparison-good prime p, only 1 or a **pure power of p** in D can matter. If 1 is absent and the least pure p-power in D is p^v, the exact eventual failure test is e≥v; if there is none, every exponent beyond threshold passes. Divisors supported on several primes can change the head grid for general B and its least period, but are invisible on positive-depth prime powers. For example the abstract antichain {6,25} has least period 150, yet on all prime powers only the 5-adic switch at exponent 2 survives. Finite initial depths and primes excluded from the comparison are not decided by this rule.

## General periodic gates: densities and synchronization

For a requested finite set E of positive exponents define
```
T_E = intersection over e∈E of {a∈G : a^e∈S}.
```
One prime passes every requested depth precisely when its class is in T_E. In particular, there are infinitely many such primes exactly when T_E is nonempty. Their natural relative density among primes is |T_E|/|G| by the [prime number theorem in fixed arithmetic progressions](https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_lec18.pdf). If T_E is empty there are no sufficiently large permitted primes, even if each individual depth has a positive density.

At one exponent remember the power subgroup G^e={a^e:a∈G}. Since the e-power endomorphism has equal-sized nonempty fibers, the density is |S∩G^e|/|G^e|, not generally |S|/|G|. For two or more exponents the same base class controls all observations. For example, an abstract eventual table M=7, S={2} has acceptance densities 1/6 at e=1 and 1/3 at e=2, but no common prime: 2 squares to 4 modulo 7. This is an arithmetic model of a table, not a claim that this particular table has been realized by Project 11 data.

The all-positive-depth good set is
```
T_∞ = {a∈G : generated cyclic subgroup <a> is contained in S}.
```
It is enough to test exponents 1 through the exponent of G, or just to go once around each candidate's own power cycle. It is nonempty exactly when 1∈S (the base class 1 then works for every deep stage). Its density is the sum of φ(|C|) over cyclic subgroups C contained in S, divided by |G|; each element generates exactly one such group. Depth one must still be checked at B=1, not at the eventual class 1. If the source only permits n≤k, use the corresponding finite list rather than claiming all-depth source admissibility.

## Smallest modulus that actually has to be read

For any chosen finite family of outputs, let F:G→{0,1}^E be the depth report vector, or take F to be its single simultaneous-pass bit. Set H={h∈G: F(ah)=F(a) for every a∈G}. It is a subgroup, and G/H is the coarsest quotient *group* that carries F: a quotient works precisely when its kernel lies in H.

For an ordinary modulus d dividing M, the test is exactly
```
ker(G→(Z/d)^×) ⊆ H.
```
Reduction is surjective by CRT. Necessity says equal residues modulo d cannot have different reports; sufficiency is the same implication reversed. It is not only a formal residue observation: since every unit class contains infinitely many permitted primes, a failure of the criterion cannot be hidden by ignoring a finite initial window. There is a unique least divisor modulus: if d₁,d₂ work, the subgroups for their kernels generate the kernel for gcd(d₁,d₂). To see this split by the prime powers in M; in each local factor the two kernels are nested, so the larger corresponds to the smaller exponent. The gcd thus works. This prunes the Presburger period after restricting to actual prime inputs and their chosen depths. The accepting conjunction can have a smaller divisor modulus than the full vector of reports.

This is the [clock versus marked observation](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel) distinction: the full power clock may return long after the requested report stops changing. It separates a genuine simultaneous-prime obstruction from an artifact of a large raw period. A nonempty fixed table gives primes in every sufficiently large fixed-ratio window by the same fixed-modulus theorem, but says nothing quantitative when the period, threshold or exclusions depend on the height input. It also does not provide a common witness or control its coefficients.
