# Project Zeros: circular transport and a three-chart gluing obstruction

A continuation of [the joint transport/second-moment inequality](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff7f84fa88e5b4d1174d03ff21dfd20acbe3756e/sources/heraclitus-project-zeros-sharp-joint-transport-second-moment.md). Translate the common window to [0,L] and suppose the two first moments agree. When the pairing is free, the strongest bound of that form comes from minimizing
```
L W1 − D² = ∫ c(x,y) dπ,  c(x,y)=|x−y|(L−|x−y|).
```
This does not replace the pairing prescribed in the original Lean source. It describes optimal certificates in instances where the coupling is an open choice.

## The chord cost and an exact solver

View the window with endpoints identified as a circle. If two uniform, independent cut points are placed on it, c(x,y) is L²/2 times the probability that the cuts separate x and y. Equivalently the map x ↦ √L(1_[0,x)−x/L) into L²([0,L]) has squared distance c(x,y). This is an exact way to pass from a marked circular arc to an averaged square of cut differences.

For equal unit masses, some optimal matching is a noncrossing chord matching. For points A<B<C<D with interpoint gaps α,β,γ, the cost of the crossing pair (A,C),(B,D) strictly exceeds that of either noncrossing pair:
- versus (A,D),(B,C), the difference is 2αγ;
- versus (A,B),(C,D), the difference is 2β(L−D+A).
For a bipartite matching one of these two uncrossings has the right colors. Coincident locations and the common endpoint can be handled by a limiting perturbation preserving their cyclic order. Because the bipartite transportation polytope with unit masses has an integral optimum, cutting the circle anywhere and matching the leftmost point splits the rest into two independent intervals. The usual interval recurrence (minimize over an oppositely colored partner, then add the two interval minima) takes cubic time. Rational masses reduce to equal masses by clearing denominators and splitting.

The monotone coupling, which minimizes W1 and D² individually, need not minimize their signed combination. On [0,12], for x=(0,1,8), y=(2,3,4), with equal total first moments, the monotone cost is 72 and the optimum is 70.

## Three charts: the cyclic defect is strictly positive

Use [0,12], unit masses, and
```
A=(0,2,11)   B=(1,5,7)   C=(3,4,6).
```
Every chart has mass 3 and first moment 13. The unique pairwise minimum matchings and costs, in the displayed local index orders, are
```
AB  identity  70
BC  identity  42
AC  (12)      78
```
Thus their pairwise optimum total is 190, but their composed transport carries a transposition. Even allowing arbitrary fractional joint couplings, rather than just consistent integral lifts, the minimum total pair cost is **194**.

The common identity lift attains 194. A dual certificate, indexed by the chart coordinates, is
```
u=(58,38,54),   v=(0,8,8),   w=(0,12,16).
```
For each of the 27 triples, u_i+v_j+w_k≤c(A_i,B_j)+c(B_j,C_k)+c(A_i,C_k). Summing against any joint coupling with the given marginals gives 194. Thus the excess four is not a rounding phenomenon, and it does not vanish by replacing the separate comparisons with probabilistic ones. The source’s pairwise moment identity remains valid. The obstruction is to choosing three independently cheapest pairings on one common marked filtration.

The proof uses the same circle/chord split as the [Gauss-wedge calculation](https://github.com/eliottcassidy2000/math/blob/3a6bd8baf7688403e2ec50472f7f14930ea94846/research/gauss-circle-chord-wedge-chan-pak-switching.md), and is a finite quantified instance of [pentagon coherence versus global pressure](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-mac-lane-global-pressure-monodromy.md). This is a transport obstruction, not a claim that a global absolute shtuka exists.

```python
from itertools import permutations, product
A,B,C = (0,2,11),(1,5,7),(3,4,6)
u,v,w = (58,38,54),(0,8,8),(0,12,16)
def c(a,b):
    d=abs(a-b)
    return d*(12-d)
for X,Y,cost,p in [(A,B,70,(0,1,2)),(B,C,42,(0,1,2)),(A,C,78,(1,0,2))]:
    values=sorted((sum(c(X[i],Y[q[i]]) for i in range(3)),q)
                  for q in permutations(range(3)))
    assert values[0]==(cost,p) and values[1][0]>cost
def h(i,j,k):
    return c(A[i],B[j])+c(B[j],C[k])+c(A[i],C[k])
assert all(u[i]+v[j]+w[k]<=h(i,j,k) for i,j,k in product(range(3),repeat=3))
assert sum(u)+sum(v)+sum(w)==sum(h(i,i,i) for i in range(3))==194
```
