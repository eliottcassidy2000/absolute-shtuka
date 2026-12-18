# A nonsymmetric rank-eight three-erasure projection over Z[1/3]

The [rank-four exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77d5fc82d94b7089b89c99f184ff35b746b53b11/sources/witt-three-precommitted-erasures-rank-four-impossible.md) makes rank eight the first possible positive rank at the binary place. The following explicit 15-name integral projection has every principal deletion determinant of sizes one and two a unit in Z, and every determinant at size three a unit in Z[1/3]. **Only three of the 455 third-order deletions are defective, with values 3,−3,3, all sharing name 10.** It gives a single rank-eight bank passing every prime except three, not just a prescribed finite bank. It also permits three arbitrary deletions over Z when name 10 is protected. This is not a three-unrestricted-erasure bank over Z.

Construct an inclusion A=[I_8;X] and a left inverse B=[I_8−YX,Y], with the integer matrices X,Y shown in the replay below. Then BA=I_8 identically and P=AB is an integral idempotent. The determinant of the remaining evaluation after deleting J is det((I−P)[J,J]), by the rank-one update identity in its rectangular form. Exact principal-minor counts for Q=I−P are:
```
1: 1→11, -1→4
2: 1→63, -1→42
3: 1→242, 3→2, -1→210, -3→1
```
The nonunits, using zero-based indices, are ({2,7,10},3), ({7,8,10},−3), ({9,10,11},3). No determinant is zero. Reduction mod 2 recovers the cyclic trace pattern on 15 sites. The integer matrices were located by a signed search in a systematic chart; the displayed exact certificate is independent of the search and makes no assertion of optimality for the number of defects.

```js
const X=[[1,1,-1,0,1,0,0,0],[0,-1,-1,1,0,1,0,0],[0,0,-1,1,1,0,-1,0],[0,0,0,-1,1,1,0,1],[1,-1,1,0,0,-1,1,0],[0,-1,-1,1,0,0,-1,-1],[1,-1,0,1,0,0,0,-1]];
const Y=[[1,0,0,0,0,0,0],[0,-1,0,0,0,0,0],[0,0,-1,0,0,0,0],[0,0,0,-1,0,0,0],[-1,0,0,0,-1,0,0],[0,1,0,0,0,-1,0],[-1,0,1,0,0,0,-1],[1,1,0,-1,0,0,0]];
const A=[...Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>+(i===j))),...X];
const B=Y.map((row,i)=>[...Array.from({length:8},(_,j)=>+(i===j)-row.reduce((s,x,k)=>s+x*X[k][j],0)),...row]);
for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(B[i].reduce((s,x,k)=>s+x*A[k][j],0)!==+(i===j))throw Error('BA');
const Q=A.map((v,i)=>Array.from({length:15},(_,j)=>+(i===j)-v.reduce((s,x,k)=>s+x*B[k][j],0)));
const counts=Array.from({length:4},()=>({})), bad=[];
function check(J,z){const c=counts[J.length];c[z]=(c[z]??0)+1;if(Math.abs(z)!==1)bad.push([J,z]);}
for(let i=0;i<15;i++){
 check([i],Q[i][i]);
 for(let j=i+1;j<15;j++){
  const m=Q[i][i]*Q[j][j]-Q[i][j]*Q[j][i];check([i,j],m);
  for(let k=j+1;k<15;k++)check([i,j,k],m*Q[k][k]
    +Q[i][j]*Q[j][k]*Q[k][i]+Q[i][k]*Q[j][i]*Q[k][j]
    -Q[i][k]*Q[j][j]*Q[k][i]-Q[i][i]*Q[j][k]*Q[k][j]);
 }
}
if(JSON.stringify(bad)!=='[[[2,7,10],3],[[7,8,10],-3],[[9,10,11],3]]')throw Error('bad list');

```

## Why the remaining simultaneous repair is not merely a local sign choice

The [odd-prime CRT sign obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4754da6af41c40270216d1afd5fb29718ad974fd/sources/witt-odd-trace-finite-prime-gluing-and-integral-sign-obstruction.md) concerns reductions whose one-name signs are all +1 at an odd prime. This bank instead already has both integral signs at order one and order two; all defects are isolated to triple checks. Contrast the [rank-four integral lift for two erasures](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md), and the [finite-prime defect tradeoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/507ecf313cc0ea3f4b4142c6520bc81a9c680352/sources/witt-finite-prime-deletion-defect-sharp-tradeoff.md), which optimizes single minors under different congruences. Here the additional prime is explicitly and only 3, and the only remaining direction restriction is a protected name. No common Frobenius transport or identification with the Lean operator frame is asserted.
