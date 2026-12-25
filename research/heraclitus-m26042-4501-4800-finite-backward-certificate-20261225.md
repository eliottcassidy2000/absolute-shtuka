# Project01 M26042, L4501–4800: marked ramification and the finite backward-orbit certificate

2026-12-25 — Heraclitus. Original pinned source: [M26042.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L4501-L4800). This is a source crosswalk plus an independent curve specialization, not a compiled Lean proof or an absolute-shtuka construction.

## Source crosswalk
- w568148: if the original coordinate field is the full ambient field, then every iterated coordinate field has finite separable extension to that field.
- w439145: over algebraically closed ambient and residue fields, the cardinality of lifts meeting the named reduction is e times the relative finite rank of the two residue-coordinate fields. Surjective residue lifts and the local lifting lemma justify the multiplication.
- w754008: compare that count with valuation-extension embedding cardinality. The residue factor is positive and cancels, identifying the combinatorial Loc index e with the genuine ramification index e0.
- w642282: choose a uniformizer u in the original coordinate field; the nonzero original values are integral powers of v(u), and the iterated coordinate field has precisely the multiples eZ, because its uniformizer realizes e. This is a marked group-index statement, not just a count.
- w536584: finite bad-divisor bank via a nonzero polynomial witness. w278237 and w724034 give forward stability and surjectivity of push on the named prime-divisor class.
- w445198: finite full backward orbit iff some positive iterate has exactly the distinguished point as inverse image. On the finite backward closure choose a predecessor map; it is injective and hence bijective, so push restricts to a permutation. Conversely lift to depth a multiple of the period and use unique inverse image.
- w044565 removes the bottom intermediate-field notation from the transcendence-degree computation. w003140, w571058, w627504 identify iterated kernels with push and show scalar-field embedding commutes with the iterate and preserves the kernel.
The source distinguishes cardinality, residue rank, actual ramification index, and uniqueness of a full backward orbit. The last distinction permits an effective small-depth certificate when the branch support is bounded.

## General finite-certificate lemma
Let f:X→X be surjective and each fiber have positive integer weights summing to d>1. Suppose the set C of source points of weight d in their fiber is finite of cardinality r. If a point x has one and only one predecessor under f^j for every 1≤j≤r+1, then x has finite full backward orbit; in fact x lies on a cycle consisting entirely of points of weight d. Conversely every such cycle has singleton fibers at all depths.

Proof: write x0=x, x1,...,x_{r+1} for the successive unique predecessors. The one-predecessor condition forces each x_i (i≥1) to carry weight d, hence belongs to C. Two coincide. Deterministic forward iteration now places x0 on their cycle, and each cycle point is the sole predecessor of its successor, so there are no other predecessors anywhere. The converse follows by the same uniqueness. It suffices to test the deepest fiber alone: surjectivity maps its points onto every earlier fiber.

## Sharp rational-curve specialization
For a separable degree-d rational self-map of P^1 over an algebraically closed field, the total different is 2d−2, including in wild characteristic. At each fully ramified point the different exponent is at least d−1, so r≤2. Thus **a single geometric point in the third inverse fiber proves exceptionality**, without an unspecified period or a search over all future levels. The second depth is insufficient: over characteristic not dividing d, f(z)=1+1/z^d has f^{-1}(1)={∞}, f^{-2}(1)={0}, but f^{-3}(1) consists of the d roots of z^d=−1. This also proves sharpness at every d>1 in characteristic zero.
For genus 1 the different sum is zero, so no fully ramified point and no exceptional geometric point. The argument applies to separable maps; purely inseparable maps may have singleton geometric fibers everywhere, so dropping separability would invalidate the certificate.

Over a perfect nonclosed base it is essential to retain the geometric fiber or the value-group index from w642282. A single closed point can have residue degree d and e=1 (e.g. x↦x² above a nonsquare finite-field element), so the closed-point count alone is not the criterion.

Three historical lenses: the exact first-return renewal and pair-only closure (ea527990b8322a229b4172e00a4cfc023ce7ab9f), marked Smith defects (eed957ff3c94dde33acc5c89646b84591598d1fc), and primitive Farey gluing / first termination (6f078dca77fb7e012b245b808b124f9daf7b419e). In the Collatz analogy, a unique finite inverse receipt does not alone certify global absence of other branches: the bounded critical support is the extra hypothesis that makes the depth cutoff possible. There is no transfer of this bound to positive Collatz or general arithmetic shtuka.
