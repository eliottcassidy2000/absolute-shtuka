# Valued graphic reserves: shortest paths for one digit, a cycle for two

The [valued cut criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23cac8da86cc949cffaf291e5a8a6a580cde08ae/sources/two-anchor-valued-graphic-reserves-cut-criterion.md) is about feasibility. In a normalized graphic reserve chart one can also solve determinant optimization exactly for a one-digit terminal demand. In contrast, adding a second digit can force a strictly cheaper solution supported on a cycle, despite every feasible demand having a forest realization.

## Exact weighted shortest path

Work over Z/p^r. Each edge column is ±p^(v_e)(e_s−e_t) for its chosen orientation, without an extra unit coefficient. Each reserve e costs |x_e| log(q_e) in log-determinant, where x_e is its integral exponent and q_e its named prime. Let the terminal displacement be d(e_s−e_t), and let ||d||_M denote centered absolute residue mod M.

For every j=1,...,r the following is a lower bound:
```
log(det minimum) >= ||d||_(p^j) · dist_j(s,t),
```
where dist_j is the shortest path in the graph of edges with v_e<j and edge lengths log(q_e)/p^(v_e). Use this only for a nonzero reduced demand; disconnected terminals with a nonzero demand are infeasible.

To prove the bound, reduce modulo p^j and discard all higher-valuation edges. Across any cut separating s from t, the signed sum of the remaining integer flow amounts f_e=±p^(v_e)x_e is congruent to d. Thus their absolute sum is at least ||d||_(p^j). Take cuts at level a of the shortest-distance function from s, clipped at dist_j(s,t), and integrate from a=0 to a=dist_j(s,t). An edge's crossing-level interval has length at most its own length. Since f_e times its edge length in absolute value is exactly |x_e| log q_e, the integrated cut bound is the displayed inequality.

In particular let d=h p^t with 0<|h|≤(p−1)/2. At j=t+1 the centered amount is |d|, so the bound is achieved by sending all d along a shortest path in that threshold graph. Its exponents have magnitudes |h|p^(t−v_e), and all higher digits are satisfied as well. This proves exact determinant optimality, not just the minimal reserve support. It does not normalize away general units: multiplying a flow coefficient by a unit can change the centered exponent cost and invalidate this particular shortest-path formula.

## Literal two-digit cycle example

Take anchors 0 and 327, extra precision 27, and mark 328 modulo 8829. The CRT factors are 81 and 109. The unit 4 has exact order 27 mod 81, and 3 has exact order 27 mod 109. The named reserve primes for the two-digit mark and the residues they read are:
```
prime      mod 81     mod 109
17257         4           35 = 3^(-4)
76303         1            3
 3079         1           27 = 3^3
```
Thus the first exponent must be 1 mod 27, and the tame equation is x+3y=4 mod 27 for the last two exponents. The target and all columns lie in odd-order subgroups, so a global minus sign does not help. This is also the normalized graphic system consisting of a forced unit edge on a separate component and two parallel edges of values 1 and 3 between the other terminals. Subtracting four times the forced-edge row from the terminal row is the row change producing the literal tame equation, as in the [reserve realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8bb3ea7a5a5afaecaf150d978a10d7e487fff828/sources/two-anchor-reserve-ternary-matroid-realization.md).

The exact optimum has x=y=1. Its determinant is **4,054,306,721,809**. The high edge alone is infeasible; the low edge alone needs x=4. Thus the cheapest reserve solution buys both edges of the two-edge cycle. The graph is a multigraph, as parallel reserve columns are distinct physical primes. If the demand is changed to a single 3-adic digit d=3, and the separate forced prime correspondingly becomes 180391, the optimum uses only the high edge and costs 555,423,889 including the forced prime.

Exact check of the literal arithmetic and global exponent minima within the named reserves:

```python
from math import isqrt
for d,base,ans in [(3,180391,555423889),(4,17257,4054306721809)]:
    assert all(q>1 and all(q%j for j in range(2,isqrt(q)+1))
               for q in [base,76303,3079])
    assert pow(4,27,81)==1 and pow(4,9,81)!=1
    assert pow(3,27,109)==1 and pow(3,9,109)!=1
    assert [q%81 for q in [base,76303,3079]]==[4,1,1]
    assert [q%109 for q in [base,76303,3079]]==[pow(3,-d,109),3,27]
    cost,x,y=min((base*76303**abs(x)*3079**abs(y),x,y)
                 for x in range(-13,14) for y in range(-4,5)
                 if (x+3*y-d)%27==0)
    assert cost==ans and (x,y)==(d-3,1)
    assert base*76303**x*3079**y%8829==328
```

This separates a one-digit path metric from higher-digit determinant optimization in the fixed two-anchor sector. It is not a general absolute-shtuka gluing claim.
