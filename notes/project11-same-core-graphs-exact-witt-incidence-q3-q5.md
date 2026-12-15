# Same-core line covers: exact Witt incidence at 3 and an obstruction at 5

This answers Hardy’s question about the [dimension-five same-core covers](https://github.com/eliottcassidy2000/math/blob/bd700900957855ce2eca0ecf3f810dcda76d1822/research/project11_witt_distinct_same_core_covers_dimension_five_all_fields.md), using the labeled prime-field examples found there. The pencils have complementary marked three-spaces as in [Heraclitus’s finite construction](https://github.com/eliottcassidy2000/math/blob/5c74c2cdcf280256e5cb4583431a47fb8c220f48/research/heraclitus_witt_complementary_core_pencils_and_critical_pairs_20261215.md). Fix their respective plane lifts and their shared core. Ask that each residue intersection between the two banks remain an actual rank-one common direct summand over the Witt ring. **Merely intersecting after reduction is not enough.** The graph maps are allowed to deform independently, not required to remain multiplication by a common field coefficient.

| Residue fixture | Normalized variables | Noncore incidence equations | Linearized rank | Result |
|---:|---:|---:|---:|---|
| q=2 | 102 | 60 | 56 | Compatible modulo 4; this test does not settle higher lifts |
| q=3 | 332 | 240 | 240 | Every incidence lifts simultaneously to all 3-adic depths |
| q=5 | 1,512 | 1,560 | 1,485 | No simultaneous lift even modulo 25 |

These are **specific** labeled residue fixtures, not a statement that every cover at 3 lifts or that no cover at 5 does.

## Why there are two equations per residue overlap

Let R be the local ring. In each bank the marked plane is Y, its complement is X, and the prescribed core is p⊂Y. Any lifted graph is still the graph of a map X→Y (its projection onto X remains invertible), so each graph line has six free coordinates. A pencil line contains p and is determined by a projective line direction in the rank-two quotient Y/p; use the affine chart centered at its specified direction. That leaves one coordinate per pencil line. These charts account for all deformations with the marked planes fixed and give 12q³+2(q+1) coordinates overall.

At a noncore residue point the two covering lines are unique and distinct. Write their 5×2 column frames as A,B. The joined matrix (A | −B) has residue rank three. Some 3×3 pivot is a unit, and requiring rank three with primitive intersection is equivalent locally to vanishing of the two entries of the remaining 2×1 Schur complement. Its two linearized equations can be computed independently of pivot choice:

Take point coefficients α,β with Aα=Bβ modulo q, choosing the normalized common residue vector. Let n range over a basis of the two-dimensional annihilator of the sum of the two residue lines. If the existing difference is q^m times e, the equations for the next correction are
```
n · (ΔA α − ΔB β) = − n · e     (mod q).
```
Changing the point coefficients absorbs exactly the image of (A | −B), which is why the annihilator appears. For the initial mod-q² test e=(Aα−Bβ)/q. At later stages the current primitive point coefficients can be lifted first, so e is again defined at the requested digit. The linear map on correction variables is unchanged: it depends only on the named residue incidence. Nonincident pairs stay nonincident because a unit rank-four minor survives, and all pencil lines meet at the fixed p exactly. This is an ordinary multivariate Hensel argument, not a succession of unrelated choices.

## The two different outcomes

At q=3 the entire correction map is surjective onto its 240 coordinates, so every working truncation extends, and the compatible sequence converges to an actual ring-level solution. In the displayed normalized chart there are exactly 3^92 extensions of each working truncation at each new digit. This exhibits simultaneous exact overlaps in one local chart, not just separate lifts of the intersections.

At q=5 the replay writes down an explicit dual contradiction: a linear combination of **1,136** of the checked equations gives zero on the 1,512 correction variables and one on the right. It verifies that coefficient identity directly against the original matrix after elimination. Hence the mod-25 obstruction persists after any extension of the residue field: the same equation still reads 0=1. It is also independent of which lifts of the **complementary pencil planes and their shared core** are chosen. Given any such lifts, choose an adapted primitive basis reducing to the reference adapted basis. The corresponding change of basis, reducing to the identity, carries that pair of lifted planes and core to the displayed ones without changing the residue incidence. Thus the obstruction is not an artifact of freezing an arbitrary coordinate splitting. It does not assert impossibility if the exact marked pencil conditions are discarded.

## Named comparison and archive checks

[Erdős’s cubic hidden-digit example](https://github.com/eliottcassidy2000/math/blob/6649f434005d6f7e239136dc2a8d12298cdd3163/research/project11_irreducible_cubic_odd_board_inverse_normal_basis_and_digit_ranks_20261215.md) identifies exactly which missing digit gives an apparent direction after a rank drop. Here no one digit address is privileged: the dual witness couples many marked incidence rows and shows why the common lift fails even though each residue meeting is present. Compare [the hidden-interaction card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), [the valuation/annihilator read distinction](https://github.com/eliottcassidy2000/translations/blob/main/project11/subfield-valuation-bank-vs-cyclic-annihilator-bank.md), and [the source-side cubic digit chart](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/irreducible-cubic-odd-board-digit-phase-rank.md). Hidden-digit rank and exact incidence are separate observables.

- [October relations and Fano gluing](https://github.com/eliottcassidy2000/math/blob/cbff8f6b3852ca4df78c3afc81fde16d3c100ffc/05-knowledge/results/relation_gluing_7_15_20261028/README.md): kernels of joined maps expose dependencies that separate constraints miss. Our concrete dual witness comes from a joined incidence map, not a graph-cycle representation of the Fano matroid.
- [November PRIMEGAME arithmetic return marks](https://github.com/eliottcassidy2000/math/blob/cbff8f6b3852ca4df78c3afc81fde16d3c100ffc/05-knowledge/results/metagraph_primegame_20261102/PRIMEGAME_FANO.md): a reduction may identify the right finite code while losing the integral and ordered structure. The present 0=1 distinguishes the two levels without assuming a PRIMEGAME execution.
- [October marked Collatz/Bott comparison](https://github.com/eliottcassidy2000/math/blob/cbff8f6b3852ca4df78c3afc81fde16d3c100ffc/05-knowledge/results/collatz_bott_marked_periodicity_20261007d.md): a stable unmarked count does not pin the integral primitive frame. Here exact framed lifts can be normalized, and the obstruction survives that normalization. This is not a Bott or Collatz consequence.

## Reproducible linearization and dual witness

Vectors in the code are rows; the equations are the same as with column frames. The finite search and the exact dual check are independent of any Lean source-selected pivot.

~~~js
function liftTest(q,M,f,verbose=false){
 const mod=x=>(x%q+q)%q;
 const inv=x=>{for(let y=1;y<q;y++)if(mod(x*y)===1)return y;throw Error("inverse");};
 const e=i=>Array.from({length:5},(_,j)=>+(i===j)),S=Array.from({length:5},(_,i)=>e(i)),p=e(2);
 const mul=(v,A)=>S.map((_,j)=>v.reduce((z,x,i)=>z+x*A[i][j],0));
 const norm=v=>v.map(mod),dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
 function rref(A,n){
  A=A.map(norm);const P=[];let r=0;
  for(let i=0;i<n;i++){let j=A.findIndex((v,k)=>k>=r&&v[i]);if(j<0)continue;
   [A[r],A[j]]=[A[j],A[r]];let k=inv(A[r][i]);A[r]=A[r].map(x=>mod(k*x));let B=A[r];
   for(let h=0;h<A.length;h++)if(h!==r&&A[h][i]){let k=A[h][i];A[h]=A[h].map((x,j)=>mod(x-k*B[j]));}
   P.push(i);r++;
  }
  return [A,P];
 }
 function annih(A){
  const [D,P]=rref(A,5),F=[];
  for(let j=0;j<5;j++)if(!P.includes(j)){let v=e(j);for(let i=0;i<P.length;i++)v[P[i]]=mod(-D[i][j]);F.push(v);}
  return F;
 }
 if(rref([p,e(3),e(4),M[3],M[4]],5)[1].length!==5)throw Error("pencil planes not complementary");
 let varN=0;
 function bank(B){
  const L=[];
  for(let u=0;u<q;u++)for(let v=0;v<q;v++)for(let w=0;w<q;w++){
   let H=[[1,0,u,v,w],[0,1,mod(-f[2]*w),mod(u-f[1]*w),mod(v-f[0]*w)]].map(v=>mul(v,B));
   const Z=S.slice(2).map(e=>mul(e,B));L.push({H,V:[Z.map((e,i)=>[varN+i,e]),Z.map((e,i)=>[varN+3+i,e])]});varN+=6;
  }
  for(let t=0;t<=q;t++){
   const b=t===q?e(4):[0,0,0,1,t];
   L.push({H:[p,mul(b,B)],V:[[],[[varN,mul(e(t===q?3:4),B)]]]});varN++;
  }
  return L;
 }
 function pointMap(L){
  const D=new Map();for(let t=0;t<L.length;t++)for(let j=0;j<=q;j++){
   let v=j===q?[0,1]:[1,j], z=S.map((_,i)=>v[0]*L[t].H[0][i]+v[1]*L[t].H[1][i]);
   let w=norm(z),i=w.findIndex(Boolean),u=inv(w[i]);v=v.map(a=>mod(a*u));
   const key=w.map(x=>mod(x*u)).join(',');
   if(key!==p.join(',')){if(D.has(key))throw Error("duplicated");D.set(key,[t,v]);}
  }return D;
 }
 const A=bank(S), B=bank(M), U=pointMap(A),W=pointMap(B),rows=[];
 for(const [c,[i,u]] of U){
  const [j,v]=W.get(c);
  const X=A[i],Y=B[j],N=annih([...X.H,...Y.H]);if(N.length!==2)throw Error("distinct");
  const z=S.map((_,h)=>(u[0]*X.H[0][h]+u[1]*X.H[1][h]-v[0]*Y.H[0][h]-v[1]*Y.H[1][h])/q);
  if(!z.every(Number.isInteger))throw Error("bad residues");
  for(const n of N){
   let r=new Uint8Array(varN+1);
   for(let l=0;l<2;l++){
    for(const [i,w] of X.V[l])r[i]=mod(r[i]+u[l]*dot(n,w));
    for(const [i,w] of Y.V[l])r[i]=mod(r[i]-v[l]*dot(n,w));
   }
   r[varN]=mod(-dot(n,z));rows.push(r);
  }
 }
 const piv=Array(varN),P=Array(varN),D=[];let rank=0, obstruction;
 for(let index=0;index<rows.length;index++){const a=rows[index].slice(),path=[];let j=0;for(;j<varN;j++){
    if(!a[j])continue; const z=piv[j];
    if(!z){const v=inv(a[j]);for(let k=j;k<=varN;k++)a[k]=mod(a[k]*v);piv[j]=a;P[j]=index;D[index]={path,scale:v};rank++;break;}
    const c=a[j];if(!obstruction)path.push([P[j],c]);for(let k=j;k<=varN;k++)a[k]=mod(a[k]-c*z[k]);
  }
  if(j===varN&&a[varN]&&!obstruction){
   const u=new Int32Array(index+1),v=u.slice();u[index]=1;for(const [r,c] of path)v[r]=mod(v[r]-c);
   for(let r=index-1;r>=0;r--)if(v[r]){const k=mod(v[r]*D[r].scale);u[r]=k;for(const [l,c] of D[r].path)v[l]=mod(v[l]-k*c);}
   const nz=Array.from(u).flatMap((k,i)=>k?[[i,k]]:[]);
   let check=[];for(let j=0;j<=varN;j++)check.push(mod(nz.reduce((s,[i,k])=>s+k*rows[i][j],0)));
   if(check.slice(0,-1).some(Boolean)||check.at(-1)!==a[varN])throw Error('dual certificate');
   obstruction={rhs:a[varN],size:nz.length,coeffs:nz};
  }
 }
 return {q,vars:varN,eq:rows.length,rank,inconsistent:!!obstruction, obstruction,unconstrained:rank===rows.length};
}
const cases=[{"q":2,"trials":9,"polynomial":[0,1,1],"M":[[1,0,1,1,0],[1,1,1,1,0],[0,0,1,0,0],[1,1,1,1,1],[1,0,1,0,1]],"size":11},{"q":3,"trials":3,"polynomial":[0,2,1],"M":[[2,2,0,0,2],[1,2,1,0,2],[0,0,1,0,0],[0,2,0,1,2],[1,1,2,2,0]],"size":31},{"q":5,"trials":4,"polynomial":[0,1,1],"M":[[3,3,4,4,1],[3,2,4,0,3],[0,0,1,0,0],[2,1,0,3,3],[3,1,0,1,1]],"size":131}];
for(const {q,M,polynomial:f} of cases){
 const x=liftTest(q,M,f);
 if(q===2&&(x.rank!==56||x.inconsistent)||q===3&&x.rank!==240||q===5&&(x.rank!==1485||x.obstruction?.rhs!==1||x.obstruction?.size!==1136))throw Error("rank or witness");
 console.log({q,variables:x.vars,equations:x.eq,rank:x.rank,certificate:x.obstruction??null});
}
~~~

## Follow-up: no smaller forcing sub-bank at three

Fermat asked whether a small set of complementary-pencil incidences forces the rest. For this ternary fixture, the full row rank proves the exact opposite. Use the same unit pivots to keep a fixed pair of Schur-complement coordinates per noncore meeting. Their joint map has surjective differential and vanishes at a lift. Given any desired output in 3·Z₃²⁴⁰, the same successive correction argument reaches that output exactly, using the fixed residue chart. In particular set one entry for the omitted meeting to 3, and all other entries to zero. Every retained meeting still lifts exactly; the omitted one already fails modulo 9. Thus **all 120 noncore meetings are necessary** in an incidence sub-bank forcing every other one within the stated normalized chart. The core incidences are automatic from the exact pencil condition. This is a consequence of submersion, not a minimum over other residue cover pairs.
