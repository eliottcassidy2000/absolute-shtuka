# Doubling with partial or varying fibers: exact gluing rules

The [even-word doubling construction](./split-witt-doubling-lift-preserves-named-contact-matching.md) copies every center and contact. Two extensions distinguish what can be done when the projection is fixed from what can be done with a varying projection. Write a point of the 2d-cube as (u,u+x), using XOR. Its parity is the parity of x, and the distance to (v,v+y) is
```
wt(x+y)+2 wt((u+v) outside supp(x+y)).
```

## Exact frontier over a fixed legal base packing

Fix a legal base C of t centers in the d-cube, with h isolated centers and c=(t−h)/2 contacts. Allow *arbitrary*, not necessarily even, choices of u above each x∈C; write H=2^(d−1). For a prescribed minimum M of marked centers, the maximum packing size with this projection menu is
```
Ht − max(0,M−Hh)    if M≤H(h+c),
infeasible          otherwise.
```
A single isolated base fiber has at most H points: its legal u's form an independent set in the d-cube, and the matching along any fixed coordinate gives that bound. For a base contact x+y=e_i, partition u by its coordinates outside i. There are H cells. Each cell holds at most one point from each of the two fibers; if both are present they contact, regardless of their ith coordinates. Distinct cells never contact. Thus two attached fibers with s centers have at most min(s,2H−s) marks. Different base contacts are disjoint and no other pair of fibers can contact. These facts give both upper bounds. For equality use even u in every fiber. Start full; then deleting one side at a time from separate contact cells loses one center and gains one mark, until each such cell has at most one center. With a lower mark requirement simply leave surplus isolated centers unmarked.

This proves that arbitrary odd/even partial fibers cannot improve the result for a fixed projection. In particular, using the [complete eight-cube frontier](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md), the exact upper envelope over all *legal fixed base menus* at d=8 is polygonal through
```
(M, centers): (0,4096), (768,3328), (1024,3328), (1280,3072),
              (1536,3072), (1792,2816), (2048,2816), (2176,2688),
              (2432,2688), (2560,2560).
```
The formula is exact at every integer between consecutive vertices. It follows by maximizing the displayed fixed-base expression over h and t=F(h) using the 21-entry table. Each F(h) is specified with at least h marks; using a witness with more isolated points can only help, while any actual base is bounded in the maximization by its own h.

## Exact binary array test when all first halves have even parity

Now let the base menu vary from row to row, C_u for each even u. Give the cell (u,z) a 1 if (u,z) is selected, with x=u+z. The array gives a legal packing exactly when each **row** and each **column** is a legal d-cube center set, interpreting the row as its z-words and the column as its even u-words. In columns the same-shore condition simply says distance at least four. Proof: in a row or column ambient distances equal the varying coordinate distances. For different rows and columns, both varying distances are nonzero; the row distances between even u's are at least two. Thus no contact is possible. If the two centers have the same total parity, the column distance is even and at least two, giving a total distance at least four. Every contact is in exactly one row, so the number of available marks is the sum of the row isolation counts.

There is an explicit two-template mixing test. For legal templates C and D in x-coordinates, form the graph on d coordinate indices putting edge ij when some x∈C and y∈D have x+y=e_i+e_j. If a binary linear form ℓ has ℓ(e_i+e_j)=0 for every such edge, put template C in rows with ℓ(u)=0 and template D in rows with ℓ(u)=1. Any cross-template column collision of distance two would require u+v=e_i+e_j=x+y, impossible by the choice of ℓ. Same-template tests pass by the legality of that template. A nontrivial split of the even-u rows is possible exactly when this coordinate constraint graph has at least two components: choose values of ℓ constant on each component but not constant overall. Such a split gives half the rows to each template. The array criterion itself is exact without this sufficient recipe.

Neither statement is an unrestricted upper bound on the 16-cube frontier or an absolute shtuka construction. It prices precisely the extra choices permitted by lifting versus varying the projection.
