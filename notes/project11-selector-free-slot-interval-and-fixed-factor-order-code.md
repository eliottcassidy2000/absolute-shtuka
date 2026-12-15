# Two exact address slices of the Project 11 preliminary selector

The actual quantifiers are in [P.M44363:22–36](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M44363.lean#L22-L36) and [the independent reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/UniformTransfer.lean#L23-L52). One first chooses q. Then the integer numerators y and exponents e are supplied subject to a height bound, the named factor constraints, and the relations. Only after this does the theorem return p. The prime banks below are external probes, not a supply of multiple simultaneous p's from that result.

## A genuinely free marked slot has consecutive contrasts

Fix an admissible choice of all other data and a slot not used as a named factor position or by any chosen relation; require J≥0, Q>0. Put R=exp(J/Q), E=floor(τJ/log q), and B=floor(R q^E). The exact set of allowed rational addresses in that slot is
```
    { k/q^E : k an integer, |k|≤B }.
```
The source inequalities on this slot say 0≤e≤E and |y|≤R q^e. Any such address has k=q^(E-e)y in range. Conversely every k is realized with e=E. Nothing requires y to be a unit. Even if one asks for reduced q-power presentations, cancel the largest common q-power up to E and leave the bound on the address unchanged. This answers the interval question for this literal slice of the predicate, not for a given application whose relations use every slot or for its selected layout.

For a bank of pairwise coprime prime powers m_i prime to q, agreement on a subset S is equivalent to q^E-scaled integer contrast divisible by P_S=∏_(i∈S)m_i. The contrast set is precisely [−2B,2B]∩Z. Thus S can collide iff P_S≤2B (when the interval contains two addresses). The minimum Hamming distance equals bank size minus the largest k for which the product of the k *smallest* moduli is at most 2B, and is zero if the whole bank can collide. The standard sharp worst-case guarantee for e_bad wrong returned symbols and s known erasures is 2e_bad+s<distance. This is an exact control contrasting with the [two-coprime-denominator bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d8a3a7750cdf3e6d52f664b086d75a4a219396e4/notes/rational-address-prime-bank-error-erasure-distance-20261215.md), where feasible contrasts may have holes. A replay checked 480 small box/modulus instances; the interval proof is general.

For a dependent but linear slice of two free slots with equal E, impose the one homogeneous relation a z_1+b z_2=0, gcd(a,b)=1, a,b nonzero. The two-coordinate integer vectors in the slice are t(b,−a) for |t|≤min(floor(B_1/|b|),floor(B_2/|a|)). The same product criterion applies if each prime read includes both coordinates: being primitive means the two scaled coordinates agree modulo P exactly when t agrees modulo P. The relation must itself meet the source's coefficient and degree bounds. This gives a concrete dependent slice, not an assertion that arbitrary relation ideals admit an interval of contrasts.

## A fixed factor numerator has an order code instead

If the slot has prescribed numerator w>0 dividing M, and no relation restricting its denominator exponent, the allowed e are consecutive, say L≤e≤E with L=max(0,ceil((log w−J/Q)/log q)). If the interval is empty there is no slice. Here a read at m_i prime to qM identifies exponents e,e' exactly when ord_(m_i)(q) divides e−e'. Agreement on a subset S can therefore occur between distinct exponents iff lcm_(i∈S) ord_(m_i)(q)≤E−L. This marked prime bank is governed by an order lcm, not the product of moduli. Factor marks genuinely change the observer, even though both inputs use the same source height bound.

The next original-source test is whether a free slot or primitive-line contrast family survives the later selected layout and whether independently chosen terminal read primes can be obtained for the same instance. Neither conclusion follows from the local existential quantifier.
