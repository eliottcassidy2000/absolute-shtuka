# Seven is the first obstructing prime for the four-coordinate selector

The original column-and-cofactor tests suffice at 2 and 3 by the [permutation argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9a82408d03c762bd93a687ae874feaf2730bb731/research/polynomial-values-three-coordinate-exact-entry-cofactor-selector.md) and at 5 by the [complete finite census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e3f02de0c7aaf7a5d70439ce87cd3d705c20533/research/polynomial-values-four-coordinate-selector-mod-five.md). The first failing prime in dimension four is **7**, not 11.

Take A and its inverse B over F7 as below. A has row sums 1. The transposed support of B differs from full support at exactly the same site as A, and both column tests hold. At x=(3,0,4,0), y=(5,3,0,0). The only possible gradient selection uses the two original coordinates and the first two auxiliary rows. On the missing coordinates its determinant is 1·4−6·3=−14, which is zero mod 7. This is a single finite-place counterexample; it does not give an integer matrix passing the necessary tests at every prime.

```js
const A=[[0,1,1,6],[2,3,6,4],[4,6,2,3],[6,4,4,1]], B=[[0,6,1,1],[4,3,6,2],[6,1,4,4],[2,4,3,6]], x=[3,0,4,0];
for(let i=0;i<4;i++){
 if(A[i].reduce((a,b)=>a+b)%7!==1)throw Error("row");
 for(let j=0;j<4;j++){
  if(!!A[i][j]!==!!B[j][i]||A[i].reduce((a,b,k)=>a+b*B[k][j],0)%7!==+(i===j))throw Error("inverse");
 }
 for(const C of [A,B]){
  const v=C.map(r=>r[i]).filter(Boolean);if(new Set(v).size!==v.length)throw Error("column");
 }
}
if(String(A.map(r=>(1+r.reduce((a,b,i)=>a+b*x[i],0))%7))!=="5,3,0,0"||
 (A[0][1]*A[1][3]-A[0][3]*A[1][1])%7)throw Error("rank");
```
