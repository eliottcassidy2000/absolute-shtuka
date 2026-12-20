# All fixed noisy budgets for an unmarked binary two-plane

Let the unknown height kernel be a two-dimensional subspace of F₂^d with d>=4. A fixed bank of individual nonzero-vector membership reads may repeat points, and up to t>=1 answers may be wrong. Write N=2^d−1, and let A be the maximum size of a Sidon subset of the nonzero vectors: all unordered pairs of distinct points have different XORs. The minimum number of reads is
```
t=2q+1:   (q+1)N−1,
t=2q≥2:  (q+1)N−A.
```
So the [one-error Riemann result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73335bd89f67c8675117cf2ac97ce8732a2a9c8d/research/riemann-witt-two-plane-fixed-one-error-budget.md) persists after each two additional errors at a cost of one full bank. Even positive error budgets instead expose the Sidon size. In d=4 we have A=6: {1,2,3,4,8,12} in binary notation has 15 distinct pair sums, and 7 points would need 21. The budgets for one, two, three, and four wrong answers are 14,24,29,39. The noiseless case is different, since a six-point symmetric difference also has to be hit without a baseline read.

## Reducing the lower bound to one pair

For a bank let e(a) be the number of reads at nonzero point a. Correction is equivalent to weight at least 2t+1 on every symmetric difference of kernel planes. Every affine 2-flat not containing zero is such a difference: split its four points into pairs with common XOR z and add the shared nonzero point z to each pair. Other differences have size six.

Subtract an integer baseline b and put y(a)=e(a)−b, Δ=sum y(a). Let a be a smallest point with y(a)=−s<0, and take any b' distinct from a. Put D=−y(a)−y(b') and L=(N−3)/2. Pair the other vectors by XOR with z=a+b', excluding {0,z} and {a,b'}. There are L disjoint pairs, each completing a nonzero affine 2-flat. If the required weight above baseline on a flat is R, the remaining point z has y(z)>=−s, giving the single inequality
```
Δ >= L(R+D) − D − s.     (*)
```

## Odd t: use baseline q+1, require R=−1

Reading q+1 times everywhere except q times at one point works. If all coordinates are nonnegative relative to baseline there is nothing to prove. If there are two negative coordinates, choose b' negative, giving D>=s+1. From (*) the excess is at least (L−2)s−1>=−1.

Otherwise a is the only negative coordinate. Choose b' minimizing the rest, with y(b')=u>=0. If Δ were below −1, the trivial sum bound would force s>=(N−1)u+2 and D=s−u>=(N−2)u+2. Now (*) reads Δ>=(L−2)D−L−u>=L−4>=0, a contradiction.

## Even positive t: use baseline q, require R=1

Read q times everywhere and once more outside a maximum Sidon set. Every nonzero affine 2-flat meets the added bank, and every six-point difference already has weight at least 6q>=4q+1. If every y is nonnegative, the zero set must be Sidon, so Δ>=N−A.

If there is a negative y and some other nonpositive y, choose b' there. Now D>=s and (*) yields Δ>=L+(L−2)s>=N−5>=N−A. The last inequality uses A>=5, e.g. the four basis vectors and their sum in four dimensions. If instead every other y is positive, choose b' with minimum u>=1 among them. Assuming Δ<N−A would force s>=(N−1)(u−1)+A, and thus D=s−u>=(N−2)(u−1)+A−1. Then (*) gives Δ>=L+(L−2)D−u>=L+4(L−2)−1>=N−5, again a contradiction.

The repeated-read lower bound is essential: just optimizing which points to omit would miss the possibility of moving mass below its uniform baseline. Disjoint affine-flat completions force that imbalance to cost more than the optimal bank saves. In the atlas language this is an [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) calculation with uncertainty on the named reports, not on the underlying height equations. It does not address feedback or cross-prime descent.
