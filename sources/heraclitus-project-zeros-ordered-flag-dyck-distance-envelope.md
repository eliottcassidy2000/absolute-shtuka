# Ordered Project Zeros flags: sharp distance envelope from the rank shadows

## Source edge and scope

Original archive: [M77897.lean:16–27](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M77897.lean#L16-L27), [M20347.lean:37–46](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M20347.lean#L37-L46), and [signed tail mean](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M77897.lean#L92-L94).

- `w570824` inserts a single meet into the convolution step. In the reverse test, `w139756` turns all those local meet inclusions into pointwise domination of the convolution by a proposed output.
- `w112386` then applies `w192795`: domination and a reverse centroid inequality force equality. In `w044329` the convolution mean is supplied by `w115079`; the alternate expectation proof uses the same mean in M20347.
- Reading edition unchanged at [fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6). The proof below is elementary and concerns finite vector-space models only; no Lean kernel replay, global descent, or absolute-shtuka construction is asserted.

## The exact two-threshold formula

Let filtered flags F,G on the same n-dimensional space have F(a) contained in G(a) for every a. A common adapted basis exists: extend bases of the successive intersection quotients of the two increasing flags in increasing grid order, taking complements to the sum of the earlier row and column. Induction using the intersection of those two predecessors (the southwest rectangle) shows the selected vectors span every intersection and are independent there. Write (x_i,y_i) for the two weights of each basis vector. The inclusion is exactly x_i ≤ y_i on every basis vector. Conversely every such matching of the two weight multisets is realized by a diagonal pair over Q. Endpoint conventions here are [x_i,y_i), equivalent to using strict upper rank tails away from the finitely many marks.

Write A(t)=# {x_i≤t}, B(t)=# {y_i≤t}, H(t)=A(t)−B(t). In merged endpoint order with starts before ends at a tie, H is the marked Dyck height, read *after* all events at a level. For s≤t put K(s,t)=# {i:x_i≤s and y_i>t}. Then simultaneously, at every pair of thresholds,

    max(0,A(s)−B(t)) ≤ K(s,t) ≤ min_{s≤r≤t} H(r).

The lower bound just discards at most B(t) starts already ended. Pair the sorted starts to the sorted ends (first-in-first-out); the surviving index interval is (B(t),A(s)], so every lower bound is attained. The upper bound counts only intervals still alive at every r. Instead close the latest unmatched start at each end (last-in-first-out); at s all active starts are on the stack, and subsequent starts sit above them. The number from s still alive is the minimum stack height from s to t. Ties within a level do not add a hidden lower height: starts precede ends, so the smallest height at a level is one of its two boundary heights. Both policies are feasible since H≥0. These are not merely separately optimal counts for individual pairs: the same two matchings attain every bound at once.

For quadratic distance D²=(1/n) Σ (y_i−x_i)², integrate 2K on s≤t and divide by n. This gives the exact minimum and maximum D² over all flag pairs with the two given rank shadows. More generally the same two pairings minimize and maximize Σ φ(y_i−x_i) for twice continuously differentiable convex φ: the constant and linear terms are fixed, and integrate φ''(t−s)K(s,t) on s≤t for the rest. Continuous convex functions follow by smooth convex approximation on the bounded weight interval.

Example x=(0,1), y=(1,2): ranked shadows determine the mean defect 1 but allow squared distance 1 or 2. More generally if the weights lie in a range of length L and their mean defect is Δ, then Δ²≤D²≤LΔ. The lower equality requires every displacement equal; upper equality requires every displacement either 0 or L. In particular Δ=0 recovers order/mean rigidity in this model. The full envelope improves the bound whenever the measured endpoint ranks prevent those equality patterns.

## Transport to the chord thread

The [chord–disk ballot analysis](https://github.com/eliottcassidy2000/math/blob/7e14fd194a6094604b4050266f1a2af0c132d4d9/research/chord-disk-catalan-loss-and-exact-collatz-descent.md) reads the word left to right to test whether the staircase stays on its allowed side. Here the exact extra register is the **minimum height between two marks**: it counts how many paired start–end intervals can cross both. Neither endpoint height alone determines that value; two distinct gluing policies can share the entire path but disagree on individual pairs. This is a transfer of the Dyck path mechanism, not a claim that the corresponding rank distance is a Collatz carry or a tournament Hamilton count.

For a replay on integral endpoints, sum K over integer unit-strip pairs, with weights 1 on diagonal pairs and 2 off diagonal. A deterministic small census compared both formulas and both greedy policies against every feasible permutation in 6,000 bags of 2–7 weights (425,691 matchings, including repeated coordinates as separately labeled).
