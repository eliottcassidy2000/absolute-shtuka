# Checking a supplied integral support: fixed-rank polynomial, variable-rank coNP-complete

The [named-selection reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/f955bfa205f6c79fd9d345ce92500a6c29fd294f/abstract-concepts/witt-named-support-set-cover-np-complete.md) shows that *finding* a small bank is NP-complete at fixed rank and fault allowance. Here the bank is supplied; combinations can be remade after seeing the erased names. The decision is whether **every** deletion of at most f columns leaves unit r-th determinantal divisor. The exact verification distinction is:

- For each fixed target rank r, the largest safe f is computable in polynomial time, even with f variable, without prime factorization.
- With r and f variable, checking a supplied bank is **coNP-complete**, even for a dual-number top operator whose whole bank is primitive and for which only the prime 2 can make any allowed deletion fail.

This is a statement about a proposed integral comparison matrix, not the cost of the original Lean certificates or a noncollapse statement for the polynomial hierarchy.

## Factorization-free test at fixed rank

The same fixed-rank bound was obtained independently in the [variable-erasure verification note](https://github.com/eliottcassidy2000/abstract-structures/blob/bedf96245217eaa6a218d8543d413752e14f3742/abstract-concepts/witt-named-support-variable-erasure-verification.md). The complementary variable-rank lower bound below isolates the change in verification complexity.

At each prime keep the subsets of r columns having at least one nonzero r-row minor modulo that prime. These are the bases of the truncated column matroid of rank r, provided any exist. If the full bank has rank below r anywhere it already fails. Otherwise the fewest columns whose deletion reduces the target rank is, locally,
```
n − max_(S independent, |S|=r−1) |S ∪ { j outside S : S∪{j} is not a basis }|.
```
Indeed any nonspanning set extends to the closure of some rank-(r−1) independent set; the displayed closure is nonspanning itself. Independence of S is checked by extending it to some known basis. This includes r=1, where the empty set's closure consists of the zero columns. Take the minimum deletion number over primes and subtract one to get the safe fault budget.

There are polynomially many r-minors when r is fixed. Make a gcd-free basis of their nonzero absolute values: represent each input as a product of current bases with integer exponents. If two distinct bases x,y share g=gcd(x,y)>1, replace them by g,x/g,y/g, dropping 1 and merging duplicates, and update the exponent vectors. The product of distinct bases drops by at least a factor of two in each split (the unmerged three-factor product is xy/g). Its logarithm initially is at most the total input bit length of the minors. All bases and exponent vectors therefore have polynomial size and the process terminates in polynomial time. Every prime dividing a final basis element has exactly the same incidence pattern among the input minors: those whose representations use that basis. Minors equal to zero are nonbases at every prime in the usual way. All primes outside the basis elements have the rational nonzero-minor pattern. Thus the closure calculation runs on a polynomial list of patterns rather than on actual prime factorizations. The test enumerates no f-subsets.

## Why variable-rank verification can already be hard at 2

Nonrobustness has a polynomial certificate: give the deleted names, then verify the resulting r-th determinantal divisor is not 1 by [polynomial-time integer Smith form](https://epubs.siam.org/doi/10.1137/0208040), including the rank-deficient case.

For hardness start with a full-row-rank binary generator matrix G of an r-dimensional linear code, and a minimum-distance decision threshold f. One may restrict to f≤the length of G, since larger thresholds are trivial. Lift the entries of G to 0 and 1 in Z. Append f+1 separately named copies of each column 2e_i. At every odd prime, each direction still has a unit column after any f deletions. At 2 all the appended columns vanish. The remaining original columns lose rank at 2 exactly when some nonzero row-combination of G has all its nonzero entries among the deleted names. Thus the bank is nonrobust iff the binary code has a nonzero word of weight at most f, the NP-complete [minimum-distance decision problem of Vardy](https://doi.org/10.1109/18.641542). Before deletion the rank is full at every prime, as promised. Finally realize the integer matrix as t on the named input summand of Z^r⊕Z^N with t zero on the output summand, so t²=0 and this is genuinely a top operator for the dual-number algebra.

This complements the [Fano local deletion budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5201b21c4b576673f606f7adb2323447f56ec4ed/sources/riemann-witt-named-rank-three-deletions-fano-complements.md). It also separates verification with fresh coefficients from the [precommitted parity obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md): a polynomial fixed-rank verifier here does not certify a single fixed decomposition.
