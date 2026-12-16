# Exact cover at the ternary determinant budget

The [reserve matroid theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8bb3ea7a5a5afaecaf150d978a10d7e487fff828/sources/two-anchor-reserve-ternary-matroid-realization.md) says that feasible minimal supports at one ternary digit are target circuits. At three, an optimum can be taken on a circuit, unlike the [five-adic example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d556cb5138f979b8569a825c167c4c54b3693f4/sources/two-anchor-five-adic-determinant-beats-all-reserve-circuits.md). Nevertheless, finding a cheap circuit already contains exact cover by triples. This separates the polynomial-time linear existence test from the optimization even before prime sizes enter.

## Tight budget forces exact cover

Let the universe have 3k elements and let A be the 0/1 element–triple incidence matrix. Work over F₃ with target all ones. To make existence automatic, optionally append all singleton columns. Use centered exponents x in {−1,0,1}. Each row sum is an integer equal to 1 mod 3, so its absolute value is at least 1. Hence
```
3k ≤ sum_rows |(Ax)_row| ≤ sum_columns |x_j|·size(j) ≤ 3 sum_j |x_j|.
```
If the exponent budget is k, equality must hold throughout. No singleton is used; each nonzero column is a triple. The absolute incidence count is exactly one at every element, and on that incidence the coefficient must be +1 because the row target is 1 mod 3. Thus the chosen triples form an exact cover. Conversely an exact cover gives a solution of cost k. This is a polynomial reduction from 3-dimensional matching, the tripartite subcase of exact cover by triples, to the ternary log-coordinate minimum-support decision problem, even on feasible inputs. See [Karp's original reduction paper](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/Karp.pdf). Verification in the explicit log-coordinate input is polynomial. This is not a polynomial-time reduction to literal prime inputs: the CRT/prime realization below is an existence result, not a runtime bound.

## A checked literal K₄ instance

Use the six edges of K₄ as elements and the four vertex stars as triples. It has no two-triple cover; the ternary equations x_u+x_v=1 on all edges force every x_u=−1. Subtract the first equation from each other equation. Put the first at the principal digit modulo 9; put the five differences at tame places 7,13,19,31,37 with respective order-three roots 2,3,7,5,10 (the principal root is 4 mod 9). This transforms the target to one nonzero principal digit and zero tame marks without changing any feasible exponent vector.

For lexicographically ordered edges and vertex order 0,1,2,3, the literal reserve bank is:
```
q          mod 9  mod 7  mod 13  mod 19  mod 31  mod 37
191347339      4      1       1      11      25      26
386174317      4      4       9       1       1      26
218374417      1      2       1       7       1      10
246550879      1      1       3       1       5      10
```
These are prime by trial division. The anchors are 0 and D=5,949,489, with N=3 and target 5,949,490 mod 17,848,467. The unique least-representative solution is (−1,−1,−1,−1). Its determinant is the product 3978452047843131837137164438113409; multiplying that product by the target gives 1 modulo 17,848,467. There is no cheaper representative with an added global sign, since every reserve power has odd order and the target also has odd order.

The literal example explains the gap: matching-like graph *paths* optimize easily, but replacing each reserve column by a triple incidence invokes exact cover. Neither observation settles ordinary polynomial hierarchy noncollapse or general absolute-shtuka gluing.
