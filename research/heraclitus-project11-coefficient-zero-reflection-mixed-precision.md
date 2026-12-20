# Project 11 coefficient zero-reflection with unequal probe precision

**Exact local extension, not the missing global definition.** Original archive [M93783.lean, lines 67–79](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L67-L79) extracts an injective algebra map `f`, rewrites the image of `T.coeff I` as an endomorphism, proves that endomorphism zero, and uses `hf` to reflect the vanishing. The immediate consumer at [lines 80–85](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L80-L85) spans the high-digit coefficients to conclude that `ν l i` vanishes. This is a different dependency from the [annihilator lookahead at lines 94–101](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6d189d66c0e734062c3eef12d287c61dfedb8ac2/research/heraclitus-project11-annihilator-inverse-free-smith-lookahead.md). The published field proof does not assert a DVR model. The [reading edition main](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/b94ced414a1893f51b2353db4d3609de3b637ff7) was unchanged on this pass; the interpretation here is grounded in the original declaration.

## Exact mixed precision criterion

Let O be a DVR with uniformizer π. Model a finite coefficient register by a free O-module W, and the finitely many coordinate probes of its injective field comparison by h_i ∈ W*. Let L be the saturation of their row span in W*, of rank r>0 (read conclusions in L if the field comparison has a kernel). Test h_i(w)=0 mod π^(k+t_i), with k≥1 and each t_i≥0. Build the **fractional** matrix D with rows π^(−t_i)h_i in any O-basis of L. Let δ_j be the minimum valuation of its j×j minors, δ_0=0. The observations imply all of L(w)=0 mod π^k for every w in W **iff**
```
δ_r − δ_(r−1) ≤ 0.
```
The left side is the actual last false-zero digit horizon. It can be computed without formal fractions by subtracting Σ t_i from the valuation of each minor using rows i. Different row choices can minimize the two determinantal divisors; no independent per-probe threshold is asserted.

To prove this, split off L inside W*. Over a DVR, simultaneous integral changes of column and probe bases put D in fractional Smith form with exponents s_j=δ_j−δ_(j−1) in increasing order (first clear all row denominators by one power). Testing the rows of D modulo π^k is unchanged under these invertible row changes. In the dual domain basis the j-th observed coordinate then satisfies v(w_j)≥max(0,k−s_j). In particular the full false-zero group in the visible rank-r quotient modulo π^k is the direct sum of O/π^min(k,max(0,s_j)). A positive s_j gives an explicit violating coordinate w_j=π^max(0,k−s_j), all others zero. Uniform t shifts all s_j by −t, recovering the old last-digit cutoff in the uniform case.

For rows (1,0), (1,π^a), (0,π^b), with 1≤a<b, the exact feasible precision region is
```
(t_1≥a and t_2≥a) or t_3≥b.
```
Sufficiency follows by subtraction or the third line; at least one of t_1,t_2 can be zero in the latter case because both first components are units. For necessity if t_3<b and t_2<a take w=(0,π^(k−1)); if t_3<b and t_1<a use (−π^(a+k−1),π^(k−1)). Both certify failure for every k≥1. Boosting either of the first two lines alone never replaces the third: the missing digit is a cancellation of named probes.

## Where it transfers

On a **finite** O-module of coefficients, recovering every forced-zero high digit modulo π^k also kills its span modulo π^k, just as in the next lines of the field proof. The criterion can be restricted to the subspace spanned by those coefficients before applying the test, if a saturated model for that subspace is given. It does not construct that model, transport it across primes, or bootstrap finite precision to the original theorem.

Replay: 208,656 cases matched. Enumerate 3×2 full-column-rank integer matrices with entries in {0,1,2,3}; for each t∈{0,1,2}³ and k∈{1,2}, compare the minor criterion at π=2 with direct enumeration of (x,y) mod 2^(k+max t). For the observed condition check (h_i·(x,y)) mod 2^(k+t_i)=0; the forbidden outcome is (x,y)≠(0,0) mod 2^k.
