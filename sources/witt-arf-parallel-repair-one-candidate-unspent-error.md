# Parallel Arf repair with one candidate that still has the lie

The [spent-lie branch](https://github.com/eliottcassidy2000/math/blob/e299a56e264262a00a7da8cdbb7e7858b437ce60/research/ramanujan_arf_spent_lie_checksum_parallel_adaptive_exact.md) needs M+ceil(log_q M) parallel reads for M affinely independent left-side candidates. A zero opening syndrome can be more subtle if some queries were unchecked: its baseline candidate may still spend the lie while the corrected alternatives have already spent it. Thus forcing the opening to detect every lie, as in the [protected opening model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/918d844c9ab3dd9169ce530db34eb61c18ce55b1/sources/witt-arf-one-lie-balanced-syndrome-opening-exact-budget.md), is a substantive choice.

Let x_0,...,x_(M−1) be affinely independent over the even read field F_q, with target the absolute trace of L_x(w)=x·y+z up to a known x-dependent constant, where w=(y,z) is free and z is an active radical. Only the baseline x_0 can have one wrong reply in the final batch; the others must answer honestly.

**The exact size of one parallel linear batch is M+s**, where s is the smallest integer at least two such that
```
q^s − (q−1)(s+1) ≥ M.
```
For binary reads M=1,2,3,4,5 give costs 3,5,6,7,9. In particular three binary candidates cost six with one unspent lie, versus five when all lies are spent. At M=9 the extra risk is free relative to the spent-lie parallel optimum: both cost thirteen.

## What the mixed branch requires

An arbitrary linear bank with N replies has honest vectors A x+B w. Put C=im B and let H be a parity-check matrix for C of rank s=N−dim C. Row space of B contains every L_x (otherwise the trace is nonconstant on an honest fiber). By the active radical and affine independence, dim C≥M. Shift the baseline address H A x_0 to zero. All honest addresses must be distinct. Also, the address of no other candidate may lie on a nonzero syndrome line (a 1-dimensional subspace spanned by a nonzero column of H). Otherwise a single fixed wrong reply at the baseline translates its entire coset onto that other candidate's honest coset. At any such identification the sign functions on C have different linear parts because L_x and L_(x_0) differ. Their trace signs therefore disagree somewhere, regardless of offsets. Exactly the same argument excludes overlapping honest cosets without errors.

It remains to protect the baseline against two contradictory lies: a baseline functional on C must vanish on every codeword of Hamming weight at most two; otherwise some field multiple changes the trace sign and can be split into two one-error transcripts. Represent that functional as dot product against a vector λ of reply coefficients. The vanishing condition says:
* λ_j=0 when H's j-th column is zero;
* if the j-th column is t times the i-th for nonzero t, then λ_j=t λ_i.

Thus λ is specified by scalar values on the projective syndrome directions, scaled with the columns. If there are only s directions, they are independent since H has rank s. Any such assignment is then a row of H, giving the zero functional on C. The baseline target is nonzero, so **at least s+1 different projective directions are necessary**. They exclude at least (q−1)(s+1) nonzero addresses. This proves s≥2 and the bound, since the quotient must accommodate all M addresses. It is a lower bound for fully mixed linear queries, not just for address-first schemes.

## A parity check that spends exactly that many addresses

Choose a rank-s H whose columns use the s coordinate directions and the direction of e₁+e₂ (one of each). Pad the remaining M−1 columns with zero; then N=M+s and dim C=M. Let λ read the coordinate corresponding to e₁+e₂. Its restriction to C is nonzero, since the three columns e₁,e₂,e₁+e₂ have a relation using that position. It vanishes on weight-one and weight-two words by the two column rules. Pick an isomorphism F_q^M→C under which λ is the first coordinate, and measure B w by encoding the independent M values L_x(w), beginning with the baseline. This realizes the required baseline protection without asking the other candidates to correct any errors.

Choose the baseline and the M−1 honest addresses outside the forbidden nonzero lines (baseline at zero). Pick an arbitrary representative per address. Affine independence of the x_i means a vector of affine query offsets A x plus known constants can take these prescribed representatives. Honest vectors at a nonbaseline address decode directly; any ambiguous baseline vectors differ within a radius-one ball only through codewords of weight at most two and hence have the same sign. This constructs a matching bank at every q and M.

The motivating unchecked opening has a linear left-side code: its zero syndrome can come from no error or from an error at a zero parity-check column. The theorem applies directly if the surviving left-side vectors are affinely independent (in particular to binary one-coordinate corrections, where the nonzero error magnitude is fixed). Over larger fields, zero syndrome at an unchecked location generally leaves several magnitudes on one affine line, so that case requires a separate, dependent-list analysis. The theorem concerns a marked local sign, not arithmetic descent.
