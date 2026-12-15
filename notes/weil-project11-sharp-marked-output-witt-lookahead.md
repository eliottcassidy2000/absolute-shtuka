# Sharp extra Witt precision for the fresh output, not its witnesses

This extends the [common kernel lift after fixing the factors](https://github.com/eliottcassidy2000/math/blob/023e390d27c9fcdcf0ac384ed78ae1420624ad30/research/project11-post-factor-short-common-kernel-lift.md) to a fixed presentation with bad primes. Keeping the factor-membership slots separate still matters. The new point is that a bad prime can need different extra precision for the fresh term than for its entire membership tuple.

## Exact formula

Fix an integer matrix A for all the equations and a linear marked output map π. Over Z_p choose Smith domain columns e_i so the nonzero Smith entries of A are units times p^v_i, for i=1,…,r. The remaining domain columns span L=ker A. In the output module let B=π(L). In a Smith basis f_j for B inside the output module, write B=Σ_j p^w_j Z_p f_j, allowing w_j=∞ for a missing direction. Write a_ji for the coefficient of π(e_i) along f_j and c_ji=ord_p(a_ji), with ord_p(0)=∞.

At target depth h≥1, compare:
1. the output residues modulo p^h of all true solutions;
2. the output residues modulo p^h of all solutions of A x≡0 mod p^(h+t).

The **least extra depth t** for these to agree is the maximum of 0 and the numbers

    v_i − h + min(h,w_j) − c_ji

over pairs (j,i) with c_ji < min(h,w_j). The least extra depth working at **all h** is the maximum of 0 and v_i−c_ji over pairs with c_ji<w_j. Empty lists contribute 0. For the whole witness tuple (π=identity) the answer is max_i v_i at every h. For a selected prime of good rank it is zero. For an output that absorbs all torsion columns into B it is zero even when every nonzero Smith entry is divisible by p.

**Proof.** The true output modulo p^h is B+p^h times the output module, read modulo p^h. The approximate domain is L plus the spans of p^max(0,h+t−v_i)e_i, so equality holds exactly when each of these extra generators lands in B+p^h times the output module. In coordinate j the latter has valuation floor min(h,w_j). If c_ji already meets it, there is no condition. Otherwise the floor gap is positive, so the required condition is h+t−v_i≥min(h,w_j)−c_ji, proving the first formula. For the uniform result the constraint is bounded above by v_i−c_ji, and this bound is attained for that pair at h=c_ji+1 whenever c_ji<w_j. A single failing generator gives a counterexample below the cutoff. The proof works over an unramified Witt ring with uniformizer p as well: units, powers, and the coordinate floor are all that was used. For integer inputs the result modulo finite p^h is unchanged by p-adic completion, since the integral kernel is a direct summand and all finite depth systems are congruences.

For example, take A=(p^7,0) and π(x,y)=p²x+p⁴y. A full tuple needs seven extra digits. The marked output needs none through depth two, five extra at depths three and four, then max(0,9−h) for h≥5. Replace p²x by p⁴x and the marked output needs zero at every depth although the full tuple still needs seven. We replayed the fixed-depth formula on 14,112 binary-lattice cases: two tested diagonal entries 2^s,2^q (s,q=0…3), one free slot, output coefficients a,b=−3…3 and c=0…5, target depths one through three, and candidate extra depths zero through three. For each t, enumerate tested coordinates modulo 2^(h+t), project to depth h, and check whether every output is divisible by gcd(c,2^h).

## Source cut and archive routes

* [Project 11 vanishing implementation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean) fixes the factor data before constructing null cuts. On the equalizer described in the common-kernel note, π retains the fresh polynomial, while the other columns carry the coefficients certifying each factor membership. The theorem applies once these two maps really have common marked integral presentations. It does not construct a common monomial menu across primes or prove that the source selects primes where the output cutoff vanishes.
* [Marked transport atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/marked-transport): read the marked output only after building the common witness equation. Forgetting slots at the input alters the equation, whereas taking their output quotient after solving is what allows the shorter bound.
* [Projected Frobenius packet](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md): a visible core and an actual lift are different tests. Here there is an additional third question: whether a spurious lift is visible in the selected output at this depth.
* [Lowered four-slot division](https://github.com/eliottcassidy2000/math/blob/b7d1c737d9565898d71d03aa3401d932b86aea3e/research/project11-lowered-four-slot-division-and-normalization.md): the slack and quotient are distinct labels and coprime normalization is a distinct operation. The bound above applies to a given π and cannot automatically be carried across a prime-dependent change of charts.
