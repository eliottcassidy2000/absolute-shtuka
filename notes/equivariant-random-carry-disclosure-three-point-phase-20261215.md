# The three-point phase of randomized equivariant carry disclosure

The [short-tail result](./translation-equivariant-safe-carry-disclosure-exact-tax-20261215.md) has an exact next regime. Let X be a uniform address mod q. Its two disjoint endpoint tails have lengths L,R; their union is an arc of length L+R on the cycle. We require a translation-equivariant randomized report whose every posterior has neutral mass at least each individual tail mass. Safety is required for all translates of the posterior (as equivariance enforces) and for permitted shrinking of the tails.

When
```
floor(q/2)<L+R,   max(L,R)≤floor(q/3),
```
the maximum mutual information of a safe equivariant report is exactly **log₂(q/3)**. The sharp noise distribution is uniform on three suitably spaced points. By comparison, in the previous short-tail regime (with singleton shrink tests) the sharp price is only one bit of posterior entropy. If max(L,R)>floor(q/3) and there is a safe report in the long-tail regime, its optimum posterior entropy is strictly greater than log₂3.

## Entropy lower bound from every pair

Let a be the largest atom of a posterior; let b be any second distinct atom. Because the arc contains more than floor(q/2) sites, some translate puts both atoms into the colored arc: the shorter cyclic distance of any pair is at most floor(q/2), and an arc of that many plus one sites can contain both. If they lie in different tails, the neutral mass is at least a and the total colored mass at least a+b. If they lie in the same tail the inequality is stronger. Thus **2a+b≤1** for every other atom. If a≤1/3 then H≥log₂3 by the maximum-atom bound, with equality only for a uniform three-point distribution. For a>1/3 all other atoms are ≤1−2a, so
```
H ≥ −a log₂ a − (1−a) log₂(1−2a) > log₂3.
```
The right side is strictly increasing from a=1/3: in natural-log units its derivative is 1/(1−2a)−log(a/(1−2a))>0. This proves the entropy bound for every posterior separately, not just an average over reports.

## Exact construction and sharpness

Take uniform additive noise on {0,floor(q/3),floor(2q/3)}. The posterior support at any report is a translate of the three reflected points. All cyclic gaps are floor(q/3) or ceil(q/3). Hence each tail can meet at most one point. At most two are colored, so the neutral mass is at least either colored mass. Shrinking a tail preserves the inequalities. This attains log₂3 bits of posterior entropy.

For any uniform triple to be safe, every cyclic gap must be at least max(L,R): otherwise a translate puts both endpoints into the longer tail. Thus equality is impossible when max(L,R)>floor(q/3). The finite probability simplex cut out by all translate constraints is compact, and Shannon entropy is continuous, giving a positive entropy gap in that case whenever the feasible set is nonempty. This does not claim the exact optimum in that longer-tail region.

Independently tested the three-point construction over 359,363 translations of qualifying parameters through q=100. In D lanes with independently selectable shrink tests, the result tensorizes even for joint randomized reports: use singleton tests in all but one lane to condition on the other raw values, shifting those selected values to the singleton. In the target lane use its full translated pair of tails. The one-lane entropy inequality holds on each such conditional distribution, and the chain rule gives ≥D log₂3. Independent three-point masks attain equality. Independent shrink control is essential to that argument; no such freedom is asserted for the released selector.

The [exclusive-color optimal report](./exclusive-carry-colors-exact-joint-disclosure-entropy.md) did not require a report action under translation. The [marked fiber-affine criterion](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md) acts on a code rather than all translates of a posterior. The finite long-tail model is a control alongside the [short-tail scale in project-zeros](./two-sided-source-shear-maximal-safe-exposure-20261215.md); the source proof is not claimed to reach the long-tail regime or to grant any randomized read.
