# Nested primary clocks have an exact weighted radius rule

This is the inverse question to the [primary-anchor comparison graph](https://github.com/eliottcassidy2000/math/commit/7e5914e30fff32254ebfc922fe936882c69b83fb). The [coprime rank-two construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7c07cacd1cd0b1f5cb01e37ee043c3d7c61ba1f4/sources/witt-clock-arbitrary-weighted-pair-radii-rank-two.md) realizes every table with disjoint overlaps. The opposite case, all coefficient orders powers of one prime ell, imposes an exact path rule. This note does not assume such a comparison chart appears in Lean.

Assign positive exponents e_i to the clocks (order ell^e_i) and proposed pairwise repair radii w_ij in {0,1,...,infinity}. For each precision k>=1 form G_k with edge ij iff w_ij>=k. Put V_d={i : e_i>=d}.

**Criterion.** For every pair i,j put d=min(e_i,e_j). If i and j are connected in the induced graph G_k[V_d], then ij must itself be an edge of G_k. This condition is necessary for exact nested clocks with those radii. It is sufficient over an unramified Witt field with residue size of the common fixed ring at least the number of clocks. Sufficiency uses exact rank-two determinant-one clocks with the same marked first column.

**Necessity.** For nested coefficient subgroups, the two reduced clocks descend together iff their restrictions to the smaller group agree. One direction follows by comparing pure powers in a common frame. Conversely the larger clock supplies the action and the smaller restriction is already that action. Along a path in G_k[V_d] every successive pair agrees on the same order-ell^d subgroup, so the restrictions agree between its endpoints. With max(e_i)=A there is one nested coefficient group H_d at each d=1,...,A. A trivial coefficient clock of order one, if included, is necessarily identity and has infinite radius with all others.

**Sufficiency and sparse realization.** Let R0=R^(H_A) with |R0/p|>=number of clocks (e.g. take total unramified degree f ell^A with p^f large enough). Choose an R0-module splitting of the nested fixed-ring flag
```
R^(H_d) = W_(d+1) plus ... plus W_A plus R0
R = W_1 plus ... plus W_A plus R0 .
```
Each W_d is nonzero. The splitting exists because each inclusion of fixed rings has saturated image over R0: if p times an element is fixed, the element is fixed. Freeze one basis vector in each W_d.

At digit k, in W_d give a different residue label to each connected component of G_k[V_d], and give this label to each clock in that component. Clocks outside V_d may use any label for this digit and layer; they do not read it in a pair with overlap at most their order. Lift labels in R0, and sum their chosen basis-vector multiples at weights p^(k-1) to make a_i in R. Only finitely many digits need nonzero choices: after the last finite radius has failed, set later labels to zero. Use shears B_i=I+a_i E_12 and clocks T_i=B_i tau_i B_i^(-1), where tau_i generates H_(e_i). Each clock has exact finite order, determinant one and fixes the first coordinate vector.

For pair i,j with smaller exponent d, the common restriction mod p^k agrees iff a_i-a_j lies in R^(H_d) mod p^k. The invariants of the truncated unramified ring really are the truncations of the fixed ring, by finite étale descent. In the chosen basis the condition tests precisely the W_1,...,W_d coordinates through digit k. If w_ij>=k the edge joins both clocks in every earlier graph and every relevant layer, so all these digits match. At the first failing digit k=w_ij+1, the path condition puts i,j in different components of G_k[V_d]; their W_d labels differ. Thus the constructed radius is exactly w_ij, including infinity. The digit choices do not interfere: comparison uses the first differing label in an R0-coordinate.

When all e_i are equal, the condition is exactly that every G_k is a union of cliques, i.e. the usual ultrametric similarity law. With a proper nested inclusion it is weaker: a small clock can be compatible with two large clocks that fail against each other. For three clocks e_1<=e_2<=e_3 it requires both w_12>=min(w_13,w_23) and w_13>=min(w_12,w_23), but imposes no third inequality. The same family of physical rank-two shears gives both the constraint and every allowed table. This is a local comparison dictionary, not a reconstruction of the absolute-shtuka frame.
