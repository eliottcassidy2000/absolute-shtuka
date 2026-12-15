# Fixed class factors have a sharp Helly obstruction for one shared extra factor

This answers the reuse question from the [fixed Hesse chart comparison](https://github.com/eliottcassidy2000/math/blob/4bdc837b2e82024f492a68daf81abeab9b3c1ff1/research/project11_q4_unital_exterior_compatibility_four_triangles.md), in the [signed ideal-class model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6eed693885f7077380eac90dfed0e871153298b4/sources/project11-synchronized-indices-ideal-class-sign-budget.md). If *all* factors are fixed, membership is decided one target at a time, so pairwise containment implies joint containment. The obstruction arises when the marked core is fixed and the final factor must be chosen **once for the whole bank**.

## Concrete pairwise failure in the class group of discriminant −199

Identify the class group C9 as in the [four-class calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a908908fcf10c2402d52394cc7389e099f9044b/sources/project11-synchronized-indices-four-class-parallelogram-and-unbounded-exponents.md), identifying inverse orbits by representatives 0 through 4. Fix core factors 1 and 3 and require the base target 1. The three extras are 2,3,4. Appending 1 covers targets {1,3,4}; appending 3 covers {1,2,4}; appending 4 covers {0,1,2,3}. Appending 0 or 2 misses the base target. Every pair of extra orbits is therefore jointly reusable with the base target, with a different uniquely specified final factor, but the triple is not. This is not a three-factor obstruction without fixed marks: the free bank (1,2,4) covers all four desired orbits.

## Exact general Helly number

With k core factors let C be their centrally symmetric set of signed sums, |C|≤2^k. For target inverse orbit [c], its list of admissible final-factor inverse orbits is
```
X_c = { [c−u] : u in C }.
```
If the intersection of target lists is empty, fix one list and choose a target that excludes each entry. At most |C|+1≤2^k+1 targets suffice to detect failure.

The bound is sharp in finite class-group models for every k≥1. Set m=2^k+1 and A=C_(3m); let H=3A of order m. Use k core factors 3,6,…,3·2^(k−1). Their signed sums are the distinct nonzero elements of H: the integers with steps of two between −(2^k−1) and +(2^k−1) are distinct modulo the odd m and none is zero. Demand all m inverse orbits represented in 1+H. This coset is disjoint from its negative. To hit any target the appended factor, up to sign, must belong to 1+H; a factor g there hits precisely the coset with g missing. Any proper subfamily can be covered by choosing an omitted orbit as the final factor; the whole family cannot.

For k=2 this sharp example occurs in the actual C15 class group of Q(sqrt(−239)): the prime ideal P=(2,w) for w=(1+sqrt(−239))/2 has order 15. Indeed 116+17w has norm 2^15 and vanishes at w=0 but not w=1 modulo 2. The proper positive divisors 1,3,5 of 15 would require norms 2,8,32, all smaller than 239/4 for a nonrational integer and none integral squares. There are 15 reduced forms, giving the entire class group. Core factors 3 and 6 then hit every four of the five inverse orbits represented by 1,4,7,10,13 after an appropriate last choice, but no last choice hits all five. The asserted sharpness for arbitrary k is abstract; no general arithmetic realization of C_(3m) by quadratic class groups is assumed.

For actual class groups the chosen classes can be represented by distinct split-prime ideals above any fixed cutoff, as in the signed-bank construction. This does not assert that predetermined prime ideals or comparison maps can be changed, or that these toy configurations occur in the released Lean proof.
