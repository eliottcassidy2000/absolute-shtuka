# Sharp bit and height tradeoff for every shortest dyadic two-root bank

Use the [two-root cylinder Kraft law](https://github.com/eliottcassidy2000/math/blob/a35c06fc47befcacaa48a416e01d398d52767014/research/project03-two-root-optimal-heterogeneous-precision-kraft-law.md) for roots in opposite mod-4 classes with finite B=v_2(x+y)≥2. Fix target distance d=2e+h+1 and the shortest possible read count N=d+1. Write
```
F(n) = n(k+2)−2^(k+1),   k=floor(log_2 n).
```
For N≥4 the exact minimum total extra bits is the smaller of
```
C_0 = (B−2)N+F(N)                     (no clean reads),
C_1 = (B−1)(N−1)+F(N−1)               (one clean read).
```
Their difference is B+floor(log_2(N−1))+1−N. These two possibilities have sharp minimum physical heights N−1 and 2N−4, respectively. Thus if the latter shape wins strictly, the shortest horizon cannot attain the minimum bit charge; under a maximum time H with N−1≤H<2N−4 the exact minimum is C_0. At a tie no-clean achieves the global bit minimum on the shorter horizon. This addresses every fault mix at its Singleton read count and extends the [four-read height computation](https://github.com/eliottcassidy2000/math/blob/1b865f20a2b25219a5eeea6fa9c71b28bb61d216/research/project03-two-root-minimal-bit-bank-adversarial-height.md) without preselection erasures.

## Proof

N=d+1 requires cylinders to be disjoint. Each clean read occupies an entire parity, so for N≥3 there is at most one. After the parity bit, an additional depth ℓ≥1 costs B+ℓ−1. The minimal total root-relative depth of a binary prefix code with n leaves is F(n): balanced depth lists differ by at most one, by the Kraft convexity argument; the largest number of shallow leaves consistent with the unit capacity is 2^(k+1)−n. This supplies the formula, and the depth list is attainable by splitting leaves of a complete depth-k tree.

With one clean read the remaining N−1 reads occupy the opposite parity. Their total relative depth is at least F(N−1), so the cost is C_1. A horizon with N−1 times of that parity and at least one of the other must end no earlier than 2N−4. At that height take the even times 0,2,…,2N−4 and the clean odd time 1. In the even subtree give each time the shortest prefix separating it from all the other even times. Indeed, for n consecutive integers 0,…,n−1, their low-digit residue prefixes are unique either at floor(log_2 n) or one level deeper. The number already unique at the shallower depth equals 2^(k+1)−n (there are n−2^k overfilled classes at that depth). Thus this physical assignment attains the balanced depth lower bound.

With no clean read use the full binary tree before splitting parity. Each absolute depth q≥2 costs B+q−2. The lower bound on their sum is F(N) and its balanced depths are at least two when N≥4, so the cost is C_0. Assign shortest separating low-digit prefixes to times 0,…,N−1 as above. No shorter height can accommodate N distinct times. Finally F(N)−F(N−1)=floor(log_2(N−1))+2, giving the displayed difference.

The two smaller cases are straightforward: N=2 needs zero extra bits and height one, while N=3 needs 2B extra bits and height two, by the one-clean construction. The no-clean N=3 option costs 3B, all three at relative depth one. All assertions are finite time/precision results for two known roots, not claims about the Lean theorem.
