# Exact rank-two Project 04 menu size from the projective precision tree

For original [M93769.w807418, lines 123–131](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M93769.lean#L123-L131), the field argument applies all base-linear functionals to a polynomial's coefficients. This note concerns the independently reconstructed [integral comparison](https://github.com/eliottcassidy2000/math/blob/0c2d57832aefdadeabe5cb0a4872fb078615b958/research/project04-smith-degree-banks.md), not a new Lean build or an identification of a global shtuka. It quantifies the [same-residue obstruction](https://github.com/eliottcassidy2000/math/blob/50a1002da2e99d7559698bdec9317bf15de5b643/research/project04-rank-two-fixed-bank-unbounded-at-one-residue-line.md) at a fixed maximum precision.

Let R be a DVR with uniformizer π and finite residue field of size q. The full read matrix B has two columns and is injective modulo π. At each precision k≤K one may select two stored **numerical read vectors**, but not form new linear combinations before applying the degree test. The pair should attain the simultaneous sharp degree profile of the two-generator output module.

**The exact worst-case fixed menu size, over such B, is**
```
max(2, min(K, floor(((q−1)K + q + 1)/q))).
```
More precisely, the required disjoint precision cylinders are the leaves of a rooted projective residue tree using at most K edges; **every finite antichain of cylinders is realizable at the precision equal to the number of edges in its prefix tree**, and not at lower precision. Thus the cost is a rooted-tree size, not merely the number of residue directions. If all demanded cylinders are in the same first-level direction, the sharp maximum number of demanded lifts is floor(((q−1)K+1)/q); a second residue direction must also be stocked.

## From Smith stages to a tree

For the rows strictly above a degree cutoff, write their lattice L in Smith form
```
L = π^a R l + π^b R m,    a≤b,
```
with infinite exponents allowed and l,m a unimodular basis of row functionals. When a<k≤b, exactly one of the two optimal equations must have degree at most the cutoff. Its primitive input x has to satisfy l(x)=0 mod π^(k−a). The possible projective inputs form one cylinder at depth k−a in the tree of P¹(R/π^h). When k≤a both equations already satisfy the cutoff; when b<k neither primitive equation can. For a fixed k the one-equation cylinders are nested, since deleting high rows only relaxes constraints. Keep only the tightest one. A bank fulfills the whole degree profile exactly if it supplies a representative of the tightest cylinder and another whose reduction is not collinear. Thus after removing cylinders that contain others, the optimum is one read per remaining cylinder, plus one external read if all lie in the same first-level branch; the empty list needs two independent reads.

Index the inclusion-minimal cylinders in order of their witnessing precisions k_i. Their chosen high-row lattices L_i decrease with i. To see this, as a degree cutoff rises both Smith exponents are nondecreasing: a is the lowest coordinate valuation in the row lattice, and b is the maximum, over primitive columns x, of the valuation of the ideal L(x). The first cutoff with b≥k is the tightest relevant one if a<k; if not, there is no one-equation test at that precision. Hence those first cutoffs advance monotonically.

Write a_i for the lower exponent and d_i=k_i−a_i for the depth of cylinder i. Let t_i be the common prefix length of consecutive leaves i,i+1; equivalently it is the valuation of det(l_i,l_(i+1)) for their primitive normals, truncated only if the cylinders are not disjoint. Here t_i<min(d_i,d_(i+1)). Since π^(a_(i+1))l_(i+1) lies in L_i, its component transverse to l_i is divisible by π^(b_i). Therefore
```
a_(i+1)+t_i ≥ b_i ≥ k_i,
k_(i+1)−k_i ≥ d_(i+1)−t_i.
```
Also k_1≥d_1. The path visiting these leaves starts at the root, travels up to the common ancestor between leaves, then down to the next leaf. Its downward steps total d_1+Σ(d_(i+1)−t_i). It visits every edge of the prefix tree, so that tree has at most K edges.

## Realizing every tree at its edge count

Choose the leaf cylinders in depth-first order, with primitive lift normals l_i. Put k_1=d_1, a_1=0, and set
```
k_(i+1)=k_i+d_(i+1)−t_i,
a_(i+1)=k_i−t_i.
```
Set the constant and linear coefficient rows to the two coordinate functionals. At successive higher degrees put π^(a_i) l_i. These are coefficients of a polynomial over the split free algebra R×R, so there is no unproved existence step. The auxiliary lattices π^(a_i)R l_i + π^(k_i)R² are nested: the next primary row belongs to the previous lattice by the determinant valuation t_i, and the precision ideal only shrinks. Thus higher rows impose no extra condition at step k_i. In fact the suffix starting at i has exact Smith exponents a_i,k_i when i is not final: all its rows lie in the auxiliary lattice, and the determinant of its first two rows has valuation a_i+k_i. The final suffix has rank one. It follows that no other cutoff below k_last produces a smaller cylinder. Depth-first traversal charges each downward edge once, so k_last equals the tree's edge count. If the given precision cap is larger, shift all a_i,k_i by the difference; the two initial coordinate rows stay unchanged.

## Counting and replay

A tree with L≥2 leaves and I internal vertices has L+I−1 edges. The root has capacity q+1 and every other internal vertex capacity q, hence L≤(q−1)I+2. The minimum edge budget for L leaves is L−1+max(1,ceil((L−2)/(q−1))). It is attained by starting with at most q+1 root children and expanding one leaf at a time, with a partial last expansion if necessary. When all L leaves occupy one root branch, the minimum edge count is L+ceil((L−1)/(q−1)); the extra bank element outside that branch makes menu size L+1. For L≥2 this is exactly the unrestricted tree cost for L+1 leaves, so that special case cannot exceed the claimed maximum. One leaf always needs two reads. These counts give both boxed formulas.

At q=2 and K=5 the optimum can require four reads. The split polynomial read
```
a+bX+aX²+2(a−2b)X³+8(a−b)X⁴+16bX⁵
```
requests in turn a=0 mod 4, a=2b mod 4, a=b mod 2, and b=0 mod 2, at k=2,3,4,5 with respective cutoffs 1,2,3,4. Their prefix tree has exactly five edges. Here is an exhaustive calculation on P¹(Z/32), without assuming a Smith decomposition.

```js
const mods=32,V=[];
for(let a=0;a<mods;a++)V.push([a,1]);
for(let b=0;b<mods;b+=2)V.push([1,b]);
const rows=[[1,0],[0,1],[1,0],[2,-4],[8,-8],[0,16]],D=[];
for(let k=1;k<=5;k++)for(let s=0;s<rows.length;s++){
 const J=V.flatMap(([x,y],i)=>rows.slice(s+1).every(([a,b])=>(a*x+b*y)%2**k===0)?[i]:[]);
 const classes=new Set(J.map(i=>String(V[i].map(v=>v%2))));
 if(classes.size===1)D.push(new Set(J));
}
const L=D.filter((S,i)=>!D.some(T=>T.size<S.size&&[...T].every(x=>S.has(x)))
 &&!D.slice(0,i).some(T=>T.size===S.size&&[...T].every(x=>S.has(x))));
const labels=L.map(S=>[...S].map(i=>V[i]));
const match=(x,y)=>labels.filter(L=>L.some(([a,b])=>a===x&&b===y)).length;
if(L.length!==4||![[0,1],[2,1],[1,1],[1,0]].every(([a,b])=>match(a,b)===1))
 throw Error('four separate low-read disks');
console.log(L.map(S=>S.size));
```

The transfer to future arithmetic comparisons is conditional on using the very same coefficient register and allowing selection of numerical reads from a fixed bank. Ordinary linear recombination of two retained coordinates avoids the menu obstruction; it changes the observation model. Compare the archived [marked-lattice projective dual](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/defect-projections-and-projective-dual.md), which tracks the direction for a single cyclic loss rather than ordering degree cutoffs across many precisions.
