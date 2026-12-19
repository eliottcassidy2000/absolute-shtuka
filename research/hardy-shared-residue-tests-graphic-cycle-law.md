# Shared rank-one residue tests: the first cycle is the first hidden dependence

[Euler's two-quotient law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0e123e91a57c846ae1ad6f27739915772cd5e78/research/euler-two-projected-reservoirs-joint-rank-law.md) gives pairwise independence when the dual subspaces have zero overlap. For three or more tests, even with every pair of dual lines disjoint, the entire incidence pattern matters. Here is an exact graph model.

Assign to each vertex v the vector of its coordinates in d independent uniform reservoir columns, so its label X_v is independently uniform on Q=q^d colors. An oriented edge uv reads the line x_u−x_v. Give edge e its own b_e private uniform scalar columns, independently. It fails precisely when the endpoint colors match and every private column is zero. Write w_e=q^(-b_e).

The generating function for the whole failure record (one variable z_e per edge) is

    E product_{failed e} z_e
      = sum_{A subset E} Q^{-|V|+k(A)} product_{e in A} ((z_e−1)w_e),

where k(A) counts connected components on all vertices, including isolated vertices. Indeed a set A of simultaneous failures forces labels constant on each of its components, and all of its private scalars zero. Expanding the generating function proves the identity. With z_e=0 and b_e=0 this gives the chromatic polynomial divided by Q^|V|. For general one-dimensional quotient marks, replace |V|−k(A) by the linear rank of the dual covectors for A. Orientation never affects this law; it sees the graphic matroid, not directed cyclic orientation.

Consequences:

- All edge failures are independent on every forest, and every pair is independent on every simple graph. On a triangle, all three succeed with probability 1−3/Q+2/Q² without private columns. The independent model overstates that by Q^(-2)−Q^(-3). In contrast, a three-edge tree has exactly the independent probability. No pairwise overlap statistic distinguishes these two cases.
- In a fixed simple graph with girth g and fixed weights w_e, the difference between actual all-success probability and independent all-success probability starts at degree g−1 in 1/Q, with coefficient (-1)^g times the sum of products of w_e around shortest cycles. To see this, forest terms cancel exactly. A cyclic subset needs rank at least g−1, and if equality holds it must be just a g-cycle: another component or vertex increases rank, and a chord gives a shorter cycle. Thus for b_e=0, K5 has correction −10/Q², K3,3 has +9/Q³, and Petersen has −12/Q⁴. These are genuine different dependence scales with identical pairwise independence. The asymptotics use fixed q and growing d if b_e>0.
- Consequently, the tournament on four vertices under this model has the same entire marked success law whether transitive or cyclic. To distinguish it, use marks other than endpoint differences or a different edge support. Merely selecting the orientation cannot do it.

Replay: for every simple graph on 1 through 4 labeled vertices, Q=2,3,4,5, and every assignment of w_e in {1,1/2}, brute-force colorings and weighted private failures agreed with the expansion in all 3,040 cases. Arbitrary integer Q and abstract edge weights were used for this polynomial check; to realize the exact reservoir model one needs Q=q^d and w_e=q^(-b_e).

This is joint probability for ordinary residue projections. It does not construct a common integral frame or supply Frobenius descent.


## Complete obstruction: projective versus graphic banks

[Riemann's pencil bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ec6cbb557457a064a69585e1adacfcd0d2ab6ce/research/riemann-shared-residue-line-tests-sharp-joint-success-floor.md) is the d=1 case of this minimum-size threshold (without private columns). For d shared columns and ambient dimension n>d, an arbitrary projective bank needs at least (q^(d+1)−1)/(q−1) test lines to exclude every successful draw, and all lines inside a (d+1)-space attain it. To prove the lower bound, take a maximal vector subspace W containing none of the banked lines. If dim W >= n−d, it is possible to choose a map to F_q^d whose kernel is an (n−d)-subspace of W; that draw passes. Otherwise each line in the quotient by W must be hit by some banked line, by maximality. The quotient has dimension at least d+1, giving the bound. In the attaining configuration, every map has a nonzero kernel vector on the (d+1)-space. At q=2, d=2 the threshold is seven, explaining [the Fano computation](https://github.com/eliottcassidy2000/math/blob/959f652e256dfd0e4a44daed1d20090cd628ce23/research/shared-residue-one-dimensional-tests-matroid-law.md).

In contrast, a graphic bank needs at least Q(Q+1)/2 edges for a complete obstruction, and the clique K_(Q+1) attains it. If there is no proper Q-coloring, a minimal induced non-Q-colorable subgraph has minimum degree at least Q (otherwise color after removing the low-degree vertex, then extend). It has at least Q+1 vertices. The degree sum proves the lower bound, and equality forces exactly K_(Q+1) apart from isolates. Thus the binary two-column Fano obstruction uses seven lines; the smallest graphic obstruction needs ten edges, the full K5. This compares incidence restrictions inside the same residue model.
