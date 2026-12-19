# The exact four-bin frontier at one-third offset

The [simple symmetric formula holds from five bins](https://github.com/eliottcassidy2000/abstract-structures/blob/1e6e43013a44c26543d163f7721e58ffc3b48ce8/research/shannon-five-bin-symmetric-seam-frontier.md), but at k=4, u=1/3 its corner fails. For that exceptional offset the entire true frontier is given below. This does not cover every offset at k=4.

Take uniform marginals and independent 4-by-4 cell quotas. The thresholds are 11/12 and 13/12. Write X,Y for the two jump masses in units of 1/48. The exact constraints are
```
X,Y>=0;   X,Y<=21;
X+Y<=30;
3X+2Y<=79;   2X+3Y<=79.
```
Thus the combined cap is still 5/8. It is attained for 11/48<=X<=19/48 and Y=5/8−X. Maximizing one seam gives 7/16 and allows only 1/6 on the other.

## Exact bounds

Use row and column bins indexed 0,1,2,3, and divide each into three subbins indexed 0,1,2. A cell has quota 3 and a row or column subbin budget 4 in these units. Every used seam segment reflects one full subbin to another, with type determined by i+j and the subbin indices. Each seam meets seven cells, their union ten, proving the single and combined bounds. A dual certificate for 3X+2Y<=79 uses these nonzero prices:
```
cell C02,C03,C11,C20,C30 : 3 each
cell C12,C21             : 2 each
cell C13,C31             : 1 each
subbin R10,R20,Q10,Q20   : 1 each
```
Here R is a row subbin and Q a column subbin. On each minus seam segment, the sum of its applicable prices is at least 3; on each plus segment it is at least 2. To check directly: minus-only cells C02,C11,C20 all have price 3; minus segments in cells C03,C30 also have price 3; those in C12,C21 use one low row or column subbin and price 2 in the cell. Plus-only cells C13,C31 use both low subbins but only one is priced, and C22 uses both priced subbins; plus middle cells all have cell price at least 2. The total price times budgets is 3·21+4·4=79. Reflect to get the other slope.

## Attaining loads

A record ij:ab:w spends w units on the segment in cell (i,j) mapping row subbin a to column subbin b, with constant density. Below is one primal table for each upper vertex on the side X>=Y. Reflecting supplies the remaining vertices; thinning and mixing supply the polygon.

```
(X,Y)=(21,8)
minus: 02:22:3  03:01:3  11:22:3  12:01:1  12:10:2  20:22:3  21:01:2  21:10:1  30:01:1  30:10:2
plus:  13:00:3  22:00:2  31:00:3

(X,Y)=(19,11)
minus: 02:22:3  03:01:3  11:22:3  12:01:1  12:10:1  20:22:3  21:01:1  21:10:1  30:01:1  30:10:2
plus:  12:12:1  13:00:3  21:12:1  22:00:3  31:00:3
```

Any residual masses complete via the [fixed-grid allocation lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/50469c436877b0d4e2a11b356ebf19b15f4625dd/research/shannon-sum-filtration-seams-with-fixed-grid.md): disintegrate remaining row and column densities per cell in proportion to their remaining quotas and use a product coupling inside each cell. This adds no extra atom. The LP that suggested the vertices is not needed for verification; the bounds and integer loads suffice.
