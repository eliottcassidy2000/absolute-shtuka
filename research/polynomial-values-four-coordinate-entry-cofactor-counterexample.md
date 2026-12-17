# Where the entry/cofactor selector first stops being sufficient

The [three-coordinate entry/cofactor test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9a82408d03c762bd93a687ae874feaf2730bb731/research/polynomial-values-three-coordinate-exact-entry-cofactor-selector.md) does not extend to four coordinates. Over F_11 take the row-sum-one matrix
```
8 3 5 7
4 2 7 10
10 7 1 5
6 5 8 4
```
It and its inverse have full support and no repeated entries within any column. But x=(10,0,0,4) yields y=1+Ax=(10,4,0,0). With e_1,e_4 and the first two auxiliary rows available, the relevant minor on missing coordinates 2,3 is 3·7−5·2=11. It vanishes.

There is an exact four-dimensional repair of the test, which does not require illuminating the entire residue field grid. For each pair I of nonzero x coordinates and pair R of nonzero y rows, put J=Iᶜ. If det A[R,J]≠0, the chart works there. Otherwise test the affine equations A[Rᶜ,I]x_I=−1 for a solution with both x_I coordinates nonzero and the two entries of 1+A[R,I]x_I nonzero. This rules out precisely the (2,2) failures; the remaining support sizes must also be considered.

Indeed, if either chart has no nonzero entries, normalization gives a complete opposite chart. If either chart has one nonzero entry, the two original tests ensure an available basis, as in dimension three. If a chart has three units, failure would require the column at the missing slot to be supported entirely in the unavailable auxiliary rows. If the opposite chart also has at least two units, the inverse condition does not automatically eliminate a column supported on two rows. Thus a complete test must additionally include both oriented (3,2) patterns: for each missing column j and two surviving rows R for which A[R,j]=0, solve A[Rᶜ,I]x_I=−1 with I={1,2,3,4}∖{j}, requiring all x_I and 1+A[R,I]x_I nonzero. Apply it again to the reverse normalized chart matrix A⁻¹. For the (3,3) case the missing column would have just one nonzero and entry/cofactor support makes its row a singleton, forcing y=1 at that missing row, a contradiction. So only the (2,2), (3,2), (2,3) patterns can obstruct. This is an exact finite-place criterion, not an all-prime height bound.

Replay of the counterexample:
```js
const A=[[8,3,5,7],[4,2,7,10],[10,7,1,5],[6,5,8,4]], B=[[7,10,3,3],[8,5,8,2],[2,9,2,10],[3,2,9,9]], x=[10,0,0,4],p=11;
if(A.some((r,i)=>r.reduce((a,b)=>a+b,0)%p!==1))throw Error("normalize");
for(const M of [A,B])for(let j=0;j<4;j++){
 const c=M.map(r=>r[j]);if(c.includes(0)||new Set(c).size!==4)throw Error("column");
}
for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(A[i].reduce((s,a,k)=>s+a*B[k][j],0)%p!==+(i===j))throw Error("inverse");
if(JSON.stringify(A.map(r=>(1+r.reduce((s,a,i)=>s+a*x[i],0))%p))!=="[10,4,0,0]"||(A[0][1]*A[1][2]-A[0][2]*A[1][1])%p)throw Error("minor");
```
