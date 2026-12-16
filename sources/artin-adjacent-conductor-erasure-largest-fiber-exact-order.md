# Largest complex Artin trace fiber after a consecutive conductor erasure

Let \(m=p^J\). Encode a complex representation of the cyclic group by the nonnegative eigenvalue multiplicities \(x_i\), \(i\bmod m\), of total rank \(R\). The menu remembers the traces at one generator of each conductor and erases \(p^a,p^{a+1},\dots,p^b\), with \(1\le a\le b\le J\). The rank is still known. Because multiplicities are integers, equality of one trace at a conductor is equality at every Galois conjugate at that conductor.

Put \(L=p^{J-b}\), \(B=p^{a-1}\), \(K=p^{b-a+1}\), \(S=\lfloor R/L\rfloor=Bq+t\), \(0\le t<B\), and \(C(s)=\binom{s+K-1}{K-1}\). The largest fiber at every rank is
\[
 C(q)^{B-t} C(q+1)^t.
\]
In the exact-order-\(m\) sector, the same formula holds at positive rank except when \(a=1\) and \(L\mid R\). In that case it is
\[
 C(S)-\binom{S+K/p-1}{K/p-1}.
\]
At rank zero the exact-order sector is empty. Example: order 16, erase conductors 2 and 4, rank 8. The largest fiber has ten members, seven of exact order 16. Erase 4 and 8 instead: the largest fiber has one hundred members, and a fiber of that size can consist entirely of exact-order factors.

## Proof

Fourier inversion says the difference of two arrays in one fiber is constant on each residue class mod \(p^b\): the only possible nonzero Fourier modes are the erased conductors. Vanishing at all conductors \(\le p^{a-1}\), including the fixed rank, is exactly the condition that the sum of these constants over the \(K\) subgroups over each class mod \(p^{a-1}\) is zero. The converse follows from the same two tests.

Subtract the smallest coordinate within each mod-\(p^b\) subgroup. The resulting nonnegative baseline is fixed throughout the fiber and has one zero per subgroup. The residual variables are the subgroup minima, all nonnegative, independently composing a fixed nonnegative sum \(s_i\) over the \(K\) subgroups of each outer class. In particular this gives the size of **every** fiber: \(\prod_i C(s_i)\). Each unit of \(s_i\) costs \(L\) in rank. A baseline of total \(R\bmod L\) is realizable by placing it at one coordinate if nonzero (then \(L>1\)). So the largest total \(\sum s_i=S\) is achievable. Increasing any subtotal helps, and the ratio \(C(s+1)/C(s)=(s+K)/(s+1)\) decreases with \(s\); moving one unit from a larger to a smaller subtotal as long as they differ by at least two can only increase the size.

Exact order means some coordinate with \(p\nmid i\) is occupied. A nonzero remainder can be placed at a unit coordinate in the baseline. With zero remainder and \(a\ge2\), assign a positive subtotal to a unit outer class; its entire fiber then has exact order. If \(a=1\) and the baseline is zero, the nonunits occupy exactly \(K/p\) of the subgroups, so remove their compositions. Any nonzero baseline instead costs at least one layer of weight \(L\), giving at most \(C(S-1)\). Pascal's identity gives \(C(S)-C(S-1)=\binom{S+K-2}{K-2}\ge \binom{S+K/p-1}{K/p-1}\), since \(K-2\ge K/p-1\). Hence spending a layer on the baseline cannot improve the stated result.

The local reconstruction object is a **ledger of subgroup contrasts and outer reserves**. The contrasts are retained differences and the reserve is an integer, not a Gaussian approximation. Gluing disjoint outer classes balances reserves but does not alter contrasts or turn different eigenvalue multiplicities into the same marked object. This is an exact local model for information lost under forgetting a band of Frobenius traces, not a construction of the arithmetic gluing across primes.

## Exact replay

The following enumerates 88,172 histograms across 226 rank/menu cases, both exact-order and unconstrained. Reducing a trace polynomial by \(\Phi_{p^j}\) gives integer keys; no numerical roots of unity are used.

```js
function replay(p,J,R){
 const m=p**J,bin=(n,k)=>{let s=1;for(let j=1;j<=k;j++)s=s*(n+1-j)/j;return s;};
 const tests=[]; for(let a=1;a<=J;a++)for(let b=a;b<=J;b++)tests.push({a,b,F:new Map(),X:new Map()});
 const x=Array(m).fill(0);let hist=0;
 function go(i,left,unit){
  if(i<m-1){for(let c=0;c<=left;c++){x[i]=c;go(i+1,left-c,unit||(i%p!==0&&c>0));}return;}
  x[i]=left;unit||=i%p!==0&&left>0;hist++;
  const trace=[[]];for(let j=1;j<=J;j++){
   const d=p**j,s=d/p,z=Array(d).fill(0);for(let t=0;t<m;t++)z[t%d]+=x[t];
   const y=[];for(let k=0;k<d-s;k++)y.push(z[k]-z[k%s+d-s]);trace.push(y);
  }
  for(const {a,b,F,X} of tests){const t=trace.filter((_,j)=>j<a||j>b).join('/');F.set(t,1+(F.get(t)||0));if(unit)X.set(t,1+(X.get(t)||0));}
 }
 go(0,R,false);for(const {a,b,F,X} of tests){
  const K=p**(b-a+1), B=p**(a-1), L=p**(J-b), S=Math.floor(R/L), q=Math.floor(S/B), t=S%B;
  const pred=bin(q+K-1,K-1)**(B-t)*bin(q+K,K-1)**t;
  const exact=R===0?0:a===1&&R%L===0?pred-bin(S+K/p-1,K/p-1):pred;
  const best=M=>Array.from(M.values()).reduce((a,b)=>Math.max(a,b),0);
  if(best(F)!==pred||best(X)!==exact)throw Error(JSON.stringify({p,J,R,a,b,pred,exact,F:best(F),X:best(X)}));
 }return hist;
}
let n=0,t=0;
for(const [p,j,r] of [[2,1,8],[2,2,8],[2,3,7],[2,4,5],[3,1,8],[3,2,6],[3,3,4],[5,1,6],[5,2,4]])for(let R=0;R<=r;R++){n+=replay(p,j,R);t+=j*(j+1)/2;}
console.log({n,t});
```
