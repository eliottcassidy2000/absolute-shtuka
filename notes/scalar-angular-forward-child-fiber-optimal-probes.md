# Exact forward probe banks for one deeper angular digit

The [pair-visibility theorem](https://github.com/eliottcassidy2000/math/blob/9304b95a15bf64e48c3a12967169a1dfd522379f/research/scalar-angular-integral-forward-pair-visibility-all-depths.md) allows the whole angular read family. Here, in balanced rank two, suppose the depth-\((h-1)\) quotient address including its allowed tame phase is already known without error, with \(2\le h\le a\). Only **individual named conductor-\(h\) rows** are available for new reads, each at most once. For a nontrivial weight \(\eta=\omega^j\), put \(K=\ker\eta\subset\mathbb F_p^\times\). Let \(k_{p,j}(\delta)\) be the minimum number of distinct centers \(c\in\mathbb F_p\) for which the code \(t\mapsto(\eta(t-c))_c\), with \(\eta(0)=0\), has minimum Hamming distance \(\delta\). The exact minimum fixed bank size for \(e\) lies and \(s\) erasures is
\[
(p+1)p^{h-2}k_{p,j}(2e+s+1).
\]
This is an incremental fixed bank, independent of the known address. It is not the optimal adaptive cost or cost for arbitrary linear-combination queries.

## Why each parent pays its own bill

Identify conductor-\(h\) rows with primitive linear forms on \((\mathbb Z/p^h)^2\) up to unit generator choice. Multiplying a row by a unit merely recodes its symbols. It reads \(\eta(\ell(x)/p^{h-1})\) if divisible by \(p^{h-1}\), and otherwise zero.

Fix a primitive depth-\((h-1)\) address and its tame phase. Its \(p\) children can be written, in a unit coordinate chart, as \(u(1,z+p^{h-1}t)\) with the same fixed unit \(u\). The only conductor-\(h\) probes which can distinguish them are above the **one** depth-\((h-1)\) line of forms annihilating the parent. The \(p\) lifts of that line give exactly the translated-character code on \(t\), up to fixed recoding. All other rows are zero throughout the fiber. As the parent varies, the annihilating line traverses the \((p+1)p^{h-2}\) row fibers. Each therefore requires \(k_{p,j}(\delta)\) probes. Take an optimal translated-character bank in each fiber.

This already handles primitive addresses. For a nonprimitive address, align two representatives by an allowed unit so that \(x-y=p^{h-1}z\). If both are divisible by \(p^{h-1}\), their effective values lie in \(\mathbb F_p^2\), where all primitive row directions distinguish the different tame orbits. The selected bank contains at least \(\delta\) rows in a fiber extending any one distinguishing mod-p direction, and these rows are all identical on this comparison. Otherwise write \(x=p^t w\) with \(1\le t<h-1\) and \(w\) primitive. If \(z\) is parallel to \(w\) modulo p, the two samples are already equivalent by a wild unit \(1+c p^{h-1-t}\). If not, choose a primitive form annihilating \(w\) modulo \(p^{h-t}\) and reading \(z\) nontrivially modulo p. This is possible in rank two by completing \(w\) to a basis. Since \(h-t\le h-1\), every row in some depth-\((h-1)\) fiber gives zero on \(x\) and a nonzero symbol on \(y\). Again all selected rows in that fiber contribute to distance. This proves sufficiency without assuming the samples primitive.

## Finite-line consequences

For distinct inputs \(x,y\), the centers at which their answers agree are exactly those solving \(x-c=g(y-c)\) with \(g\in K\setminus\{1\}\); there are \(|K|-1\). Thus no fixed bank can reach distance above \(p-|K|+1\), and at that distance all p centers are necessary (deleting any center removes a differing read for some pair). If \(|K|=1\), the exact local cost is \(\delta\). If \(|K|=2\), it is \(\delta+1\) in the feasible range, since the sole collision center is the midpoint and every center occurs as a midpoint.

For the quadratic weight, the exact clean local costs at primes 3,5,7,11,13,17,19,23,29,31,37,41 are respectively 1,2,3,3,4,4,5,5,6,5,5,7. In particular the first extra digit costs exactly 12 fixed probes at p=5, and 24 at p=7. Any set of at least two centers can be affinely normalized to contain 0 and 1; the replay checks remaining subsets by their exact unresolved-pair bitsets and then verifies the complete angular comparison at four small boards.

```js
function best(p,j){
 const m=x=>(x%p+p)%p; const w=Array.from({length:p},(_,a)=>{let x=1;for(let i=0;i<j;i++)x=x*a%p;return x;});
 const coll=Array(p).fill(0n);let bit=1n;
 for(let a=0;a<p;a++)for(let b=a+1;b<p;b++,bit<<=1n)
  for(let t=0;t<p;t++)if(w[m(a-t)]===w[m(b-t)])coll[t]|=bit;
 if(!coll[0])return [0];
 const pick=(l,k,c,s)=>{
  if(!k)return c===0n?s:null;
  for(let t=l;t+k<=p;t++){const q=pick(t+1,k-1,c&coll[t],[...s,t]);if(q)return q;}
  return null;
 };
 for(let k=2;k<=p;k++){const q=pick(2,k-2,coll[0]&coll[1],[0,1]);if(q)return q;}
 throw Error("not separated");
}
const mods=(x,p)=>(x%p+p)%p;
function replay(p,h){
 const j=(p-1)/2,P=p**h,Q=P/p;const centers=best(p,j);
 const wt=Array.from({length:p},(_,x)=>{let y=1;for(let i=0;i<j;i++)y=y*x%p;return y;});
 const U=Array.from({length:P},(_,i)=>i).filter(u=>wt[u%p]===1);
 const key=(x,y,m)=>Math.min(...U.map(u=>(x*u%m)*m+y*u%m));
 let rows=[];
 for(let a=0;a<Q;a++)for(const t of centers)rows.push([1,a+Q*t]);
 for(let a=0;a<Q;a+=p)for(const t of centers)rows.push([a+Q*t,1]);
 const by=new Map();
 for(let x=0;x<P;x++)for(let y=0;y<P;y++){
  const k=key(x,y,Q)+":"+rows.map(([u,v])=>{const z=(u*x+v*y)%P;return z%Q?0:wt[z/Q]}).join(",");
  const expected=key(x,y,P);
  const seen=by.get(k);if(seen!==undefined&&seen!==expected)throw Error("alias");
  by.set(k,expected);
 }
 return [rows.length,by.size];
}
const L=[3,5,7,11,13,17,19,23,29,31,37,41];
if(String(L.map(p=>best(p,(p-1)/2).length))!=="1,2,3,3,4,4,5,5,6,5,5,7")throw Error("finite line");
console.log([replay(3,2),replay(5,2),replay(7,2),replay(3,3)]);
```

The result concerns the scalar forward observer and does not identify a projective Lean readout.
