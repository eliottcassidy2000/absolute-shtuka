# Exact two-seam frontier at every symmetric sub-two-bin offset for grids k>=6

Extends the [half-bin frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/636f3765426453eb517a4896d4f4cbf245d9fb35/research/nemenyi-sum-filtration-half-bin-two-seam-frontier.md) and [fixed grid seam LP](https://github.com/eliottcassidy2000/abstract-structures/blob/50469c436877b0d4e2a11b356ebf19b15f4625dd/research/shannon-sum-filtration-seams-with-fixed-grid.md). Uniform marginals on [0,1], and every cell in the equal k by k grid must have independent mass 1/k². The thresholds are 1−u/k and 1+u/k, for real 0<u<1. Let X,Y be their atom masses in units of 1/k². Define

    A = min(1,ku),  B = min(1,k(1-u)),  C = min(1,2B).

For k>=6 the exact frontier is

    X,Y>=0,
    X,Y <= (k-1)A + kB,
    X+Y <= 2(k-1)A + kC.

This is an exact scalar-grid capacity statement. At u sufficiently close to 1 the sum bound is redundant: the two seam capacities can be attained independently. At half-bin offset it reduces to the known formula.

## Geometry and residual completion

Use coordinates (t,s) in [0,1] within a cell. Uniform marginal capacity on each row- or column-bin is density k in these units. In the k shared middle cells, the two lines are t+s=1−u and t+s=1+u; each has projection length 1−u, with a common cell quota one. The minus-only outer band has k−1 cells, t+s=2−u, and the plus-only outer band has k−1 cells, t+s=u. Each outer trace has length u. This gives the upper bounds immediately. Conversely, once seam mass respects pointwise marginal capacity and the cell quotas, complete the residual law. In each row divide residual marginal mass among cells in proportion to their residual quotas (and similarly within each column), then take the product coupling with the assigned mass inside each cell. This completion has no extra mass on the lines, since the remaining marginals are absolutely continuous.

## Small offset: 0<u<=1/3

Here B=C=1. To attain one upper corner, fill all outer cells to A and fill all middle cells with one unit on the minus seam only. Use uniform densities on each outer trace. Their within-bin intervals are [0,u] and [1−u,1], disjoint. On the minus middle trace, t in [0,1−u] and s=1−u−t. Only the plus outer trace can compete with it in either coordinate. In the t parameter those competing intervals are [0,u] and [1−2u,1−u], disjoint up to endpoints. Each competition removes at most A integrated density, so the integral of the pointwise smaller of the two remaining marginal capacities is at least k(1−u)−2A>=1 for k>=6. Put the required one unit below that capacity on each middle trace. Different middle cells have distinct rows and columns, so these choices are simultaneous. Reflect to attain the other upper corner. Thinning and mixing gives the entire polygon.

## Middle offset: 1/3<=u<=(2+2/k)/3

Here A=B=C=1 (for k>=6). Use the same two corner assignments, now with uniform densities on all occupied traces. The total used at a coordinate is at most max(2/u,1/u+1/(1−u)): the minus outer and minus middle never overlap, and only the plus outer can overlap either. For u<=1/2 the two outer traces are disjoint, so only the second term is needed. For u>=1/2 it dominates the first. On this interval ku(1−u)>=1: by concavity it suffices to check 1/3 and (2+2/k)/3, where the values are 2k/9 and (2k−2−4/k)/9 respectively. Thus all corner densities fit.

## High offset: (2+2/k)/3<=u<1

Fill the plus outer trace only on its centered t-interval [1−u,2u−1]; this interval is invariant under t↦u−t. Similarly fill the minus outer trace on the reflected interval [2−2u,u]. Both t and s then avoid the middle traces' coordinate intervals [0,1−u] and [u,1], up to endpoints. These outer subtraces have length 3u−2>=2/k, so each unit outer mass fits at density <=k/2, and even where both outers overlap the marginal cap is respected. In every shared middle cell the two seam traces are disjoint in each coordinate. Therefore any two masses x,y with 0<=x,y<=B and x+y<=C fit independently of the outer traces and of other middle cells. This yields the entire asserted frontier, allowing any outer loads by thinning. No commensurability assumption on u was used.
