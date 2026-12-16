# Smith profile and exact prime-power erasure budget for normalized clock reads

This combines the [complete-clock generalized weights](complete-clock-generalized-fault-weights-field-independent.md) with the [Witt mixed-rank Smith boundary](witt-reduction-mixed-rank-boundary-and-smith-invariants.md). The generalized weights alone discard which erased pattern becomes nearly invisible at a ramified prime. The integer comparison matrix recovers that information exactly.

## One surviving graph: one torsion direction

On a surviving graph let c be the number of connected components and g the nonnegative gcd of its integer cycle windings, with g=0 if every cycle winds zero. Use the normalized carry reports x_v−x_u+k_uv h, with root value zero. A spanning forest changes integer variables from rooted vertex potentials to forest reports plus c−1 free component constants and the single winding coordinate h. The change is unimodular: solve for vertex potentials along each tree, without any divisions. Eliminate the forest reports from the remaining rows. A nonforest row then reads its fundamental cycle winding times h. The gcd operation therefore leaves the following integer Smith factors:
```
N−c unit factors, followed by g if g>0; all other variable directions are free.
```
Consequently every nonempty fiber of surviving reports over Z/p^m has exact size
```
p^[ m(c−1) + min(m,v_p(g)) ],
```
where v_p(0)=infinity. In particular the extra torsion direction persists for exactly v_p(g) levels and then stops gaining a factor of p, whereas a disconnected component keeps contributing at every level. For arbitrary modulus D the fiber size is D^(c−1) gcd(D,g). Over characteristic zero and a field of prime characteristic this recovers the earlier nullity formulas. This statement also holds for sparse marked clocks; completeness is next used only for an optimum over all deletion banks.

For a literal fixture, keep in the complete three-clock with two vertices per label only the simple six-cycle visiting labels 0,1,2,0,1,2 in forward order. Then c=1 and g=2. Modulo 2^m it has exactly two hidden integral frames at every positive precision, whose winding difference is 2^(m−1); at odd primes the parameter is visible. Repeating this construction with p^j copies of each label yields g=p^j and hidden size p^min(m,j) at exact precision m. The columns are the normalized integral comparison columns; reducing the raw steps first would produce a different matrix.

## Optimizing erasures: partial precision does not make a cheaper intermediate threshold

Return to the complete clock. Use A_c for the deletion budget leaving at least c components and B_c for leaving at least c components with zero integer winding. Let d_k=min(A_(k+1),B_k) as before. For any p,m and 1≤t≤mN, the least number of erased edges that can leave at least p^t possible frames on a nonempty fiber is exactly
```
d_(ceil(t/m)).
```
Indeed put k=ceil(t/m). If c≥k+1 then the c−1 free constants alone can account for the requested ambiguity. Otherwise the Smith exponent is at most mc, so c must equal k and some positive torsion contribution is needed, requiring p|g. The complete-clock modular slit argument bounds the cost of that case below by B_k. Conversely an optimal A_(k+1) or B_k deletion leaves at least k entirely free directions at every modulus, attaining the desired ambiguity. Existing winding-free or disconnected optima are therefore simultaneous over every CRT factor: to require p_i^t_i ambiguity at each precision p_i^m_i in the same deletion bank, the exact answer is d_(max_i ceil(t_i/m_i)). A particular partial-information bank can still depend strongly on the prime as the six-cycle shows. Optimizing the count of deletions removes the difference; it does not identify the kernels or their primes.

This is a finite integral comparison model, not a construction of the global arithmetic comparison object.
