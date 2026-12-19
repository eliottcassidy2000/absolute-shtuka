# Sharp joint success floors for shared rank-one residue tests

In the [shared block model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c9545272e5b5bafea0eb8c77ce4ba7a8eae0246/research/cauchy-shared-source-fixed-residue-rank-law.md), take a common uniform functional on an r-dimensional space over F_q and k distinct kernel lines. Simultaneous success means its evaluation is nonzero on all k lines. Distinct lines make every pair of evaluations independent. There are nevertheless two different sharp floors for joint success:

* Among all configurations with r≥2 and 2≤k≤q+1, the minimum is **(q−1)(q+1−k)/q²**. A pencil, meaning all test lines in one two-dimensional space, attains it. For k≥3 these are the only equality configurations.
* If the test lines span at least three dimensions, for 3≤k≤q+2 the minimum is **(q−1)²(q+2−k)/q³**. This is attained by k−1 lines in a pencil and one outside.

In particular, q+1 is the minimum number of pairwise-independent tests that can make joint success impossible. If no pencil contains all tests, q+2 is the minimum. These are within-one-layer facts and not Frobenius gluing.

## Proof

A failed test is a hyperplane H_i in the dual space. Two distinct H_i intersect in q^(r−2) points. Starting with H_1, each new hyperplane contributes at most q^(r−1)−q^(r−2) points to the union, giving the first floor. A pencil has the same codimension-two intersection for every pair, so it attains the bound. For any non-pencil choose three independent test lines as the first three. H_3 intersects H_1 and H_2 in distinct hyperplanes of H_3, so its extra contribution is smaller by q^(r−2)−q^(r−3). This already proves strictness for the first floor.

More generally, each subsequent H_j meets the union of the first three in at least two distinct hyperplanes of H_j. Otherwise all three original normals would lie in the two-dimensional span of the normal of H_j and a lift of the one common restriction. Therefore from H_3 onward each step contributes at most q^(r−1)−2q^(r−2)+q^(r−3). Subtracting that union bound from q^r gives the second floor. For a pencil of k−1 lines with one external line, the external evaluation is independent of all pencil evaluations. Multiplying the pencil success fraction by (1−1/q) gives the stated equality case, including k=q+2.

## Example and relation to other reads

At q=2, three distinct lines in a pencil have success zero; three independent lines have success 1/8. At q=3, four non-pencil tests have success at least 4/27, even though four on a pencil can make success impossible. Five non-pencil tests can make it impossible by starting with the complete four-line pencil and adding one external test.

The [two projected reservoir law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0e123e91a57c846ae1ad6f27739915772cd5e78/research/euler-two-projected-reservoirs-joint-rank-law.md) explains why pairwise data cannot see this incidence. The [independent random-frame layers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cb67e7dcea6088d110fbd31c3feb31604352840/research/riemann-fixed-residue-frame-exact-gluing-probability.md) are a distinct experiment. The common lesson with [Ferrers hole witnesses](https://github.com/eliottcassidy2000/math/blob/a4105c31a571cff4d7689d527ddbee10c4821418/research/riemann-gilbreath-ferrers-two-hole-obstruction.md) is to preserve the actual incidence rather than marginalizing over named positions.
