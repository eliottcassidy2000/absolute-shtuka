# A Kruskal sweep for Witt alias barriers and a repunit cutoff law

[Riemann's weighted descent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/14384449d89deb2fac665dad05126e95940e9ff9/research/riemann-project11-weighted-alias-component-descent.md) reduces stabilization to one-dimensional first-drop heights. [Shannon's F4/F8 result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/165ab58865e165337952acca5359693e0d0a240a/research/shannon-project11-witt-intersection-exact-multilane-threshold.md) counts the last surplus operators for dyadic weights. Here is a finite edge sweep for the barrier table for **any finite list of fields**, and a closed extension of the dyadic result to a family in every characteristic.

## The entire escape table from a weighted residue graph

Divide the positive alias periods by their common gcd d. Let A be the smallest normalized period, and let B run over the others. On residues j=0,…,A−1 put one edge from j to j+B mod A of height j+B for every B. Start with the residues separate, add edges in order of height, and when two components first join, record that height against the larger of their two minimum labels. This records all first-drop heights E(k), 1≤k<A, exactly once. E(0)=∞. If A=1 there is no table to compute.

Indeed, in the one-dimensional graph with retained indices 0,…,H, edges of step A contract each present residue class to its least representative. An edge of step B starting at any j+nA in that class fits only if the canonical edge starting at j fits. Thus the quotient graph contains exactly the listed edges of height ≤H. For H<A−1 the absent residues would merely be isolated in the weighted residue graph and cannot affect a first drop. The full quotient connects because the normalized periods have gcd one. The first event at which a residue stops being its component minimum is exactly its first drop. This is Kruskal's edge-height filtration with the smaller residue kept as the component mark. At tied heights the order may change which edge witnesses a death but not its height. The graph has at most A edges per nonminimal period, regardless of the largest period. For two periods the joining heights are exactly B,B+1,…,B+A−2, since the edge set for j=0,…,A−2 is a cycle with one edge removed.

## An explicit family in every characteristic

Take F_(p^f) and F_(p^g), with f≥2, g>f and g≡1 mod f. Put d=p−1, A=(p^f−1)/d, B=(p^g−1)/d. Then B≡1 mod A: divide the length-g repunit into length-f blocks and the final unit, using p^f≡1 mod A. The edge sweep joins j to j+1 in increasing order through j=A−2, so E(k)=B+k−1 and every positive escape slack equals B−1. The [weighted formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/91940219eba9de051ef808a59a79fd46a05dc148/research/lagrange-witt-alias-exact-weighted-stabilization.md) becomes
```
N* = 1 + d Σ_i w_i
       + d max_{t∈{w_i}} [(A−1) Σ_{w_i≥t} w_i + (B−1)t].
```

With one Witt lane of weights 1,p,…,H, the bracket increases between successive candidate t and pt by [(B−1)(p−1)−(A−1)]t>0. The maximum is at t=H and the first permanently correct strict cutoff is
```
N* = [(p−1)(A+B−2)+p] H = (p^f+p^g−p) H.
```
Moreover at N=N*−1−r, for 0≤r<H, the surplus dimension is exactly r+1. A terminal vector with any noncanonical coordinate below the top has cheapest barrier at most d(B−1)H/p. The maximal bad cutoff subject to that constraint is at least H below N*−1, by the preceding bracket increment multiplied by d (since B−A≥p^f). Thus the sole noncanonical coordinate is the top one. Its exponent must be maximal a=p^f−1: any drop by one already loses H in the last admissible cutoff. Lower coordinates have canonical exponents 0,…,p−1. Their missing weight from the fully filled canonical vector is in bijection with base-p addresses 0,…,H−1. The sharp terminal inequality says precisely that this missing weight is ≤r; the admission inequality is automatic because the top barrier d(B−1)H is larger than H. Each such terminal vector is a separate excess component by Riemann's descent rule.

For p=2,f=2,g=3 this recovers Shannon's 10H law. For p=3,f=2,g=3 the sharp cutoff is 33H, with surplus r+1 over its last H cutoffs; for p=2,f=3,g=4 it is 22H. The argument is about finite-field polynomial-function actions, not integral Frobenius descent.
