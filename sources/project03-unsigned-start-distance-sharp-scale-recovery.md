# Unsigned start distances recover the affine unit scale

The [exact start formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ffe35efa1f95901cca2d287728665d5c7601d5f6/sources/weil-project03-affine-mark-start-alignment-scale.md) says that on a reduced ray P/Q a passing primitive mark β=(uα+v)/B has start n=(u+tQ)/B mod Q, with (tP,tQ)=(v,−u) mod B and t a unit. Its unsigned circular distance D to the zero mark is \(B^{-1}\min_{j\in\mathbf Z}|u+(t+jB)Q|\).

**Exact read.** Given Q, if Q does not divide 2u then D already determines t, with no oriented read. Indeed equality of unsigned distances gives either t=t' or 2u+(t+t'+jB)Q=0, which requires Q|2u. Equivalently, of the two signed candidates ±BD, at most one reduces to u modulo Q. For any fixed nonzero u this eventually recovers (P,Q) mod B. By contrast u=0 genuinely allows a sign ambiguity, for example at B=5, Q=5N and v=1, with t=±1.

## Optimal robust mark using a translated start

Let B=p≥5 be prime and Q=pN. The passing mark β=kα+1/p, k integral, has n=k+tN mod Q. Since tP≡1 mod p, all p−1 units t are possible for known Q (choose an actual P coprime to Q by CRT). We observe only the unsigned distance to zero, with bounded additive error in start-time units.

Let s be the distance from k to the nearest multiple of N, so 0≤s≤N/2. The **minimum spacing across all unit scales** is exactly
`min(2s, N−2s)`.
Consequently there is a unique decoder for any absolute error strictly below half this spacing. At half the spacing some midpoint is ambiguous. A mark translated by an integer nearest to N/4 is optimal, giving spacing N/2−2·dist(N/4,Z), approximately Q/(2p). Fixed translates k cannot have error tolerance growing with Q. The adaptively chosen k uses the already-known Q and is not a fixed irrational offset for a sequence of varying rays.

**Proof.** Reflecting the distance if needed, the starts form a translated lattice jN+s on the circle with exactly one residue index omitted. Write p=2m+1 with m≥2. With no index omitted, the folded distances are rN+s for 0≤r≤m and rN−s for 1≤r≤m, including multiplicities. Every pair of distinct indices is separated by at least min(2s,N−2s). There are m disjoint index pairs at spacing 2s (the pairs indexed by r=1,…,m) and m disjoint pairs at spacing N−2s (pair rN+s with (r+1)N−s for r=0,…,m−1). Removing one index leaves at least one witness for each spacing, even when the spacing is zero. Maximizing the smaller gap gives the stated nearest-quarter rule. Direct exact enumeration checked every translate for N≤30 at p=5,7,11,13,17,19.

This is an observation result about one known reduced ray, extending the [marked unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md) in a different model. It does not recover the unknown Lean angle or establish shtuka descent.
