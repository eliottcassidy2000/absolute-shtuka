# Exact binary clean-precision budget for any mix of wrong and erased samples

Extend the [one-wrong-sample theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md). There are three distinct odd 2-adic roots, known to the decoder, and each time is read at the clean precision t+D of the initial three rows. Allow e arbitrary wrong values and u flagged erasures. Write r=2e+u. Then the universal minimum number of distinct reads is
```
2r+3, if r is even;
2r+2, if r is odd.
```
In particular two wrong values need eleven samples, and one wrong value plus one flagged erasure needs eight. Consecutive times starting at zero attain all budgets.

More precisely, if the multiplicities of the four time residues mod 4 are a≤b≤c≤d, the exact universal criterion is a+b≥r+1. It is sufficient for all triples and necessary already for (1,3,5). At *minimum length*, even r=2k forces counts (k,k+1,k+1,k+1); odd r=2k+1 forces (k+1,k+1,k+1,k+1), up to order.

## Proof

For any triple of distinct odd nodes, in the initial-value recurrence chart the four rows mod 2 are the powers of X in F2[X]/((X−1)^3). They repeat with period four and any three distinct rows give a basis. Thus if a+b≥r+1, deleting any r readings leaves three time classes, and an invertible integral recurrence subbank recovers the initial values at unchanged precision. The original clean inverse then gives the coefficients modulo 2^t.

Conversely at (1,3,5) the source exhibits, for any two time classes, an integral coefficient difference with a unit coordinate annihilating both classes modulo 16; here D=3. Multiplying by 2^(t−1) gives a difference nonzero mod 2^t vanishing in those two classes at the required precision t+3. Take the two classes of multiplicities c and d. The remaining distance is at most a+b. This proves exactness of the class test as a universal constraint. In the mixed noise model distance r+1 is sufficient. For distance at most r, erase up to u differing positions, then split the remaining at most 2e disagreements between the two codewords. This constructs two ambiguous reports with the allowed number of wrong replies.

To minimize the size, b≥ceil((r+1)/2) and a+b+c+d≥r+1+2b. Equality gives exactly the displayed counts. Consecutive nonnegative times realize them. This only concerns the simple-root sampling model, not a new hypothesis or conclusion in the source Lean proof.
