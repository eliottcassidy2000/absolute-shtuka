# All fixed fault budgets for the binary three-root cluster

Extend [the one-wrong-sample binary exception](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md). Let three distinct roots lie in 1+2 Z_2. At the clean precision t+D for reconstructing coefficients mod 2^t, the exact universal fixed time budget under e wrong reports and h flagged erasures is
```
d = 2e+h+1.
if d=2u,     N_min=4u;
if d=2u+1,   N_min=4u+3.
```
Every smallest universal bank has every residue class mod 4 exactly u times in the even case, and class counts u+1,u+1,u+1,u in the odd case. Conversely **any** time bank with those counts works. No restriction says the times must be consecutive, and the theorem uses distinct nonnegative integer times.

## Exact condition

For a bank with residue counts c_j mod 4 sorted in decreasing order, the universal minimum effective distance (between inequivalent coefficient residue classes) is
```
N−c_1−c_2.
```
In this distance take the minimum over valid lifts and over root triples at their respective clean precisions. A distance of d is the condition for e substitutions and h erasures: if two encodings disagree on at most 2e+h samples, erasing up to h and dividing the remaining discrepancies between the two possible errors makes the target ambiguous. If they differ at more than 2e+h, no ambiguity is possible.

For sufficiency, if one discards any fewer than N−c_1−c_2 samples, there are still samples on three residue classes. Their recurrence-chart row reductions mod 2 form a basis, since the four time residues give the vectors with the single relation that their sum is zero in F_2[X]/((X−1)^3). Thus this three-time bank has an integral inverse in recurrence coordinates. Passing back through the initial inverse costs only D digits. Applying this to all coincident samples between two sequences proves the distance lower bound.

For necessity fix the single root triple (1,3,5), with D=3. The cited binary argument supplies, for any two time classes, a coefficient vector with a unit coordinate annihilating both classes mod 16. Scale by 2^(t−1); that vector is still nonzero mod 2^t and is invisible mod 2^(t+3) on both classes. Choose the two most populated classes. It follows that no further arrangement of nonconsecutive times can improve the budget.

## Optimal counts and adaptive erasures

For N=4u+r, r=0,1,2,3, the minimum possible c_1+c_2 is 2u+min(r,2); balanced counts achieve it. To see the bound, if the largest count is at most u all counts are at most u; otherwise, unless the top two already meet the bound, the second and all later counts must be small enough that their sum with the first falls below N. Equivalently, for top-two sum S the total is at most S+2 floor(S/2), which gives the stated minimum. Thus the best distance is 2u+max(r−2,0), and inversion gives the formula. At either minimal total N, the restriction on the top two forces the stated balanced count pattern.

If only erasures are allowed, **adaptive** needs exactly h+3 reads instead: keep sampling fresh times in a residue class until a value is returned, then move to the next of three distinct classes. Any first h erased replies leave a three-read clean problem, and three nonerased reads are necessary by an integral kernel argument. This comparison is for the exponential sample model, not projective gate masks or the exact Lean proof.
