# With multiple movable columns, even fixed signs need not glue

The [one-column theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e69cc8f6e359a9cd96a8e083b5070bc7624535f0/sources/frozen-anchor-exact-padic-sign-gluing.md) turns exact signed comparison into a linear Smith test. With multiple movable columns, its local-to-global conclusion fails even if each named determinant is fixed to exactly +1, every prime has a solution over Z_p, and there is a real solution. All ambient lattices in the counterexample have rank four, and each retained comparison uses just four columns, including frozen columns.

## An elementary polynomial with no global root

Use
```
f(t)=(t²−13)(t²−17)(t²−221).
```
There is no rational root. For any odd prime outside {13,17}, if either 13 or 17 is a quadratic residue then one of the first two factors has a root by simple Hensel lifting. If both are nonresidues, 221 is a nonzero square mod p and lifts instead. At 13 use 17≡4; at 17 use 13≡8²; at 2 use that 17≡1 mod 8 is a 2-adic square. Over R take sqrt(13). This elementary polynomial is the only source of the obstruction; the following encoding proves each of its local roots corresponds to a full local determinant chart.

## Compile arithmetic into named +1 determinants

Work in rank four over Z, Q, Z_p, or R. Every determinant below can be oriented to have required sign +1. Columns called frozen are chosen once over Z. A primitive linear form L on a single movable column can be imposed as L=1: choose an integral basis of its kernel and orient those three frozen columns so their determinant with the movable column reads L. This works over each base ring by the same expansion. In particular one may pin the fourth coordinate to 1, a different coordinate to an integer c by imposing X_i+(1−c)X_4=1, or impose linear relations among other coordinates by adding X_4.

Two movable columns with last coordinate 1 can have their entries at any fixed slot i≤3 compared by a signed determinant with the two other coordinate axes frozen: that determinant is precisely the difference of the two entries at slot i. Thus an oriented difference of 1 is an allowed test. No determinant is set to zero.

**Wires.** For each scalar v keep two physical columns (v,v,v,1) and (v+1,v+1,v+1,1). Tie the first three coordinates within each by linear-form tests and tie the two columns by a difference of 1 at one slot. A gate slot can be made equal to v by comparing it to the upper wire with difference 1. It can be made equal to v−1 by comparing it to the lower wire with difference 1. To fix v=c use the constant test on the first entry of the upper wire.

**Addition.** Use a column (x,y,z,1), tie its slots to the named wires, and impose x+y−z+X_4=1. This reads z=x+y.

**Multiplication.** Use two columns A=(x,z−1,0,1) and B=(1,y,0,1), tied to the named wires as above. With e3,e4 frozen, use det(A,B,e3,e4)=1. Its value is xy−(z−1), so it reads z=xy.

These constraints are exact in both directions: an arithmetic assignment gives every column entry, and the determinant relations recover the same assignment at every use of a wire. Frozen copies may have distinct labels even when the vectors coincide; allocate separate labels per test if needed to avoid duplicate retained subsets. The only linear-relational data pinned are literal integer columns and exact determinant signs.

Compute f by squaring, three additions with fixed negative constants, and two multiplications; impose output zero. If a common integral (or rational) comparison existed, the input wire would be a root of f in that ring. For every Z_p and for R the displayed roots instead give all comparisons with exactly the same prescribed +1 signs. One may additionally prescribe a common chart modulo any particular M: for each prime power dividing M, take the reduction of a local solution and combine those reductions entry-by-entry by CRT. The constructed chart then has compatible exact local completions at every prime, but still no global one.

## Interpretation

This is a finite arithmetic circuit inside the frozen-unit comparison model. Retaining a sign vector settles the linear one-movable-column problem, but signed local comparisons with several moving columns can couple the entries through products. A source-faithful construction must therefore supply a structural restriction excluding these circuits, or a genuinely nonlinear gluing mechanism. The example does not claim that the source's own auxiliary sections admit the gadget.
