# Project 04 local transport: exact trace budgets across a ramified chart

After replacing a positive coordinate by one downstairs, [base inclusion sees only ceil(N/e) digits of a base coordinate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ebba397f07c378101f63e4e48cb660282d911c1e/sources/heraclitus_project04_valuation_coordinate_finite_degree_and_jet_restriction.md). The opposite operation, reading an upstairs residue by scalar traces downstairs, has a **different** loss: the exponent of the different. Here is the exact precision and fault budget for one finite local model. It does not assert that these trace reports appear in the Lean comparison.

Let S/R be the integral rings of a finite separable extension of complete discretely valued fields, with uniformizers Π,π, ramification e, residue degree f, and different Π^δ S. The unknown is x∈S; a report may choose any fixed y∈S and read Tr(xy) modulo π^N. The target is x mod Π^M, M≥1.

* Some bank can read the target **iff eN≥M+δ**.
* When this holds, the sharp number of clean scalar reports is **k=f·min(e,M)**.
* For a fixed bank correcting t arbitrary wrong reports and h flagged erasures, the lower bound is **k+2t+h**. This is attained whenever the base residue field has at least k+2t+h elements. The residue-field restriction is for the exhibited Vandermonde construction; no converse for smaller residue fields is claimed.

## Precision and the sharp number of clean reads

Use the trace-dual description of the inverse different:
```
S^∨ = {v : Tr(vS) ⊆ R} = Π^(−δ) S.
```
The kernel of **all** integral trace tests modulo π^N is S∩π^N S^∨, hence Π^max(0,eN−δ)S. This gives the precision bound and its absolute obstruction even with unlimited reads. In particular a member of Π^(eN−δ)S is invisible independently of residue degree if the exponent is positive. The different, not just the inclusion ramification index, must be kept.

Assume the precision bound. Tests which factor exactly through the target can be taken in J=Π^(eN−δ−M)S: indeed Tr(yΠ^M S)⊆π^N R iff y∈J. These tests identify the target because the common annihilator of J on S is Π^M S, by applying the same dual formula after dividing by a generator of J. Their independent choices form the quotient J/Π^(eN−δ)S, isomorphic as an R-module to S/Π^M S. It needs k generators: modulo π, its dimension over the residue field of R is f·min(e,M). Lift such a generator set to k tests.

For any successful bank, even if its individual reports retain irrelevant higher digits, the target module is a quotient of the image of the report map. Any R-submodule of (R/π^N)^b needs at most b generators (lift to the inverse-image lattice in R^b). Thus a b-report bank cannot surject onto the target unless b≥k.

## Fault correction

If two targets differ, their entire report vectors must differ in at least 2t+h+1 positions: otherwise erase h disagreements or as many as exist, and split the others between the two error patterns. Consequently deletion of any 2t+h entries of a successful bank leaves a clean bank, giving the lower bound. To attain it, take the k basis tests above and report their Vandermonde combinations at k+2t+h nodes with distinct residues in R. Any k rows have unit determinant, so any k uncorrupted reports determine precisely the original target. The same argument gives the required cross-target distance even if the alphabet is a ring rather than a field.

## Tame cubic replay

Take R=Z₇ and Π³=7. In the basis 1,Π,Π² the trace Gram has entries 3 at (0,0), 21 at (1,2),(2,1), and zero elsewhere. This gives δ=2 directly: the inverse trace lattice is Π^(−2)S. For x=a+bΠ+cΠ², M=4 requires a mod 49 and b,c mod 7. Precision N=2 is necessary and sufficient. Use the six reports Tr(x·(1+jΠ+j²Π²)) mod 49, j=0,…,5, to correct one error and one erasure. They have exact cross-target distance four. An exhaustive check over the 2,400 nonzero target differences is:
```js
let min=6;
for(let a=0;a<49;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)if(a||b||c){
 let w=0;
 for(let j=0;j<6;j++)w+=Number((3*a+21*c*j+21*b*j*j)%49!==0);
 min=Math.min(min,w);
}
if(min!==4)throw Error(min);
```

The distinction is related to the [same-length-but-different-action pencil example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01c4202c3b7130c639d4042389980f87ee2d73ea/sources/project04-marked-pencil-exact-two-grade-smith-thickness.md): the restriction clock and the trace clock are different observables even when they refer to the same marked chart.
