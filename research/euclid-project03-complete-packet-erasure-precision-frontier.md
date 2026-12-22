# Erasure-robust raw phase banks for Project 03

The [one-mode tree](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1628da2d6eb698234862e46b3aa9e0908/research/euler-one-mode-raw-smith-arbitrary-phase-bank.md) and [arbitrary-bank complete packet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2174a12c12b4ed077a729fdd5da6eb847db040d1/research/euler-project03-full-wild-fiber-arbitrary-raw-phase-bank.md) give this exact announced-erasure design. The uncorrupted design is [Erdős's phase frontier](https://github.com/eliottcassidy2000/math/blob/ef526de3e768239c2e599e71021fd352a97669d0/research/erdos-project03-complete-packet-optimal-phase-count-dp.md). The motivating atlas card is [A03, residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md).

For one residue class fix a named leaf bank S. Its robust threshold is the largest D-th stream entry among surviving banks S minus E, |E|≤t, taking an empty stream as infinite. A given raw packet meets a target iff **every class** meets this local robust test with the whole erasure budget t. Sufficiency follows from the ordinary arbitrary-bank formula on the survivors. For necessity the adversary can spend all t erasures in the weakest class, then the ordinary phase-supported primitive witness meets the resulting loss. Hence the optimal total count is the number of packet classes times the local minimum. Erasures here remove entire raw phase tapes, not individual coefficients, and are announced.

There is an exact recursive evaluation for a fixed bank. At each child, for a fixed erasure budget u, find the largest k whose worst-case (k−1)-th stream entry is at most s−k+1. This is the smallest number of child entries at most s *after* adding their zero-based indices. At the parent take the minimum of the sum of these counts over allocations of its erasure budget among children. This is exact because, after the allocation, minimizing erasures can be chosen independently in each child. Count at each threshold and recover the robust stream by inversion. At a selected leaf the count is unlimited until that leaf is erased. The healthy cap truncates all lists at D+1.

## Q=8, L=64, D=8

Here the loss in digits is 108+4s. Exhaustive enumeration of the 256 inner banks gives the following nondominated pairs, written (total raw phases, extra digits):
- 0 erasures: (8, 204); (16, 156); (24, 144); (32, 140); (40, 136).
- 1 erasures: (16, 204); (24, 172); (32, 144); (48, 136).
- 2 erasures: (24, 204); (32, 172); (40, 164); (48, 148); (56, 140); (64, 136).
- 3 erasures: (32, 204); (40, 188); (48, 164); (64, 140).

In particular, the clean 136-digit optimum needs 40 phases. One erasure raises that to **48**; choose six per class, leaving out one even and one odd inner residue in each class. Exactly those 16 six-leaf banks work at this precision. Two erasures force **all 64**. With three erasures even all 64 cost 140 digits. Counting six minus one does not suffice: six chosen leaves with both omissions on the same parity shore permit a bad erasure.

```python
from itertools import combinations
def stream(S,h):
    if not S:return []
    if h==0:return [0]*9
    return sorted(x+j for b in (0,1)
                  for j,x in enumerate(stream([a//2 for a in S if a%2==b],h-1)))[:9]
def penalty(S,t):
    return max(stream(A,3)[8] for A in combinations(S,len(S)-t))
def row(t,k):
    return min(penalty(S,t) for S in combinations(range(8),k))
assert [row(1,k) for k in range(2,9)]==[24,16,9,9,7,7,7]
assert [row(2,k) for k in range(3,9)]==[24,16,14,10,8,7]
assert [row(3,k) for k in range(4,9)]==[24,20,14,14,8]
good={tuple(x for x in range(8) if x not in S) for S in combinations(range(8),6)
      if penalty(S,1)==7}
assert good=={tuple(sorted((a,b))) for a in range(0,8,2) for b in range(1,8,2)}
```

This is local raw coefficient reconstruction with a complete mode packet; it does not establish global descent or a result for a missing mode packet.

## Why exactly those banks: a two-shore criterion

[Erdős independently obtained the numerical frontier and adversarial recurrence](https://github.com/eliottcassidy2000/math/blob/c080c1bdd0a4bc17b8e3d8e52f25e8d641b75964/research/erdos-project03-one-two-erasure-raw-phase-budget.md). The 136-digit threshold also has a direct classification. For one parity child of the depth-three inner tree, the number of contributed entries at most seven, after the parent indexing shift, is **0,3,4,5,5** for **0,1,2,3,4** surviving leaves respectively, independent of their placement inside the child. To see this, for size one the child stream is 2j, hence parent-shifted 3j. For size two the child stream is either 2 floor(j/2) or j+floor(j/2), depending on whether its leaves split at its root. Both contribute four. Size three merges the two streams j+floor(j/2) and 2j, and size four merges two copies of the former; each contributes five. Thus nine entries pass iff **both parity shores have at least two survivors and there are at least five survivors altogether**. With t adversarial erasures this is equivalent to both initial counts being at least 2+t and their sum being at least 5+t. No search over the sixteen successful omission configurations is needed.
