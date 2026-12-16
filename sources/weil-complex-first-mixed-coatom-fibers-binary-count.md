# First mixing of two complex Frobenius coatom directions is always binary

Erase complete Galois orbits of prime conductors S for a complex factor of order dividing m, keeping the rank. Suppose S contains at least two primes. Let p<q be its two largest. At the [first mixed-direction rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6686c6353f5da5ba58ceb73c624079c099f9fdfa/sources/artin-complex-coatom-erasure-collision-and-mixed-axis-ranks.md) r=m(p+q−2)/(pq), **every mixed fiber contains exactly two spectra**, even if same-direction fibers at that rank are much larger. The number of mixed fibers is

```
p odd:  2 binom(p,2) binom(q,2)
p = 2:  sum_{k=1}^{floor(q/2)} binom(q,k) binom(q-k,k).
```

These counts keep the named eigenvalues and read slots. At m=30, S={2,5}, rank 15 has 50 mixed binary fibers. Larger fibers at the same rank come only from the [single-direction composition law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70874190c1c1b46aa5370f6771da7c7324515c5e/sources/heraclitus_artin_complex_coatom_all_ranks_one_direction_fibers.md); in particular its maximum-size formula still holds **at** the mixing threshold. If both spectra must have exact order m, in the odd-p case all the mixed fibers counted above already qualify. In the p=2 case none qualify at rank r and the first exact-order mixed pair occurs at rank r+1.

## Equality forces just the two top axes

Use the established integral decomposition of a trade into independent centered lists U_i on erased prime residues. Its least pair rank is half its weighted ℓ¹ norm, which is attained by the positive and negative parts. If there are two odd erased primes, the sparse-list bound strictly chooses the two largest odd primes: the expression 1/p+1/q−2/(pq) strictly decreases in either variable when the other is odd, and a pair including 2 would cost 1/2. A third active direction increases the lower bound strictly: adding its sparse list raises the expected absolute value by (2/s)Pr(X_p+X_q=0)>0 after the convex comparison. In the remaining case S={2,q} there is no third axis.

For two active lists, replace the other one by the sparse list on q. For any integer a, averaging its absolute shift by that list gives |a|+(2/q)[a=0]. If a centered nonzero list has ℓ¹ mass L, the loss in its zero count compared to a sparse list is at most L−2. Thus q>2 forces the first list to be exactly sparse at equality. Reversing the argument forces the other list sparse if p>2. If p=2, averaging against (1,−1) gives max(1,|b|), so the q-list may be any balanced nonzero list of −1,0,1. At the threshold no common padding remains.

## Why no third spectrum can join

For two odd axes denote the trade lists by U=e_a−e_b and V=e_c−e_d. Use E=(U+V)_+ as a base spectrum, with entries repeated m/(pq) times. Its row b and column d are identically zero, and every other row and column contains a zero. No pure move on any axis can preserve nonnegativity, because each slice has a zero and the move has mean zero. Any mixed move at this rank must have the same two axes and must be sparse on both. The zero row b forces the positive row of the move to be b; the zero column d forces the positive column to be d. The intersection of the two negative coordinates must start at height at least two; the only such cell is (a,c). That leaves exactly −U−V and hence only the opposite endpoint. Orienting both pairs of named residues gives 4 possibilities for each unordered row pair and column pair; reverse both to identify the unordered trade.

For p=2 write E's rows as (1+V,0), with V a nonzero balanced ternary list. Its row masses in one p×q copy are (q,0). All possible neighbors have row masses (q(1+a),−qa), with integer a and nonnegative masses. Thus a=0 or −1. For a=0 the bottom row must remain zero and forces the column change to vanish. For a=−1 the top row must vanish and forces the column change to be −V. Fix the first row at residue zero to count each fiber once, obtaining the stated sum.

Both odd-axis endpoints have support over at least two residues on each axis (all but one); the other prime coordinates of m are free inside the repetitions. Their eigenvalues jointly have exact order m. In the binary case the endpoint on the even row lacks the full 2-part of the order, while adding one common primitive eigenvalue makes both exact order. The analysis concerns local finite-order spectral data, not a global realization.

## Exact replay of small collapsed CRT grids

```js
for(const [p,q] of [[2,3],[2,5],[2,7],[3,5]]){
 const R=p+q-2;
 const unit=n=>Array.from({length:n},(_,i)=>i).flatMap(i=>Array.from({length:n},(_,j)=>j===i?null:Array.from({length:n},(_,k)=>k===i?1:k===j?-1:0)).filter(Boolean));
 let B=unit(q);
 if(p===2){B=[];const v=[];const walk=(i,z)=>{if(i===q){if(!z&&v.some(Boolean))B.push(v.slice());return;}for(let b=-1;b<=1;b++){v[i]=b;walk(i+1,z+b);}};walk(0,0);}
 const all=new Map(),choose=(n)=>n*(n-1)/2;
 const A=p===2?[[1,-1]]:unit(p);
 for(const u of A)for(const v of B){
  const f=u.flatMap(x=>v.map(y=>x+y)),C=f.map(x=>Math.max(x,0)),D=f.map(x=>Math.max(-x,0));
  if(C.reduce((x,y)=>x+y)!==R||D.reduce((x,y)=>x+y)!==R)throw Error('rank');
  const key=[C.join(),D.join()].sort().join(':');
  if(all.has(key))continue;all.set(key,1);
  for(const E of [C,D]){
   const row=(Array.from({length:p},(_,i)=>E.slice(i*q,i*q+q).reduce((a,b)=>a+b,0)));
   const col=(Array.from({length:q},(_,j)=>E.reduce((a,b,i)=>a+(i%q===j?b:0),0)));
   let fans=0;
   function compositions(l,K,prefix,cb){if(l===1){cb([...prefix,K]);return;}for(let x=0;x<=K;x++)compositions(l-1,K-x,[...prefix,x],cb);}
   compositions(p,R,[],r=>{
    if(r.some((x,i)=>(x-row[i])%q!==0))return;
    const a=r.map((x,i)=>(x-row[i])/q);
    compositions(q,R,[],c=>{
     if(c.some((x,j)=>(x-col[j])%p!==0))return;
     const b=c.map((x,j)=>(x-col[j])/p);
     if(E.every((x,i)=>x+a[(i/q)|0]+b[i%q]>=0))fans++;
    });
   });
   if(fans!==2)throw Error([p,q,E,fans]);
  }
 }
 if(all.size!==(p===2?B.length:2*choose(p)*choose(q)))throw Error('count');
 console.log([p,q,R,all.size]);
}
```
