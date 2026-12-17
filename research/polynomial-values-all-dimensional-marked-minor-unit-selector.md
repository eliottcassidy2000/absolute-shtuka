# A prime-free all-dimensional test for affine unit frames

The [three-dimensional entry/cofactor test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9a82408d03c762bd93a687ae874feaf2730bb731/research/polynomial-values-three-coordinate-exact-entry-cofactor-selector.md) has a higher-dimensional replacement. It uses gcds of marked minors, not enumeration of finite-field points or a cutoff in the primes.

Let \(A\in GL_n(\mathbb Z)\), normalized by \(A\mathbf1=\mathbf1\), and take the two banks \(x\) and \(y=\mathbf1+Ax\). The goal is a basis of available gradients whose coordinates are all nonzero at the given residue point. For every pair of index sets \((I,J)\), with \(I\) the allowed nonzero sites of \(x\) and \(J\) the required zero sites of \(y\), form
\[
D=A_{J,I},\qquad E=[D\mid\mathbf1_J],\qquad F=A_{J^c,I^c}.
\]
For an integer matrix \(M\), let \(g_k(M)\) be the nonnegative gcd of its \(k\)-minors, with \(g_0=1\) and \(g_k=0\) for a missing size. For every \(r=0,\ldots,\min(|I|,|J|)\), test
\[
\{p:p\mid \gcd(g_{|I^c|}(F),g_{r+1}(E))\}
\ ⊆\ \{p:p\mid g_r(D)\}.
\]
Here every prime divides zero. The affine bank is universal **if and only if** all marked tests pass. Nonzero radical containment is checked by iterating division by a gcd, without factoring. If the number on the left is zero, the number on the right must also be zero.

**Proof.** The zero pattern occurs with support contained in \(I\) exactly when \(Dx_I=-\mathbf1_J\) is consistent. It is consistent with rank \(r\) exactly when \(p\nmid g_r(D)\) and \(p\mid g_{r+1}(E)\): the augmented rank is no larger than \(r\), and the unaugmented rank is no smaller. With the optimistic support \(I,J^c\), the available gradients are the coordinate rows at \(I\) and the rows of \(A\) at \(J^c\). They fail to span exactly when \(p\mid g_{|I^c|}(F)\). An actual solution of the linear system may erase even more rows; it cannot restore missing span. Conversely every genuine failure supplies its own exact support pair. This proves the equivalence, including the rank-zero and rectangular cases.

In particular the dangerous case where the maximal complementary minor vanishes identically need not be discarded. If the augmented system is generically inconsistent, its obstructing integer minor supplies the only primes that need testing. If it is generically consistent, this rank failure persists outside finitely many primes.

## Entry and cofactor marks alone stop at dimension three

Over \(\mathbb F_{11}\), take the normalized matrix and its inverse from the replay below. All entries of both are nonzero, and in every column of either matrix their nonzero values are distinct. Thus both necessary three-dimensional tests pass. But \(x=(1,10,0,0)\) has \(y=(0,0,6,5)\). The last two available rows project to \((2,3)\) and \((4,6)\) on the missing tangent coordinates, so the available gradients have rank 3. This is a finite-field counterexample to higher-dimensional sufficiency, **not** an integral matrix satisfying the old tests at every prime.

```js
const {p,A,B,x,y}={"p":11,"A":[[8,9,10,7],[2,3,6,1],[6,1,2,3],[3,10,4,6]],"B":[[3,8,8,4],[2,9,6,6],[10,6,10,8],[5,10,5,3]],"x":[1,10,0,0],"y":[0,0,6,5],"j":1698};
const m=x=>(x%p+p)%p;
for(let i=0;i<4;i++)for(let j=0;j<4;j++)
 if(m(A[i].reduce((s,u,k)=>s+u*B[k][j],0))!==+(i===j))throw Error("inverse");
for(const M of [A,B])for(let j=0;j<4;j++){
 const t=M.map(row=>row[j]);if(t.includes(0)||new Set(t).size!==4)throw Error("column");
}
if(A.some((row,i)=>m(row.reduce((a,b)=>a+b,0))!==1||
 m(1+row.reduce((s,u,j)=>s+u*x[j],0))!==y[i]))throw Error("point");
if(m(A[2][2]*A[3][3]-A[2][3]*A[3][2])!==0)throw Error("minor");
```

This is a selector criterion. It does not supply the imported height estimate or global Frobenius descent.
