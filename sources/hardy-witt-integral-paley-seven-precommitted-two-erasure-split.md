# A seven-name integral Paley precommitment survives any two losses

The [Paley(7) parity projection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fb50e260305f05d706118849ca4d40ae6f8835c/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md) lifts to an **integral** rank-four precommitted erasure bank. Both the named-column matrix A and the already committed combination C can have all entries in {−1,0,1}. The following rows give A (4×7) and C (7×4):
```
A = [[-1,0,0,0,1,1,0],[0,1,0,0,0,-1,1],[0,0,-1,0,1,1,-1],[0,0,0,1,1,0,-1]]
C = [[0,1,1,0],[0,0,1,1],[0,0,0,1],[1,0,0,0],[0,1,0,0],[1,0,1,0],[1,1,0,-1]]
```
Then AC=I₄ and CA reduces modulo 2 to the directed shifts 1,2,4 on seven sites. Among the seven single deletions the unchanged-coefficient determinants are +1 five times and −1 twice; among the 21 double deletions they are +1 twelve times and −1 nine times. In particular no fresh recombination, no choice between frozen witnesses, and no prime exclusions are needed. A trace argument explains why the lift cannot preserve the cyclic symmetry over the integers: an equivariant rank-four 7×7 projection would have constant integral diagonal and trace four, impossible.

Use the [determinant lemma for precommitted splitting](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md). With AC=I, erase J by checking det(I−(CA)[J,J]). The direct integer replay below checks every eligible J. Rank four needs at least seven names already mod 2: the generator must have binary minimum distance at least three (deleting up to two columns cannot destroy rank), and the Griesmer bound gives 3+2+1+1=7. Block sums give integral precommitted two-loss banks at every positive rank divisible by four. No other rank is possible by the existing mod-2 principal-minor obstruction. This closes the rank criterion **over the integers** for two erasures, not only over the residue field.

## One more loss: eight names still cannot work, even mod 2

For three losses at rank four a binary generator has minimum distance four and needs at least eight names by Griesmer. An eight-name generator is equivalent to the extended Hamming generator with columns [I₄ | J₄−I₄]. Indeed the eight columns of its rank-four parity check form a sum-free size-eight subset X of F₂⁴. For every x in X, the translate x+X is the complement of X. Therefore all x+y (x,y in X) stabilize X; these include an eight-element translate, so the stabilizer is a subgroup of order eight and X is its other coset. This determines the parity check up to coordinates and permutation. The stated systematic generator gives such a code and equals its own dual (its rows are mutually orthogonal over F₂).

For this one representative solve AC=I over F₂ by choosing the bottom 4×4 block of C freely, then determining its top block. Exhaust the 65,536 choices. There are 512 loop-free projections, 64 with neither loops nor two-cycles, and **none** also avoid directed triangles. Therefore rank four needs at least nine names for three losses if it is possible at all; this does not settle arbitrary length.

The integral example can be modeled by a square-zero operator sending the seven sources to four image axes by A and killing the image. It provides a fixed lattice and literal precommitted recovery in that finite model, not an integral/Frobenius comparison for the original Lean witness.

## Exact replay

```js
{
const A=[[-1,0,0,0,1,1,0],[0,1,0,0,0,-1,1],[0,0,-1,0,1,1,-1],[0,0,0,1,1,0,-1]],C=[[0,1,1,0],[0,0,1,1],[0,0,0,1],[1,0,0,0],[0,1,0,0],[1,0,1,0],[1,1,0,-1]];
function mul(A,B){return A.map(row=>B[0].map((_,j)=>row.reduce((s,a,i)=>s+a*B[i][j],0)));}
const U=mul(A,C),P=mul(C,A);
if(U.some((r,i)=>r.some((a,j)=>a!==+(i===j))))throw Error(U);
for(let i=0;i<7;i++)for(let j=0;j<7;j++){
  if((P[i][j]&1)!==+[1,2,4].includes((j-i+7)%7))throw Error(P);
}
const one=[],two=[];
for(let i=0;i<7;i++)one.push(1-P[i][i]);
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)two.push((1-P[i][i])*(1-P[j][j])-P[i][j]*P[j][i]);
if(one.some(x=>Math.abs(x)!==1)||one.filter(x=>x===1).length!==5 ||
   two.some(x=>Math.abs(x)!==1)||two.filter(x=>x===1).length!==12)throw Error([one,two]);
}
{
const r=4,n=8;const U=[14,13,11,7];const A=[1,2,4,8,...U];
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
let passing=[0,0,0],found=null;
for(let z=0;z<65536;z++){
 const C=Array.from({length:4},(_,i)=>(z>>(4*i))&15);
 const T=Array.from({length:4},(_,k)=>C.reduce((v,c,i)=>v^((U[i]>>k&1)?c:0),1<<k));
 const W=[...T,...C],P=W.map(l=>A.reduce((s,a,i)=>s|((pc(l&a)&1)<<i),0));
 if(P.some((m,i)=>(m>>i)&1))continue;passing[0]++;
 let good=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((P[i]>>j&1)&&(P[j]>>i&1))good=false;
 if(!good)continue;passing[1]++;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(P[i]>>j&1)if(P[j]&P.reduce((m,row,k)=>m|((row>>i&1)<<k),0))good=false;
 if(!good)continue;passing[2]++;if(found===null)found={z,A,W,P};
}
if(passing.join()!=='512,64,0'||found!==null)throw Error([passing,found]);
console.log(passing);
}
```
