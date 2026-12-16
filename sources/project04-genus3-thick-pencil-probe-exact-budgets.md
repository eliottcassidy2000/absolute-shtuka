# Thickened genus-three pencils: exact fixed and adaptive read budgets

On a smooth genus-three curve over a complete DVR with residue field of size q, fix the contact depth N≥1 of the marked degree-zero bundle. As in the [canonical-action description](project04-dvr-defect-action-reads-picard-direction.md), the hidden direction is a point of the dual projective plane over R/(π^N). Write M for the number of residue directions away from the canonical image, assume M>0, and assume at least one blind residue direction exists (e.g. the curve has a residue-field point). A query supplies a basepoint-free canonical pencil and returns the length of the intermediate torsion slot. The goal is to recover the full mod-π^N direction when it is off the canonical image mod π, and otherwise report the blind class.

Put b=q². At N=1 both the fixed and adaptive exact budgets are M, as in the [residue-level pencil test](project04-canonical-pencil-blind-locus-and-test-budget.md). At N≥2:
```
fixed:    M b^(N−2) (b−1),
adaptive: M + (N−1)(b−1) − 1.
```
For the previously studied rank-three pencil space over F₁₃, M=151 and b=169; at thickness two the budgets are **25,368 fixed versus 318 adaptive**.

## The exact observable is longest shared prefix

By the [pencil quotient calculation](project04-equal-dvr-depth-picard-origin-and-pencil-direction.md), the observed length is the minimum of N and the orders of the two canonical multiplications. A genus-three pencil is the kernel hyperplane of one projective test direction u, and it is basepoint-free exactly when u mod π misses the canonical image. Choose coordinates over R/(π^N) with u=(1,0,0) and the two pencil forms projecting to the last two entries. The test returns the largest j≤N at which the target v equals u in the projective plane mod π^j (zero if there is no common residue). Thus eligible directions form M rooted branches with b children at every further digit. All blind directions return zero against every test. The finite-field budgets concern the local direction space itself. Over a complete DVR with an R-point, smoothness of the Picard scheme realizes all these directions as degree-zero bundle germs, independently of the later choice of a pole mark.

## Fixed bank

At N≥2 every group of b siblings (leaves sharing their first N−1 digits) needs at least b−1 of its own leaves in the bank. Two untested siblings have the same distance to every probe, including probes outside their parent. Conversely take all but one leaf per group. Tested leaves answer N on their own probe. An untested leaf is uniquely identified by its parent, which it shares for N−1 digits with a selected probe. It is distinguished from the blind class by that positive length. There are M b^(N−2) parents. At N=1 each eligible leaf must itself be queried to distinguish it from blind.

## Adaptive bank

Read distinct root branches until the first nonzero answer or until all M have failed. After the first positive answer, its length j≥1 identifies a prefix outright, and when j<N it rules out one child at digit j+1. Finish by probing at most b−2 further children there and at most b−1 at each remaining digit. This proves the claimed upper bound, including the all-zero path.

For the lower bound, answer zero through the first M−1 distinct root branches. The remaining root is indistinguishable from blind until queried. On its first query answer exactly 1 if N≥2, excluding one of the b children and identifying no further detail. Thereafter answer at the current known prefix length whenever the algorithm tries a child, until only the last untested child remains; in that child repeat the same adversary. Thus the algorithm must spend at least M+(b−2)+(N−2)(b−1) queries. Queries in eliminated branches give no help. This matches the construction. This is a local geometric test, not a Frobenius descent certificate.
