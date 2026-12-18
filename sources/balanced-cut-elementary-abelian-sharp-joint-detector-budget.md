# Exact slot budget for a parity obstruction visible only to the full elementary abelian group

The [whole-group balanced-cut comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c2bf57495d69061047fa050a1cdf3440cee4285/sources/balanced-cut-group-fixed-lift-obstruction.md) and the [free-action Sylow test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1946bfed2fdaf5a9ddd06cc375ef94e54c93e7ae/sources/balanced-cut-free-actions-sylow-detection.md) ask when a fixed binary class has no fixed integral lift. The stronger requirement that **every proper subgroup** admit a lift has a sharp budget, including in nonfree actions. The optimizing object is a cover of the dual vector space by subspaces, with one extra orbit forced by parity.

## Statement

Let G=(F_2)^d act on N slots, with gcd of the orbit sizes exactly 2^v, where 1≤v≤d. Use the zero-sum lattice A and its balanced-cut reduction Q = E/<1>, where E is the even binary subspace. Among classes admitting ordinary invariant binary representatives (vectors constant on G-orbits), ask for a class with no G-fixed integral lift but with an integral lift fixed by every proper subgroup.

The minimum is
`N_min(d,v) = 2^v (1 + ceil((2^d−1)/(2^v−1)))`.
In particular at (d,v)=(4,2) there are **24 slots**: six four-point orbits, and every subgroup on at most three independent generators passes. At (5,2) the minimum is **48**. The free regular two-orbit witness is the case v=d.

## Proper subgroups give a covering condition

Write each orbit as G/K_i, with size 2^v_i. A G-invariant binary representative gives an orbit bit b_i. To lift to an invariant vector of integer sum zero, the normalized parity functional is the parity of the bits at the orbits with v_i=v. For an obstruction this functional must be one, and the number of minimum-size orbits must be even: otherwise complementing the representative removes the parity. This is the Bézout test for the sum of the slot labels, applied to the existing orbit representatives.

A hyperplane H=ker α either remains transitive on G/K_i or splits it into two equal H-orbits. The second case occurs exactly when α belongs to K_i^⊥. The gcd of the H-orbit sizes drops from 2^v to 2^(v−1) exactly when such a split occurs in a *minimum-size* orbit. If it drops, the original binary vector has normalized parity zero for H: the normalized sum is multiplied by two. If it does not drop, both the normalized sum and complement ambiguity are unchanged, and H still detects the obstruction. Since every proper subgroup lies inside a hyperplane, all proper subgroup tests pass **iff**
`the v-dimensional subspaces K_i^⊥ of minimum-size orbits cover every nonzero element of G*.`

This class of examples is faithful: the minimum-size annihilators span the whole dual, so the intersection of their kernels is zero. In particular the generator budget is not an artifact of invisible group elements.

## Exact count for a subspace cover

Every v-space covers at most 2^v−1 nonzero vectors, giving the lower bound C=ceil((2^d−1)/(2^v−1)). Here is a construction attaining C for all d,v.

* At d=v one space suffices.
* If d≥2v, split the vector space as U⊕W with dim U=v. Identify W with the additive space of the field of size 2^(d−v), and embed U linearly into W. For each field scalar a take the graph of multiplication by a restricted to U. These 2^(d−v) graphs partition the points with nonzero U coordinate: fixing u≠0 and w, exactly one a sends u to w. Cover the remaining W recursively. The count agrees with the ceiling since (2^d−1)/(2^v−1) = 2^(d−v)+(2^(d−v)−1)/(2^v−1).
* For d=v+r with 0<r<v, pass to the quotient by a fixed space of dimension v−r. The quotient has dimension 2r. Its one-dimensional spaces over the field of size 2^r partition the nonzero quotient vectors into 2^r+1 r-spaces. Their inverse images are v-spaces and cover the original space, attaining the ceiling.

This is ordinary finite-field reduction; see [Lavrauw and Van de Voorde, Field reduction and linear sets in finite geometry](https://backoffice.biblio.ugent.be/download/7161211/7257080) for the spread construction. The count C is always odd, by the displayed recursion and the two terminal cases. Hence the least even number of minimum-size orbits is C+1. Duplicate one covering orbit, choose b=1 on exactly one orbit and b=0 on the others. This realizes the obstruction and achieves the slot lower bound. The duplicated orbit changes the complement parity test, not the dual cover.

## Small explicit model and scope

In the (4,2) case view G* as F_4². Take the five F_4-lines as annihilators and repeat one. Each nonzero α lies on a line, so every rank-three subgroup splits at least one four-slot orbit in two. On the full group the lift equation would require six orbit constants summing to zero with exactly one odd, or exactly five odd after complement: impossible.

An ordinary invariant binary representative is necessary for an obstruction that passes all cyclic tests: any nontrivial orientation character already fails on an element where it is one. Thus for d≥2 this also covers all fixed quotient classes passing all proper subgroup tests. For d=1 the statement concerns only the stipulated parity classes. The result is a finite local-to-global comparison, not Frobenius descent or an absolute-shtuka construction.
