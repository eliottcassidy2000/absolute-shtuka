# A flat wall-and-tick quota switch first needs three strips

The [four-strip switch](https://github.com/eliottcassidy2000/math/blob/db83cd966ca8107ade79e57b5b4d196147b412c9/research/artin-flat-wall-ticks-exact-fourth-term-quota-switch.md) is not minimal. Three strips suffice, and two never switch eventually on any fixed admissible rational phase. These are flat scalar costs, not the Artin arithmetic mesh.

## Two strips: no eventual switch

Write their masses α and 1−α with 0<α≤1/2. The left allocation offset is δ=r−Rα; the right offset is −δ. The continuous third-order objective is δ²/[α(1−α)]. The snapped objective is α L(δ/α)+(1−α)L(δ/(1−α)), where L is the piecewise-linear interpolant to the integer squares. Both are even and strictly increasing as |δ| grows. Thus the only possible discrepancy at large R is the half-integer tie δ=±1/2.

If α=1/2 the wall forces R even, so this tie does not occur. Otherwise the continuous fourth-order term −δ³(α^(-2)−(1−α)^(-2)) favors δ=+1/2. The snapped fourth-order term of one strip is −δ q(q+1), with q=floor(−δ/α). This follows by expanding the exact F_Q formula; even at an integral −δ/α the floor is this value for large R because Q/r=R−δ/α+δ²/[α(αR+δ)]. On the larger strip, both orientations have q(q+1)=0. The smaller strip has 1/(2α)>1, so the sum of its two q(q+1) values is strictly positive. Therefore snapping also favors δ=+1/2. Coercivity excludes divergent offsets, so these coefficient comparisons prove eventual agreement.

## A three-strip certificate

Take masses (2,22,57)/81 on the admissible phase R=81m+9. Write the quotas (2m,22m,57m)+z with the entries of z summing to 9. The unique continuous limiting choice is z=(0,3,6), while the unique snapped limiting choice is z=(0,2,7), which transfers one bin from the middle strip to the largest one.

Here is a certificate using only six integer comparisons in each model. Put a=(2,22,57), n_i=81z_i−9a_i, q_i=floor(−n_i/a_i). The continuous third coefficient scaled by 81·2·22·57 is sum n_i² times the product of the two other a's. The snapped coefficient scaled by 81 is −sum [(2q_i+1)n_i+a_i q_i(q_i+1)]. For moves 1→2,1→3,2→1,2→3,3→1,3→2, the continuous increases at (0,3,6) and the snapped increases at (0,2,7) are respectively

    continuous: 13463172, 11980386, 4487724, 13122, 5051970, 2060154
    snapped:        4768,     5018,    2386,   842,    1796,       2

Both objectives are separable convex, so if a quota vector differs by multiple moves, increasing steps away from this candidate cost at least the corresponding first moves. Thus positivity of these six comparisons proves unique global minimization. The strict gaps and bounded near-optimal offsets then give the eventual exact quotas in the original costs. The exact eventual snapped cost is 1/R+(280/81)/R³+(188/9)/R⁴. Direct finite checks show the switch can lie one order beyond the leading signal: m=1 selects the continuous quota, m=2 ties the two, and m=3 through 12 selects the switched quota.

For the finite check, use F_Q(r)=(2a'+1)Q−a'(a'+1)r with a'=floor(Q/r), or the [exact greedy solver](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa58b19aac2f38c1d25c5bf4fad3a7178299658f/research/artin-flat-wall-tick-interaction-sharp-quarter.md). The three-strip threshold is about number of strips, not minimization of the denominator 81.


## Exact least denominator for disjoint third-order minimizers

Exhaustion through D=81 yields 15,709 primitive sorted triple/phase instances (excluding the zero phase, which never switches). None below 81 has disjoint third-order minimizer sets; at 81 the complete list is

    numerators       phases
    (2,22,57)        9,72
    (6,14,61)        9,72
    (10,20,51)      18,63
    (14,19,48)      36,45

This statement concerns disjoint minima already at the third coefficient, not a search over changes decided only by fourth or higher terms. The finite search needs no heuristic quota radius: choose any proportional rounded quotas z, compute the snapped score B scaled by D, and test all quotas whose n_i²≤a_i B. Both minima are at most B in this common scale because interpolation is at least the square. Here is a self-contained Python replay using integer arithmetic:

```python
from math import gcd, isqrt, prod

hits = []
cases = 0
for D in range(3, 82):
    for a in range(1, D//3 + 1):
        for b in range(a, (D-a)//2 + 1):
            A = (a, b, D-a-b)
            if gcd(*A) != 1:
                continue
            for r in range(1, D):
                if r*r % D:
                    continue
                cases += 1
                z = [r*x//D for x in A]
                order = sorted(range(3), key=lambda j: -(r*A[j] % D))
                for j in order[:r-sum(z)]:
                    z[j] += 1
                def snapped(x,n):
                    q = -n//x
                    return -(2*q+1)*n-x*q*(q+1)
                B = sum(snapped(x, D*j-r*x) for x,j in zip(A,z))
                rg = []
                for x in A:
                    h = isqrt(x*B)
                    rg.append(range((r*x-h+D-1)//D, (r*x+h)//D+1))
                scores = {}
                for i in rg[0]:
                    for j in rg[1]:
                        k = r-i-j
                        if k not in rg[2]:
                            continue
                        ns = [D*d-r*x for x,d in zip(A,(i,j,k))]
                        p = prod(A)
                        scores[i,j,k] = (sum(n*n*(p//x) for x,n in zip(A,ns)),
                                         sum(snapped(x,n) for x,n in zip(A,ns)))
                u = min(x[0] for x in scores.values())
                v = min(x[1] for x in scores.values())
                if (u,v) not in scores.values():
                    hits.append((D,A,r))
assert cases == 15709
assert hits == [(81,A,r) for A,rs in
                [((2,22,57),(9,72)), ((6,14,61),(9,72)),
                 ((10,20,51),(18,63)), ((14,19,48),(36,45))]
                for r in rs]
```
