# Rank-one repair after mixing: common independent supports

The coordinate [matching repair theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7172e340b11e665eb21caac26e805f7a75e3d59f/research/hadamard-shared-gluing-joint-edit-matching-budget.md) survives arbitrary linear row and column maps in the following form. Matchings are replaced by sets independent in two vector families.

Let switch $e$ add a rank-one matrix $z_e u_{te}v_{te}^{\mathsf T}$ to test $t$ (the vectors may depend on the test). Every test asks for a lower bound on rank. If a given subset of switches passes all tests, it has a passing subset partitionable into sets $S_t$, one per test, such that the $u$ vectors of $S_t$ are independent in test $t$, and the $v$ vectors of $S_t$ are independently also independent. In fact both independence tests may be performed after restricting to the rows and columns of one witnessing minor per test. In particular $|S_t|$ is at most that minor's size. Nonnegative edit costs allow the same conclusion for a cheapest joint repair.

**Proof.** Restrict to the switches in the given successful setting and choose one nonzero minor from each test there. For a square minor with baseline $M$ and restricted vectors, write its mixed input as
$$
M+\sum_e z_e u_ev_e^{\mathsf T}
=[M\ \ U]\begin{bmatrix}I\\ ZV^{\mathsf T}\end{bmatrix}.
$$
Here $U,V$ have columns $u_e,v_e$, and $Z$ is diagonal. By Cauchy–Binet, each determinant is affine in each separate switch and a monomial indexed by $S$ can occur only if the $u_e$ for $e\in S$ are linearly independent. The column determinant on the right in the same expansion similarly requires independence of the $v_e$ in $S$. Multiply the witness determinants and reduce $z_e^2=z_e$. The resulting polynomial represents a nonzero function on the Boolean cube, since the given successful setting makes it nonzero. Every surviving monomial support is a union of common independent sets from the individual factors. Boolean subset inversion applied to any nonzero coefficient gives a subset of its support where the product is nonzero. Assign each retained switch to one test whose set contains it; taking subsets preserves both independences. This works in every field characteristic.

For a literal matrix edit the two vectors are the coordinate row and column vectors, recovering matchings. For a physical edit followed by arbitrary left and right linear maps they become their respective images; identical or linearly dependent directions then limit the possible retained edits even if the physical rows and columns are different. This extension also applies to two marked projections of one residue reservoir. It only asserts a local repair support bound, not joint lift existence or arithmetic descent.
