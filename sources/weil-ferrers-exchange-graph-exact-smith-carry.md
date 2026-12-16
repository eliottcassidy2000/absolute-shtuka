# A Ferrers carry exchange graph has exact prime-power Smith loss

The [marked Ferrers bank](https://github.com/eliottcassidy2000/absolute-shtuka/commit/03d94859d0ad4f32e9f67a1078bb10d6a328f0c8) tells when a selection can realize the primitive coefficient. The [coefficient-height computation](https://github.com/eliottcassidy2000/absolute-shtuka/commit/a3fab79529eeeb63dafbdc2ec50e44d7e9397665) optimizes a lift. A different question is whether prescribed pairwise moves can connect two lifts of the **same** coefficient. Rational connectivity is not sufficient.

## The exchange theorem

Let pairwise coprime integers n_i>1 label the coordinates, M=product n_i. The bank consists of distinct marked subsets F, with coefficient a_F=M/product_(i in F) n_i. Assume every label occurs, so the row a is primitive. Let G be a connected graph on the bank (one vertex per marked monomial). For an exchange FG put the primitive row-zero move
```
(a_G/gcd(a_F,a_G)) e_F − (a_F/gcd(a_F,a_G)) e_G .
```
Here the subscripts F,G denote vertices in the exchange graph. Let L be the lattice they generate, K the integral kernel of the coefficient row, and c_i the number of components of the induced graph on U_i={F:i in F}. Then, as a finite abelian group,
```
K/L ≅ direct_sum_i (Z/n_i Z)^(c_i−1).
```
In particular **every** integral lift of a fixed coefficient is connected by the allowed moves exactly when every local induced graph is connected. This is stronger than connectivity of G and stronger than coverage of the labels by the bank.

### Proof

Localize at a prime p dividing n_i and write e=v_p(n_i). All vertex coefficient valuations are either zero on U=U_i or e on V, its complement. Scale vertex basis vectors by p-adic units and exchange generators by p-adic units. This gives the normalized coefficient row with entries 1 on U and p^e on V and moves of three forms: e_u−e_v inside either shore, and p^e e_u−e_v across shores oriented from U to V. This follows directly by dividing the pair relation by the smaller power of p; units do not alter its lattice over Z_p.

Contract connected components within each shore using the first kind of move. After contraction each V component touches U since the graph was connected. Use one cross move per V component to eliminate its generator; it identifies that generator with p^e times its adopted U component. Every other cross move then imposes p^e times a difference of two U generators. The reduced graph on U components is connected, because every original path projects through the eliminated V components. So the reduced cokernel is one free copy of Z_p and exactly c_i−1 copies of Z_p/(p^e). The coefficient map sends each surviving U generator to 1. Its kernel is the torsion, proving the asserted local invariant. At p not dividing M every coefficient is a unit, giving the ordinary incidence matrix of a connected graph and no torsion. The Chinese remainder theorem assembles the invariant above.

## Pair banks: sharp number of exchange links

If each F is a distinct pair of labels, draw the bank as a simple graph H on the m labels with h selected edges and no isolated vertices. If H has b connected components, the cheapest saturated exchange graph uses exactly
```
2h − m + b − 1
```
links. For each label i, its incident bank edges must be connected inside U_i, costing at least deg_H(i)−1 links. Any pair of distinct bank edges shares at most one label, so these costs cannot double-count any link. Every connected component of H also needs joining to the rest, costing at least b−1 links disjoint from those requirements. Conversely choose a tree connecting the bank edges incident to each label, then a tree of bridges between the b components. This meets every induced connectivity test. The argument prices legal exchange links, not coefficient magnitude or number of erasures.

For the five-label pentagon bank, the exchange graph is another pentagon. A spanning path has full rational rank and all five local prime labels still have unit monomials. But the absent exchange link disconnects the unit pair of exactly one label i, and the integral exchange quotient is exactly Z/n_i Z. Adding a nonadjacent chord instead might restore a redundant rational route but cannot reconnect that induced pair. As a small witness with labels (3,5,7,11,13), remove the link joining the two selected pairs that meet at 13, and order the bank pairs cyclically (3,5),(5,7),(7,11),(11,13),(13,3). The coefficient row is (1001,429,195,105,385); use exchange edges (0,1),(1,2),(2,3),(4,0). The maximal-minor gcd is 13, verified below.

Three archive distinctions: [matched Ferrers residue cuts](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/ferrers-residue-crt-splits-matched-cuts.md) identify the induced local carrier; [signed address Smith loss](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/ferrers-signed-address-smith-loss.md) distinguishes rational rank from integral recoverability; [norm-invisible marked switches](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/norm-invisible-ferrers-switches-and-integral-duals.md) motivate measuring the actual zero-response motion space. This is an exact carry-model invariant, not a bound for the released Lean size predicate or a construction of the absolute shtuka.

```js
const a=[1001n,429n,195n,105n,385n],E=[[0,1],[1,2],[2,3],[4,0]];
const gcd=(x,y)=>y?gcd(y,x%y):x<0n?-x:x;
const det=A=>A.length===0?1n:A[0].reduce((s,a,j)=>s+(j%2?-1n:1n)*a*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
const X=a.map((_,i)=>E.map(([u,v])=>i===u?a[v]/gcd(a[u],a[v]):i===v?-a[u]/gcd(a[u],a[v]):0n));
if(a.reduce(gcd)!==1n||
   a.map((_,i)=>det(X.filter((_,j)=>i!==j))).reduce(gcd)!==13n)
 throw Error('pentagon cutoff');
```
