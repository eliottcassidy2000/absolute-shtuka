# A hidden five-point shell at rank four

In the [triangle phase code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83ef8db72d3550bd69ab3c9fc867617f2ddf137a/sources/split-witt-triangle-phase-code-projective-distance.md), put q=2^r, D=q/2−1. For all r≥4 the first three nonzero weights are D, 2D−2, 3D−6. The second comes only from a two-point phase modulo linear functions. For r≥5 the third comes only from independent three-point phases. At r=4 it also contains 28 five-point phase classes (five-circuits modulo the linear functions), in addition to 420 independent triple classes. Thus three-point damage and five-point damage have the same third-shell **count**, although their actual named reports distinguish them.

Let t be the minimum support size of the phase modulo linear functions and w the number of failed projective lines. Then
`6w ≥ qt`.
Indeed for f=(-1)^g, the signed average of f(a)f(b)f(a+b) equals Σ fhat³ ≤ max(fhat) Σ fhat²=1−2t/q by Walsh orthogonality. There are exactly 6w negative pairs, since the degenerate pairs always pass. In the minimum support S there is also the exact count
`w = tD − 2 binom(t,2) + 4 #{lines contained in S}`.
On a line with j selected points its contribution is j−2 binom(j,2)+4 binom(j,3), precisely j mod 2. Combining the inequalities restricts t severely in the small-weight range.

- For w≤2D−2=q−4, the Fourier inequality gives t≤5. For 3≤t≤5, the geometric bound is t q/2−t²>q−4 when q≥16 (check the two endpoints by concavity). The only possibilities are t=0,1,2, with the claimed weights.
- For w≤3D−6=3q/2−9 and q≥32, the Fourier inequality gives t≤8. At both t=4 and t=8, the geometric bound exceeds this threshold, hence does so throughout. At t=3 it attains equality exactly for a noncollinear triple. All these leaders are unique because a nonzero linear function changes q/2 points, more than twice the leader size.
- At q=16 and w≤15 the Fourier inequality gives t≤5. A four-point phase has weight at least 16. A five-point leader hits 15 iff it contains no line. A five-set without a line is a leader iff all five sum to zero: otherwise there is a linear functional evaluating to 1 at all its points (failure would require an odd dependency of size 1, 3 or 5). Subtracting this linear functional would reduce the support from five to three. If the five points sum to zero, no functional has weight five on them, so it is a leader. Each such set is a circuit; rank four follows because any four are independent (a dependency of four would leave the fifth zero). There are |GL(4,2)|/5!=168 sets. Each leader has exactly six same-size representatives, since evaluations on the five points fill the even subspace and there are five patterns of weight four plus the zero pattern. This gives 28 classes. The 420 noncollinear triples have unique leaders, as before.

Independent rank-four replay: enumerate masks on the 15 nonzero vectors, quotient by the 16 character truth tables, and count line intersections of odd size. The initial (weight: number) list is 0:1, 7:15, 12:105, 15:448, 16:455, 19:455, 20:448, 23:105. At weight 15 the minimum leader sizes are 3 (420) and 5 (28).

This is a discrete distinction between small damage measured in the phase and small damage seen in the relational diagram. It gives a concrete 3-versus-5 threshold with no assertion about Moore graphs or arithmetic gluing.
