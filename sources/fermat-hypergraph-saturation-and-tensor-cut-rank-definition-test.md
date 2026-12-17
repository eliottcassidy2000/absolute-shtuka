# Hypergraph saturation as a finite arithmetic tensor test, not the missing absolute shtuka

## Source boundary: what can actually be located

Peter Scholze's [MathOverflow answer, update of 14 December](https://mathoverflow.net/questions/518553/would-a-shtuka-over-operatornamespec-bbb-z-prove-effective-results-in-numbe/519575#519575) reports that Alpöge told him the shtuka definition itself was absent from the published Lean. Scholze also distinguishes the key definition that enabled the claims from the possibly different definition of shtukas. Thus the original definition is not identified by the published evidence. The [MIT verification ledger](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) checks the released statements; it does not settle their interpretation.

The leading reconstruction is [Ulam.ai, Definition 5.3 and §18 concordance](https://www.ulam.ai/archive/shtukas-over-spec-z.pdf): original v746865 / M32461 together with w347031 / M69616. In the [pinned reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/Auxiliary/G/GlobalArithmeticModelStructure.lean#L31-L60), v746865 is ArithmeticModel. The corresponding [FrobeniusInvariantReductionDim](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/ZeroEstimates/F/FieldReductionBasics.lean) tests all finite matrices and marked reductions, not only pairwise ranks. The model includes an equivariant real-rank lattice, filtrations with disjoint product and generated density, one lattice specialization per prime, and reductions whose image defects are bounded by local index costs. Particularly important is the field matrixCondition: one transport assignment bounds the log-prime weighted losses of successive named joins by its entropy. That is an actual source requirement. The identification of the reconstructed data with the unpublished geometric object is not a theorem. The construction below models a finite part of the loss calculus, not the Gaussian laws or the entropy inequality.

## 1. Every weighted hypergraph has a primitive marked lattice realization

Let H be any finite hypergraph on V with edges E of cardinality at least two. Attach an integer m_E≥2 to every edge. For E={i_1,...,i_r} make an independent block Z^r, with marked columns
```
u_1=e_1, ..., u_(r−1)=e_(r−1),
u_r=e_1+...+e_(r−1)+m_E e_r.
```
Each column belongs to the corresponding named vertex. Pad isolated vertices with private unit vectors if desired. In the ambient lattice L, U_i is the span over Z of its marked columns in all incident blocks; each U_i is primitive. For S⊆V put B_S=Σ_(i∈S) U_i and Sat(B_S)=(B_S⊗Q)∩L.

**Theorem.**
```
Sat(B_S)/B_S ≅ ⊕_(E⊆S) Z/m_E.
λ_p(S) := length_Zp(Sat(B_S)/B_S)_p = Σ_(E⊆S) v_p(m_E).
rank_Q B_S − rank_Fp(image B_S) = #{E⊆S : p divides m_E}.
Σ_p λ_p(S) log p = Σ_(E⊆S) log m_E.
```
All rational marked spans, and the images of their ambient saturated lattices in characteristic p, descend to F_p. Their ranks under coefficientwise Frobenius twists are invariant. This is a finite linear-algebra shadow of the reduction tests, not a solution of the global model.

Proof: the full block has determinant m_E and a unit (r−1)-minor, so its only nontrivial Smith factor is m_E. Every proper subset of columns has a maximal minor ±1. If it excludes the final column this is immediate; otherwise choose the rows of the retained unit columns and one unused row j<r. The entry of the final column in row j is 1. Distinct blocks are a direct sum; the quotient, local length and mod-p rank formula follow. The last equality is prime factorization.

The zero-defect sets are exactly the independence complex of H, and all Möbius coefficients of λ_p are nonnegative and supported on the named hyperedges. Arbitrary higher-arity prime-labelled defects occur with isolated lower-order faces completely primitive. E.g. m_E=127 gives an exact single local loss of order 127 at the chosen arity while every proper marked subface is saturated.

Conversely the nonnegative integer multivariate Möbius law is *only* a subclass of lattice models. Here is a small counterexample: in Z³, use v1=e1, v2=e1+p e2, v3=e1+p e3. All singletons are primitive, each pair has index p, the triple index p². Its third Möbius coefficient is 2−3=−1. Thus positive weighted hyperedges do not even model every finite prime loss; a general object must carry a signed interaction law or the actual linear maps. This corresponds to the difference between a hypergraph of minimal nonfaces and the joint rank/polymatroid.

## 2. The exact incremental product formula (ordering independent)

For any family with rational spans in direct sum (including this model), let L_S=Sat(B_S). If i∉S then L_S and U_i have independent rational span. The inclusion of B_S in L_S induces a finite quotient injection
```
L_S/B_S → L_(S+i)/B_(S+i)
```
whose cokernel is L_(S+i)/(L_S+U_i). Indeed L_S∩(B_S+U_i)=B_S, and the image is (L_S+U_i)/B_(S+i). Consequently each insertion charges the difference λ_p(S+i)−λ_p(S). In the edge-block realization this equals exactly the weights of edges completed by that insertion, regardless of order chosen. The weighted total charges the same integer determinant. This is a concrete finite analogue of the source's successive-join local defects. It does not show the source transport entropy bound, since its transport assignment, normalized rank, and complete generated class are additional requirements.

## 3. Tensor geometry: every bipartition rank is insufficient, even for three legs

Give the same edge E a GHZ tensor of bond dimension m_E, i.e. sum over c=1,...,m_E of ⊗_(v∈E) e_c on that edge's legs. Take the tensor product of edge tensors and group all incident legs at each vertex. The flattening across S|V\S has rank
```
R(S)= ∏_(E meets both shores) m_E.
log R(S) = λ(S_total) − λ(S) − λ(V\S)
```
with λ(S)=Σ_(E⊆S)log m_E. For each split edge, the matrix is an identity of rank m_E on the matched coordinates; a nonsplit edge contributes a rank-one outer factor. Product ranks multiply. Thus arithmetic saturation is a *contained-face* charge and cut flattening is its symmetrized difference.

A sharp three-leg separation: compare one triple of bond m² with the triangle of three pair bonds m. Each physical leg has dimension m². Every nontrivial bipartition has rank m² on both tensors, so every average of log flattening ranks over separating lines agrees at any placement. Nevertheless the two tensors are not isomorphic under invertible linear maps on the three legs.

Indeed the triple tensor is GHZ(m²): the first-leg contraction space consists of diagonal matrices and contains rank-one matrices. The triangle tensor is
```
Σ_(a,b,c=1..m) e_(a,b) ⊗ e_(b,c) ⊗ e_(c,a).
```
Contraction on the first leg with coefficients A_ab gives a matrix, which after row/column reindexing is m copies of A (or its transpose) on a block diagonal; every nonzero slice has rank at least m. Existence of a rank-one slice is an invariant under invertible changes of all three legs. This proof works in every characteristic. The second tensor is the matrix multiplication tensor of size m, so at m=2, both have three four-dimensional legs and eight indexed terms on the triangle side. It realizes addition/multiplication structure beyond the tournament's pair shadow.

On the arithmetic side the triple has full saturation index m² and every proper subset primitive; the pair triangle has index m³ and each pair has index m. The product-formula price changes although all bipartition ranks, and their geometric averages, agree. Consequently even the entire cut-rank function cannot recover the marked local charges, let alone determine the full tensor geometry. The old distinction between three and four must be implemented through named contractions, not a count of triangles alone.

## 4. Source crosswalk and older archive

- [March 8 hypergraph enumerator](https://github.com/eliottcassidy2000/math/blob/d917f1ee3775eb9ab1f74876f2e992a13a10afb3/04-computation/a000665_compressed_test.py) counts triple orbits under permutations, not merely graph edges. The block construction applies to these very same named hyperedges, with arbitrary arity.
- [April THM-290](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md) contains the elementary correct observation that the transitive-subset complex of a tournament is the independence complex of its cyclic-triple hypergraph. Use that observation, not the unproved path-homology or general bipartite-link claims in that draft. For the [December two-shore interface](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/research/fermat_alexander_horned_sphere_tournament_interface_20261213.md), arbitrary interface complexes appear in marked tournament links, so the arbitrary arity block can be attached to a named interface without claiming it is a literal tournament edge.
- [June 28 danger-cover nerve](https://github.com/eliottcassidy2000/math/blob/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad/07-reflections/the-topology-of-the-lrc-cap-is-euler-char-of-the-cover-nerve-lonely-is-the-hole-certified-by-borsuk-ulam.md) retains weights of the actual intersections in its measure inclusion-exclusion. Its weighted nerve is distinct from homotopy equivalence and cannot decide zero-measure witnesses alone.
- [July 25 higher-interaction defect complex](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/01-canon/theorems/THM-2248-higher-interaction-defect-complex-and-tropical-trace-spectrum.md) shows arbitrary-order saving in abstract word metrics. The saturation construction is the integral linear-algebra counterpart with exact local indices. Its signed counterexample shows why the positive complex loses numeric information.

The supplied [Zhang December 16 proof guide](https://github.com/kzoacn/math/blob/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026/proof-guide.md) likewise highlights a distinction between separately reduced values and lawful joint lifting before division. It uses a shared Tate parameter and consistent lifts of truncated representatives. This is useful methodological evidence for retaining common coordinates and denominators, not evidence the paper uses the same definition. The guide itself distinguishes its explicitly tracked rate argument from the hypotheses of the Lean cost checks. No claim is made here about verifying the stated discrete-log theorem.

## 5. Replay

833 maximal-minor gcd checks for arities 2–6 and m=2,3,4,6,9,27,127; 3,119 nonzero 2×2 slice coefficients over F2,F3,F5,F7 confirm the doubled-rank obstruction.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const det=A=>{let n=A.length;if(!n)return 1n;let s=0n;for(let j=0;j<n;j++)s+=(j%2?-1n:1n)*BigInt(A[0][j])*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s;};
let checks=0;
for(let r=2;r<=6;r++)for(let m of [2,3,4,6,9,27,127]){
 const A=Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>j===r-1?(i===r-1?m:1):Number(i===j)));
 for(let s=1;s<1<<r;s++){const C=Array.from({length:r},(_,i)=>i).filter(i=>s>>i&1),k=C.length;let g=0n;
 for(let t=1;t<1<<r;t++){const R=Array.from({length:r},(_,i)=>i).filter(i=>t>>i&1);if(R.length!==k)continue;g=gcd(g,det(R.map(i=>C.map(j=>A[i][j]))));}
 if(g!==BigInt(k===r?m:1))throw Error([r,m,s,g]);checks++;
 }}
let slices=0;
for(let p of [2,3,5,7])for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
 if(!(a||b||c||d))continue;let rk=(a*d-b*c)%p?2:1;
 let w=[[a,b,0,0],[c,d,0,0],[0,0,a,b],[0,0,c,d]],rank=0;
 for(let j=0;j<4;j++){let i=w.findIndex((row,k)=>k>=rank&&row[j]%p!==0);if(i===-1)continue;[w[i],w[rank]]=[w[rank],w[i]];let v=w[rank][j];for(let k=rank+1;k<4;k++){let x=w[k][j];w[k]=w[k].map((y,l)=>(v*y-x*w[rank][l])%p);}rank++;}
 if(rank!==2*rk)throw Error("rank");slices++;
}
if(checks!==833||slices!==3119)throw Error("census");
```

Next proof target: build the entropy/transport inequality for a concrete generated class that contains both GHZ and matrix multiplication tensor networks, and test whether it assigns equal costs to their equal cut profiles or retains the named contractions. The source's requirement of approximate-decomposition lower bounds is stronger than this finite determinant model. We have not found the unpublished definition or produced a global shtuka.