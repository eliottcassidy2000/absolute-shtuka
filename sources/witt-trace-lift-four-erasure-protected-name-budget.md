# The three-defect trace lift needs exactly eight protected names at four erasures

For the [specific 15-name rank-eight lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04d435ef82aa1bc9f7a860360c191660129da327/sources/witt-rank-eight-three-erasure-lift-away-from-three.md), one protected name suffices against any three losses. Against up to four losses over Z, with no matrix changes and with protected names never deleted, the exact minimum rises to **eight**. There are 396 optimal protected sets. One is {0,1,2,3,4,6,7,9} in zero-based indexing. This is a property of this matrix, not a bound on new projection designs.

Among the 1365 size-four principal minors of Q=I−P, 132 are nonunits:
```
det   −3  −2   0   2   3   5
count 17  24  50  16  24   1
```
In particular prime 5 enters at order four, and 50 failures cannot be repaired by localizing at all primes, since their determinant is zero. A protected set is sufficient exactly when it hits all 132 bad quadruples and all three old bad triples. All size-one and size-two tests already pass. The exact finite enumeration checks all 2^15 proposed protected sets, using the linked Q construction and this independent replay:
```js
const H=[],counts={};
function det(A){
 if(!A.length)return 1;
 return A[0].reduce((v,a,j)=>v+(-1)**j*a*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
}
function visit(S,start){
 if(S.length>=3){
  const d=det(S.map(i=>S.map(j=>Q[i][j])));
  if(Math.abs(d)!==1){
   H.push(S.reduce((m,i)=>m|(1<<i),0));
   if(S.length===4)counts[d]=(counts[d]||0)+1;
  }
 }
 if(S.length<4)for(let i=start;i<15;i++)visit([...S,i],i+1);
}
visit([],0);
let best=16,how=0;
for(let p=0;p<(1<<15);p++){
 let n=p.toString(2).replaceAll("0","").length;
 if(n>best||H.some(h=>!(h&p)))continue;
 if(n<best){best=n;how=0;}how++;
}
if(best!==8||how!==396||H.length!==135)throw Error("count");
for(const [d,n] of [[-3,17],[-2,24],[0,50],[2,16],[3,24],[5,1]])if(counts[d]!==n)throw Error("minor count");
```
This gives a different sharp budget from the [four-name pool repair exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/27c08761a65a66791c5196cc2acf6a5fa36f1787/sources/witt-fifteen-name-pool-repair-four-name-obstruction.md): protecting a name restricts the deletion menu; pooling changes the actual named factors. Neither solves unrestricted integral three-erasure protection.
