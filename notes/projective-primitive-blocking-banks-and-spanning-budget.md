# A projective plane is a sharp local veto core for elementary gluing

Use the [marked overlattice model](global-primitive-frames-overlattice-height-and-rank-three-threshold.md). At a bad prime p, restrict to the elementary local type in which H_p is a d-dimensional subspace of the p-torsion F_p^r. A named primitive vector vetoes H_p precisely if its projective point is contained in H_p. A *blocking bank* meets every such H_p. A bank coming from **all** generating columns spans F_p^r, because the named columns generate L. Thus there are two different exact budgets:

- A veto subbank needs at least (p^(r−d+1)−1)/(p−1) different points. At equality it is the full projectivization of an (r−d+1)-dimensional vector subspace.
- A **spanning** veto bank needs exactly that many points plus d−1. The bound is attained by adjoining d−1 independent complementary directions to the projective subspace.

Proof of the first bound: for d=1 every point is required. Otherwise project from a point x outside the bank. Every (d−1)-subspace of the quotient lifts to a d-subspace through x, which is blocked at a point other than x. The projected bank therefore satisfies the same bound by induction in dimension r−1. The indicated subspace attains it by the dimension formula. At equality the projection must be injective on the marks from every outside x. If the line of two marked points had an unmarked point x, projection at x would identify them. Thus the bank is closed under whole projective lines, hence a projective subspace.

Proof of the spanning bound: if the bank is proper but spans, some line of two marks must contain an unmarked point x (otherwise the same closure argument would make the bank the full space). Project at this x. The bank loses at least one point by collision and still spans the quotient. Inductively its projection has at least the projective bound plus d−2 points. Add the one counted collision. The full bank trivially meets the bound, and the stated construction attains it.

**Projective-plane sector.** For r−d=2 the veto core is exactly p²+p+1, not because every forbidden-count phenomenon has projective size, but because a d-dimensional repair first meets a three-dimensional vector core by the dimension formula. In rank 4 with d=2 a projective plane blocks all elementary candidates; the full marked generating bank needs one more direction. For p=2 there are 35 candidate two-spaces, exactly 15 minimal seven-point cores (all non-spanning), and 120 spanning blockers of size eight, all verified by the exhaustive replay below. At odd p use the plane plus a basis direction outside it.

These records are realizable by actual primitive integral columns: choose a basis of L with determinant p^d in the ambient determinant-one volume units, choose primitive integral representatives of projective points (normalize one coordinate to 1 before lifting), and include the basis directions, which are already in the extremizing bank. Their marked order-p classes are the exact projective points. If cyclic or other non-elementary local quotients are allowed, they are different candidates and are not ruled out by this count. The identity therefore gives a literal projective-plane bound for a specific cross-prime gluing gate, not a restriction on tournament Hamiltonian-path totals.

```js
const lines=new Set();
for(let a=1;a<16;a++)for(let b=a+1;b<16;b++)
 lines.add((1<<(a-1))|(1<<(b-1))|(1<<((a^b)-1)));
const counts={};
function pop(x){let c=0;for(;x;x&=x-1)c++;return c}
for(let m=0;m<32768;m++){
 if([...lines].some(l=>!(m&l)))continue;
 const r=counts[pop(m)]??=[0,0];r[0]++;
 const span=new Set([0]);
 for(let x=1;x<16;x++)if(m&(1<<(x-1)))for(const v of [...span])span.add(v^x);
 r[1]+=Number(span.size===16);
}
if(lines.size!==35||JSON.stringify(counts[7])!=="[15,0]"||
 JSON.stringify(counts[8])!=="[120,120]"||Object.keys(counts)[0]!=="7")throw Error("budget");
```
