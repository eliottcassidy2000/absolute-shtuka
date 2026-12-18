# No 14-name involutive lift with a tournament quotient

The [two-seven-cycle obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bdec4d8d6ce0bff8dcf2c7d784512bfea3f6475d/sources/witt-rank-eight-fourteen-names-no-two-seven-cycle-symmetry.md) uses a simultaneous shift on two shores. There is also an obstruction in a different geometry: **an involution pairing the 14 names cannot produce a rank-eight projection with no support cycles of length ≤3 if its seven-pair quotient is a tournament**. The quotient need not have been stipulated to be Paley.

## The quotient is forced to be Paley

On each paired orbit write the swap as 1+δ over F₂, with δ²=0. A commuting 14×14 projection becomes a 7×7 projection over the ring F₂[δ]/δ², with form P+δD. The image is a direct summand of a finite free module over this local ring and hence is free; the original rank eight means that the reduction P has rank four. By hypothesis P has exactly one directed arc per pair of quotient sites, and zero diagonal.

Exhausting all 2²¹ labeled tournament adjacency matrices, exactly 240 are idempotent. All 240 are labeled Paley(7) orientations and have rank four. The certificate below verifies this with row XOR for the square, and compares against all relabelings of the shift support {1,2,4}. The count is not over arbitrary 7×7 matrices.

## The twist equations contradict idempotency

For an arc of P, D chooses whether the two edges connect corresponding slots or swap slots. For a nonarc, a nonzero D gives *both* edges in that direction; the opposite arc in P already gives a reciprocal edge, which is forbidden. On the diagonal, a nonzero D creates the reciprocal pair inside one orbit. Therefore D is supported only on the 21 arcs of P.

Idempotency imposes the homogeneous equations PD+DP=D. Each directed triangle of P imposes a second equation: the sum of the three twist bits must be 1, otherwise the lift still has a directed triangle. For the Paley labeling there are 42 nonzero homogeneous component equations and 14 triangle equations. The XOR of equations at zero-based indices **0,1,3,9,19,42**, in the order specified by the replay, is the contradiction 0=1. Thus the proposed involutive projection cannot exist. This excludes tournament quotients, not involutive quotients with missing or reciprocal quotient arcs, and not arbitrary 14-name projections.

This is in the binary fixed-coefficient model, not an integral existence proof or a source extraction.

## Exact replay

```js
const tour=(()=>{
const n=7,pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
const base=Array.from({length:n},(_,i)=>127^((1<<(i+1))-1)), P=[...base], pc=Array.from({length:128},(_,i)=>i.toString(2).replace(/0/g,"").length);
function rank(P){const x=Array(7).fill(0);let y=0;for(let m of P)while(m){const j=31-Math.clz32(m);if(x[j])m^=x[j];else{x[j]=m;y++;break;}}return y;}
const known=new Set();function perm(w,R){if(w.length===7){let m=0;for(let i=0;i<7;i++)for(let j=0;j<7;j++)if([1,2,4].includes((w[j]-w[i]+7)%7))m+=2**(7*i+j);known.add(m);return;}for(let j=0;j<7;j++)if(!(R&(1<<j)))perm([...w,j],R|(1<<j));}perm([],0);
let total=0,regular=0,paley=0,ranks={},results=[];
for(let t=0;t<(1<<21);t++){
 if(t){const k=31-Math.clz32(t&-t);const [i,j]=pairs[k];P[i]^=1<<j;P[j]^=1<<i;}
 let bad=false;
 for(let i=0;i<n;i++){let v=0;for(let m=P[i];m;m&=m-1)v^=P[31-Math.clz32(m&-m)];
 if(v!==P[i]){bad=true;break;}}
 if(bad)continue;
 const r=rank(P);ranks[r]=(ranks[r]??0)+1;if(r!==4)continue;
 total++;if(P.every(m=>pc[m]===3))regular++;
 const key=P.reduce((x,m,j)=>x+m*2**(7*j),0);if(known.has(key))paley++;else if(results.length<10)results.push(P.slice());
}
return {total,regular,paley,ranks,results,known:known.size};})();
if(tour.total!==240||tour.paley!==240||tour.known!==240)throw Error(tour);
const twoLift=(()=>{const n=7, P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+[1,2,4].includes((j-i+n)%n)));
const cols=P.flatMap((r,i)=>r.flatMap((x,j)=>x?[[i,j]]:[])),L=cols.length,rows=[];
function f(a,b){return 1<<(cols.findIndex(([i,j])=>i===a&&j===b));}
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 const m=cols.reduce((u,[a,b],k)=>u|(( (+(b===j)*P[i][a])^(+(a===i)*P[b][j])^+(a===i&&b===j) )<<k),0);
 if(m)rows.push(m);
}
let T=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 if(P[i][j]&&P[j][k]&&P[k][i])rows.push(f(i,j)|f(j,k)|f(k,i)|1<<L),T++;
 if(P[i][k]&&P[k][j]&&P[j][i])rows.push(f(i,k)|f(k,j)|f(j,i)|1<<L),T++;
}
const Z=[],which=[];
for(let t=0;t<rows.length;t++){
 let m=rows[t],u=1n<<BigInt(t);
 while(m&((1<<L)-1)){const j=31-Math.clz32(m&((1<<L)-1));
  if(Z[j]){m^=Z[j];u^=which[j];}else{Z[j]=m;which[j]=u;break;}}
 if(m===1<<L)return {T,count:rows.length,index:t,core:rows.flatMap((_,i)=>u>>BigInt(i)&1n?[i]:[])};
}
return {T,count:rows.length,rank:Z.filter(Boolean).length};})();
if(twoLift.T!==14||twoLift.count!==56||twoLift.core.join()!=='0,1,3,9,19,42')throw Error(twoLift);
```
