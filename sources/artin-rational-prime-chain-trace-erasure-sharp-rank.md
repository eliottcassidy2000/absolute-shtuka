# Erased Frobenius prime chains for rational representations

The [permutation prime-chain calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3e5c6bcb67789d3708feec3650568d5d477e288/sources/artin-dedekind-prime-chain-trace-erasure-sharp-rank.md) and [rational one-erasure calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47795063c976c53fce61e46df5ab733ea1b75fc6/sources/artin-one-missing-trace-rational-and-exact-order-thresholds.md) fit together, but the proof needs a different norm: cyclotomic blocks can cancel between distinct erased runs.

Let m=p^J M with p∤M, d|M, R=rad(M/d), and k=ω(M/d). Keep the rank T(m), and erase only T(d p^j) for j in E. For rational representations of the cyclic group of order m, the first common rank at which the remaining reads can collide is again the minimum over maximal erased intervals [a,b] in E, now with these costs:
- **Closed** b<J: d φ(R) p^a (p−1) 2^k.
- **Terminal** b=J: d φ(R) p^a 2^(k−1). This case requires d<M since the rank is retained.

Thus at m=12, erasing T(2) and T(4) reduces the rational threshold to **4**, compared with 6 for permutations. One pair is 2V₁+2V₂ versus V₃+V₆, with V_j the rational irreducible Q(ζ_j). Their traces on the retained divisors 1,3,6,12 agree.

## The norm and its lower bound

As in the permutation proof, represent the virtual difference using integral signed cycle counts (the basis change into rational cyclotomic representations is unimodular). Let A_j be the trace difference at dp^j, zero outside the erasures, and A_{−1}=0. Write the increment as A_j−A_{j−1}=dR p^j z_j, where z_j is an integer by the same squarefree-multiple divisibility test as in the permutation sector. For squarefree s|M/d the signed cycle count at dp^j s is (R/s) μ(s) z_j; all other signed cycle counts vanish.

On passage to irreducibles the cyclic p-part becomes a tail sum U_i=Σ_(j≥i) z_j. The prime-to-p part has the same alternating subsets as the one-erasure calculation: their total weighted absolute dimension is 2^k d φ(R). Consequently the minimum common rank realizing this particular virtual difference is
```
    d φ(R) 2^(k−1) * Σ_(i=0)^J φ(p^i) |U_i|.
```
Here φ(1)=1. This follows also directly from the description of a cycle as the sum of the cyclotomic blocks at its divisors. The positive and negative parts have equal dimensions since the rank is retained.

Let j be the highest index with z_j≠0. If its erased run is closed (including its return coordinate b+1), this means the trace difference has returned to zero and there are no later increments. Then Σ_i φ(p^i) U_i=Σ_j p^j z_j=0. The term at j has absolute size at least φ(p^j), so the sum of weighted absolute sizes is at least 2φ(p^j), and j≥a+1. It follows that this run costs at least the claimed closed amount, regardless of cancellation among earlier runs. Equality is obtained with z_a=p and z_(a+1)=−1, all other z zero. Its two opposite weighted budgets are both p^a(p−1).

If the highest jump belongs to the terminal run starting at a, then for j≥a+1 the term at j itself costs at least φ(p^j)≥p^a. If j=a>0, the preceding trace is retained, so
```
  0 = A_(a−1)/(dR) = Σ_(i=0)^(a−1) φ(p^i) U_i − p^(a−1)U_a.
```
The prefix therefore costs at least p^(a−1)|U_a|, and the last layer costs φ(p^a)|U_a|, totaling at least p^a. For a=0 the last layer alone gives 1. Taking z_a=1 and all other z zero attains p^a. These arguments prove the minimum over all possible runs without treating their cyclotomic tails as independent.

For m=12 and E={1,2} on the d=1, p=2 chain, the terminal construction has signed cycle coordinates 3C₂−C₆ and hence 2V₁+2V₂−V₃−V₆. No exact-order requirement is imposed in this calculation. It is a reconstruction bound in the rational finite-order sector of the trace interface, not a claim of global Artin holomorphy or absolute descent.
