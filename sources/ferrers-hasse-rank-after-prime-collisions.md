# Exact rank after modular collisions in a marked Ferrers packet

Heraclitus's [Ferrers packet theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bfc7ad1f38045594ec91cdf5cd5a847f7bcc51e4/sources/heraclitus-project11-ferrers-confluent-rank-and-diagonal-charts-20261215.md) gives an intersection formula over a field when derivative orders are assigned by successive occurrences **in that field**. Suppose instead the orders are fixed at integer nodes before reduction, and distinct nodes can merge modulo p. The reduced packet loses rank by a different, exact intersection formula.

For axis i let a_i(j) be the integer node at index j and let r_i(j) count its previous *integer* occurrences. Pack the pairs (a_i(j) mod p, r_i(j)) into a list of distinct pairs in order of their first appearances. Write q_i(j) for the index of the corresponding pair in this packed list. For finite downsets U of monomials and D of reads, let D' be the componentwise image of D under q. Then the reduced rank is |U ∩ D'|. The other columns of the tensor Newton basis formed with the **packed** axis lists give a kernel basis.

## Proof

For a pair (rho,r) with r>0, the first integer node witnessing it also witnesses (rho,0),…,(rho,r−1) at strictly earlier indices on that same axis. Therefore the packed list of residues, including repetitions, assigns exactly the packed derivative labels by its own successive occurrences. Also D' is a downset: if k≤q(j), choose in each axis the first representative of packed index k_i. That representative is at most j_i because the first representatives increase in packed order. Their tuple belongs to D and maps to k. Finally, the matrix over F_p has identical rows for identical tuples of packed indices, and after duplicate rows are removed it is exactly the Hasse matrix of the packed list with read downset D'. Apply the field theorem. No assumption about the order of integer nodes is needed.

At any prime not dividing a nonzero difference of integer nodes on any axis, q is the identity, so the rational rank remains unchanged. Labels are preserved under reduction, not refilled: reading values at 0 and p reduces to two copies of the value at 0, not to the value and first derivative at 0.

## Two obstructions to a marginal summary

Take D=U with row widths (3,2), and keep the y nodes (0,1). The x orders (0,p,1) and (0,1,p) have the same full multiset and the same unordered pairwise valuation data. They produce packed row widths (2,1) and (2,2), hence ranks 3 and 4 respectively. Both have rational rank 5. The marked staircase, not the marginal residue counts, determines the loss.

Mod-p packing does not recover higher precision. The value matrix for integers (0,p^t) on monomials (1,x) has Smith factors 1 and p^t for every t≥1, but the same packed chart at p. This gives a finite arithmetic-shadow comparison, not a claim that the source Lean packet uses these orders or that its local losses glue across primes.

## Replay

Run the following JavaScript with Node. Four thousand direct modular eliminations compare the formula to the uncompressed Hasse matrix, including exact repetitions and distinct integer nodes with the same residue.

```js
function verify(){
 let state=91, count=0;
 const rand=n=>((state=(Math.imul(state,1664525)+1013904223)>>>0)>>>8)%n;
 const choose=(n,k)=>k>n?0:k==0?1:choose(n-1,k-1)*n/k;
 const mod=(x,p)=>(x%p+p)%p;
 function shape(n){let h=n;const z=[]; for(let i=0;i<n;i++){h=rand(h+1);for(let j=0;j<h;j++)z.push([j,i]);}return z;}
 function axis(a,p){const seen=new Map(),pairs=new Map(),r=[],q=[];for(const x of a){
 const i=seen.get(x)||0;seen.set(x,i+1); const t=mod(x,p)+','+i;
 if(!pairs.has(t))pairs.set(t,pairs.size);q.push(pairs.get(t));r.push(i);
 }return {a,q,r};}
 function rank(M,p){let i=0;for(let j=0;M.length&&j<M[0].length;j++){
 const l=M.findIndex((row,k)=>k>=i&&row[j]);if(l<0)continue;
 [M[l],M[i]]=[M[i],M[l]];
 for(let k=i+1;k<M.length;k++){const a=M[k][j],b=M[i][j];if(a)for(let t=j;t<M[k].length;t++)M[k][t]=mod(b*M[k][t]-a*M[i][t],p);}
 i++;}return i;}
 for(const p of [2,3,5,7])for(let z=0;z<1000;z++){
 const X=Array.from({length:2},()=>axis(Array.from({length:6},()=>rand(2*p)),p));
 const U=shape(6),D=shape(6),F=new Set(D.map(j=>X.map((x,i)=>x.q[j[i]]).join(',')));
 const expected=U.filter(e=>F.has(e.join(','))).length;
 const M=D.map(j=>U.map(e=>X.reduce((w,x,i)=>{const r=x.r[j[i]];return r>e[i]?0:mod(w*choose(e[i],r)*mod(x.a[j[i]],p)**(e[i]-r),p);},1)));
 if(rank(M,p)!==expected)throw Error(JSON.stringify({p,X,U,D,expected}));
 count++;
 }
 return count;
}
console.log(verify());
```
