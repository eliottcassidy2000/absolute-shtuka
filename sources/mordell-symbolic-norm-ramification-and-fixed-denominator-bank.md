# Project 11: the symbolic norm recovers ramification and removes the global shift search for the joint denominator

This supplements [the exact scalar cancellation count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9a925972a93f646447ca820f0b1b550252ce9d3/sources/heraclitus_mordell_norm_exact_ramification_shift_tariff_20261216.md). In the [original Lean](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M62953.lean#L88-L201), the proof first builds a finite forbidden set and then works with one fixed shift. The construction here keeps the shift indeterminate. It is an alternative certificate for the local ramification and the **joint** denominator, not a replacement for the later single-function arithmetic comparison.

Use the same characteristic-zero assumptions: an algebraically closed constant field k, degree N map t, unramified at infinity, and an adapted integral generator s for which h=ds/dt has exact order 1−e_Q at a point Q of ramification index e_Q>1, and is regular at the other finite points. Form the monic shift polynomial
```
F(T) = Norm_{k(X)/k(t)}(T+h).
```
At a finite branch value b use v_b(t−b)=1. Each of the e_Q embeddings from a completed local sheet Q contributes a root of F with v_b equal to −(e_Q−1)/e_Q. This follows by extending the normalized valuation: the Q-adic valuation restricts to e_Q v_b. The complete residue field is k, so the degree of the local factor is e_Q. Unramified roots have nonnegative valuation. Consequently the **positive slopes** of the lower Newton polygon of F, using ascending coefficient exponents, recover the complete ramification partition: slope 1−1/e occurs with horizontal length e times the number of index-e points. Add the remaining degree as the number of unramified points. Unlike total pole degree alone, this distinguishes, for example, 3+1 from 2+2.

## One branch, one polynomial of bad shifts

Set R_b=Σ_Q(e_Q−1) and u_b equal to the number of unramified points over b. Multiplying F by (t−b)^R_b makes its coefficients regular at b, with reduction
```
(t−b)^R_b F(T) mod (t−b)
   = c_b ∏_{Q unramified over b} (T + h(Q)),   c_b in k^×.
```
To see it, factor over a common complete extension carrying all the local embeddings. For each ramified factor the negative-valuation root dominates T; after scaling out all their valuations, their product contributes a nonzero constant, not a T-dependent term. Each unramified factor reduces ordinarily. Since their combined negative valuation is the integer −R_b and F is defined over k(t), this reduction belongs to k[T]. It records the unramified residues with multiplicity, even if several sheets share a forbidden scalar. Its zeros are precisely the scalar shifts which lose some denominator at b. It records the *possible loss*, not the exact zero order there; that needs the next local jets, as in the scalar cancellation count.

It follows that the monic common denominator of the coefficients of F is exactly
```
D(t) = ∏_b (t−b)^R_b,   deg D=2g−2+2N.
```
Indeed every coefficient has pole order at most R_b and the displayed nonzero reduction attains it for some coefficient. No other finite point contributes.

## A fixed bank of scalar norms

Take any u_max+1 distinct scalar shifts, where u_max=max_b u_b. Their reduced denominators have that same least common multiple D, because at each b the nonzero residue polynomial of degree u_b cannot vanish at all the chosen shifts. The bank can be fixed before looking for branch values: N−1 shifts suffice since a nontrivial branch has at least two ramified geometric sheets. In degree three specifically, just the unshifted norm and shift 1 recover D jointly, even when neither is guaranteed to retain all its factors. In degree two the bank has one norm. Distinct finite-place retainers in this proof need not be the same shift. Thus the bank-size bound is independent of genus, but its arithmetic cost has not been compared to the original one-shift proof.

The difference is concrete over the local field: at a 2+1 cubic branch use ramified derivative conjugates ±1/(2√t) and shifted regular derivative a+t. Then F(T)=(T²−1/(4t))(T+a+t); its common denominator has one simple pole, but the scalar T=−a has none. This local model is realized at a reducible completed fiber by t=z², s=z on the ramified factor and s=a t+t²/2 on the regular factor. It illustrates why taking a maximum locally is not a global single-shift claim.

Concept links: [ramified Frobenius](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/ramified-frobenius) keeps branch precision explicit; [one height](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/shared-height) distinguishes independent local choices from a single arithmetic witness. The symbolic norm is the characteristic polynomial of multiplication by −h, not the absolute shtuka, and the argument does not verify a Lean replacement or alter the final height bound.
