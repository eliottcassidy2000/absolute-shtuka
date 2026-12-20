# Five transverse binary seams are rigid from dimension six

Let W=F2^n, n≥6, and take five pairwise transverse n-dimensional subspaces of W⊕W. A pinned scalar Boolean patch of degree ≤n supported on their union is a sum of whole-seam indicators with XOR-zero coefficients. The dimension is exactly four. No field structure or invertible-span hypothesis is required. This contrasts with the [dimension-four common-plane exception](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0d03d9248b763ca14354cb4db6a910472d08f90/research/gauss-project11-five-binary-seams-f16-common-plane-exception.md). Dimension five is not decided here.

## 1. The affine selector is global

Normalize the seams to the axes and the graphs of I,A,B. Put D=I+A+B, U=ker D. List the eight binary sums of I,A,B, with pairs {M,M+D}. Differences between operators from distinct pairs are invertible by transversality. If D=0, each pair consists of identical operators; keep the duplicated list for this bound.

Suppose an affine map T agrees at each nonzero s with one of the eight sums. The agreement sets E_M are affine spaces, with direction ker(T_lin−M). For operators from distinct pairs these directions intersect trivially. If some space has dimension n then T is already global. Otherwise let d≤n−1 be the maximum dimension, and consider its pair. Each of the other six agreement sets has dimension ≤min(d,n−d).

* For n≥7 and d≤floor(n/2), the total size is at most 8·2^floor(n/2)<2^n−1. At n=6,d≤3 the same bound is 64. If any set has fewer than eight elements, the total drops to at most 60. Otherwise all eight are affine 3-spaces. If they cover the nonzero vectors and none contains zero, their multisets have exactly one extra occurrence at a nonzero vector, impossible since both the XOR of all eight affine 3-spaces counted with multiplicity and the XOR of all nonzero vectors are zero. If one contains zero, the affine offset of T is zero and all eight contain zero, also impossible.
* For floor(n/2)<d≤n−2 the coverage is at most 2^(d+1)+6·2^(n−d)<2^n−1. The strict inequality follows from convexity in d and checking the two ends, including n=6.
* For d=n−1 the other six sets total at most 12. The maximal pair covers at most 3·2^(n−2) unless its two hyperplanes are complementary parallel spaces. They cannot be complementary: one would contain zero, making T linear, whereupon both agreement hyperplanes contain zero. Since 3·2^(n−2)+12<2^n−1 for n≥6, this case also cannot cover.

Hence T is one fixed sum M.

## 2. The next coefficient kills the residual when D≠0

Assume for now D≠0. Use the [top t-coefficient extraction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c81696fc1ee5ea98641f2041ebea6c5e2f78120/research/erdos-project11-transverse-binary-spread-seam-rigidity.md): the full t coefficient is constant, and the n coefficients missing one t-coordinate, shifted by that constant, give an affine T(s) which equals the sum of the three graph maps weighted by the three graph labels. Apply step 1, then subtract any fixed choice of seam indicators realizing M and the indicated full coefficient. Off U and away from s=0 the residual is zero. For s in U nonzero the graph labels are either all zero or all one: the only nonzero subset of I,A,B with sum killing s is the triple, since all proper nonempty subset sums are invertible. The horizontal label is the same by parity. Thus on each such fiber the residual is either empty or exactly the two-plane with t=0,s,As,s+As.

The coefficients missing two t bits now assemble a degree-≤2 bivector G(s). At each nonzero s in U it is f(s)(s∧As), where f is the residual bit, and off U it vanishes. Indeed a missing-two-bit coefficient sums the fiber values where those two bits are zero; on the indicated plane this parity is its corresponding 2×2 minor. Also s∧As is never zero for s≠0, by the invertibility of A and A+I.

If codim U≥3, G vanishes, since any polynomial supported on U is divisible in adapted coordinates by its indicator and has degree at least codim U. If codim U=2 then G restricted to U is constant. A nonzero constant would put all nonzero s of U in one 2-plane, the plane of that bivector; this is impossible since dim U≥4.

If codim U=1 then G restricted to U is affine. If it has a nonzero value its corresponding fiber has at most three points: each such s is in the 2-plane of the nonzero bivector, and s=0 can only make the bound four. Thus the kernel of the affine map's linear part has size at most four. For nonzero s, G agrees with the homogeneous quadratic map Q(s)=s∧As everywhere except on the zero fiber of G. Allowing s=0 gives at most five differences. The difference has degree ≤2 on U, and its nonzero scalar component would have support ≥2^(dim U−2)≥8. Therefore G=Q is affine. Polarizing gives s∧At+t∧As=0 on U, so for independent s,t one has As,At∈span(s,t); varying t forces As∈span(s) for every s∈U, a contradiction. If G is zero to start, no residual exists off the vertical seam either.

## 3. The additive pencil D=0

Here B=A+I. Make the coordinate change (s,t)↦(s+t,t), retaining the horizontal seam and using original graph I as the new vertical. The old vertical becomes the new graph I. The other slopes become A(A+I)^{-1}, (A+I)A^{-1}. The new sum D', multiplied by A(A+I), is A²+A+I. Thus unless A²+A+I=0 there is a normalization with D'≠0, already settled. If A²+A+I=0, A equips W with its F4-vector space structure and the seams form the F4-subline. Identify W as an F4-vector space with F_{2^n} (n is even) and use the [five-field-seam theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/13c713d60fd687e071f3f01f91ef7d5cfa3f41db/abstract-concepts/witt-five-field-seams-cross-ratio-rigidity.md), whose F4-subline case is rigid for n≥6.

In the nonzero D case, once the nonvertical residual vanishes, the remainder supported on the vertical has the form δ(s)V(t); disjoint variables make its degree n+deg V, so V is constant. The pin imposes a single XOR on the five constants.
