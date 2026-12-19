# Over F₂ the matched median seam first fails on a Fano seven

The [ordinary marked extension obstruction](https://github.com/eliottcassidy2000/math/blob/a6beda53a0c1d44622247b824ff7105c446c0d16/research/absolute-shtuka-four-view-seam-splitting-hidden-rank.md) is the cokernel of the restrictions of one section. The [rational Vandermonde family](https://github.com/eliottcassidy2000/math/blob/bd44571fe7e2ab4970a1435d0979bc1d24dfac58/research/absolute-shtuka-seam-first-visible-coefficient-rank.md) hides a relation until high coefficient rank. For the matched binary model there is a different, sharp limit: **seven named views and coefficient rank three**, independently of ambient dimension. This is an ordinary flag model, not a claim about the arithmetic source.

Let W=Q=F₂^d. For each nonzero v∈F₂^d set P_v=F₂v and A_v=ker(v·−), and specify the lift by a bit a(v)=v·lift(v). A common section gives a(v)=vᵀTv, exactly a Boolean polynomial of degree at most two with zero constant term. Relations among v⊗v are therefore the subsets of nonzero vectors whose sums of all coordinate linear and squarefree quadratic monomials vanish.

## Seven is the first possible support, and equality is Fano

For any nonempty relation S, add the origin iff its size is odd. The enlarged set S* has even cardinality and vanishing sums for **all** degree ≤2 Boolean polynomials. Such a nonempty set has size at least 8. More generally the degree-r version has size at least 2^(r+1): choose a separating affine linear form, and multiply lower-degree tests by its two indicator functions to obtain the inductive statement on each nonempty half. Degree zero is even cardinality.

If |S|=7, S* contains 0 and has size 8. Every nonconstant linear character on its span splits it 4–4 by the same induction. Hence all its nontrivial Fourier coefficients on the span vanish, so it is the whole three-dimensional span. Conversely the seven nonzero vectors of any three-dimensional subspace are a relation by direct counting of the degree-one and degree-two monomials. In particular every subfamily of at most six views splits, with exactly the same marked tied reads as the split chart.

## Rank three is necessary and sufficient to detect every nonzero binary obstruction

For a tied coefficient probe put C_v equal to the span of columns reading mark v. A functional detecting an extra rank must kill Σ C_v⊗A_v, so it is a map F from the coefficient space to W* with F(C_v)⊆F₂v. A quotient relation Σ c_v⊗v=0, c_v∈C_v, then gives Σ F(c_v)⊗v=0. A nonzero reading needs a nonempty moment relation of the above form, and therefore at least seven distinct nonzero vectors in im F. This forces coefficient rank at least three.

Conversely the Fano relations generate **all** moment relations. To prove this, suppose a(v) sums to zero on every Fano seven. Subtract the unique degree-at-most-two zero-constant polynomial matching the values at all basis vectors and all pair sums. The remainder vanishes at weights one and two. For any larger-weight vector x, partition its support into three nonempty disjoint pieces u,v,w. The Fano seven in span(u,v,w) contains x=u+v+w and six vectors of smaller weight. Induction gives a(x)=0. Thus no obstruction survives all Fano sums. If a Fano sum is nonzero, use its seven vectors as coefficient columns in that three-dimensional coefficient space. Its single quotient relation has nonzero trace against the inside contraction, reading exactly one extra rank.

## Concrete rank counts

In dimension d=3 choose just one nonzero lift bit. The split chart has the rank-three probe reading 14: the quotient symmetric tensors have dimension 6, and the inside tensors span the trace-zero subspace of dimension 8. The latter follows from the six off-diagonal generators on basis directions and the two independent diagonal pairs supplied by pair sums. The mixed chart reads 15. Add one common inside dimension and one unused quotient dimension to get ambient dimension 8 and the ordinary median pair proportions: W and each U_v have dimension 4, each A_v dimension 3, each pair intersection dimension 2. The same probe then reads **17 versus 18**. These counts are not the Gilbreath strip widths: the reusable connection is that lower-order projections preserve all named restrictions but lose one joint relation.

```js

const pts=Array.from({length:7},(_,i)=>[0,1,2].map(j=>((i+1)>>j)&1));
function rankRows(A){let p=0;for(let j=0;j<24;j++){const k=A.findIndex((x,i)=>i>=p&&(x>>j&1));if(k<0)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=p+1;i<A.length;i++)if(A[i]>>j&1)A[i]^=A[p];p++;}return p;}
const dot=(a,b)=>a.reduce((z,x,i)=>z^(x&b[i]),0);
function tensor(x,y){let z=0;for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)if(x[i]&y[j])z|=1<<(i*y.length+j);return z;}
let rel=[];for(let m=1;m<128;m++){let q=0;for(let i=0;i<7;i++)if(m>>i&1)q^=tensor(pts[i],pts[i]);if(!q)rel.push(m);}
if(String(rel)!=="127")throw Error("relations");
function probe(mixed,pad){
 const rows=[];const D=pad?4:3,V=2*D;
 for(let i=0;i<7;i++){const v=pts[i];for(const z of [...pts,[0,0,0]])if(dot(v,z)===0)rows.push(tensor(v,[...z,...Array(V-3).fill(0)]));
 if(pad)rows.push(tensor(v,[0,0,0,1,0,0,0,0]));
 let x=Array(V).fill(0);for(let j=0;j<3;j++)x[D+j]=v[j];
 if(mixed&&i===0)x[0]=1;rows.push(tensor(v,x));}
 return rankRows(rows);
}
if(String([probe(false,false),probe(true,false),probe(false,true),probe(true,true)])!=="14,15,17,18")throw Error("rank");

```
