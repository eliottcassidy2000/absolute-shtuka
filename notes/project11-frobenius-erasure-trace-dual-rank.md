# Erased Frobenius copies: exact trace-dual rank and sharp bank sizes

The [Project 11 elimination step M63074](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120) permits applying one prime-field linear functional to the coefficients of a chosen witness for the same fixed input Q. The [consecutive threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1f8bcd43f2b8338f2c8763b05dfe74c691f416/notes/project11-consecutive-frobenius-descent-threshold-20261215.md) uses r consecutive conjugates, where r is the rank of their coefficient space. For arbitrary missing positions there is an exact same-label duality; rank two gives a closed worst-case acquisition rule.

## Trace duality with the same exponent labels

Let L=F_(p^d), sigma be Frobenius, and W⊆L the F_p-span of the coefficients. For each w∈W use the length-d column (sigma^i(w)) at rows i in Z/d. The L-span of these columns is C(W); its dimension r=dim_Fp W is certified by the first r Moore rows. For the finite-field trace pairing put W*=W^perp. Then

```
C(W)^perp = C(W*)   over L, on exactly the same exponent labels.
rank_W(S) = r − |S^c| + rank_W*(S^c).
```

Indeed the dot product of the two columns is the ordinary finite-field trace of their product, hence zero. The trace pairing is perfect even when p divides d: the trace polynomial is nonzero of degree p^(d−1)<|L|, and multiplying by a nonzero element permutes L. Thus the Moore dimensions of the two codes sum to d, proving equality. The kernel of restricting C(W) to S is the shortening of C(W) on S^c, dual there to the restriction of C(W*) to S^c, giving the formula. Consequently the retained conjugates span **all** coefficientwise descended witnesses iff the *missing* rows in the trace-dual space are independent. Both sides calculate the same rank; no assertion about an arbitrary lower-rank span containing a particular field-fixed linear combination is needed.

In codimension one any single erased copy is harmless, uniformly. In codimension two the complete orbit can lose two copies at labels i,j uniformly in W **iff gcd(i−j,d)=1**; this follows from the rank-two calculation below. If d is prime every pair is safe; if d is composite a counterexample is obtained by taking W* spanned by 1 and a non-prime-field element of the corresponding proper subfield. With distinct acquisition labels and codimension two, the least bank size tolerating one arbitrary erasure is d−1 for prime d but d for composite d. At two erasures, even the full bank cannot give a uniform guarantee for composite d. With no erasures d−2 labels always suffice if their two missing labels differ by a unit.

## Rank two: exact protection against missing copies

Take a basis b,c of W and u=c/b; dividing each row by its nonzero first entry shows that row i is effectively (1,sigma^i(u)). If u has degree j over F_p, the same normalized row repeats exactly on every class mod j. Thus S fails for this space iff all its labels lie in one class mod j. A universal S succeeds iff its differences, together with d, have gcd 1, or equivalently S is not contained in a single class modulo any prime dividing d.

More quantitatively, on a weighted bank the exact weighted support distance for this fixed space is its total weight minus the largest weight in one class mod j. A nonzero combination A+B sigma^i(u) can vanish on at most one such class and can be made to vanish on any declared class. The worst case across all rank-two spaces is therefore total weight minus the largest class weight over the primes dividing d: any proper divisor j>1 refines a prime class, and each prime divisor occurs as a degree. This gives a criterion both for robustness to known missing rows and for errors in the known linear evaluation code; it is not a statement that arbitrary corrupt polynomial witnesses can be recognized without knowing their comparison frame.

For unit weights and distinct exponent labels, a bank of n copies survives any f erasures universally iff every class modulo every prime divisor contains at most n−f−1 chosen labels. Write q for the smallest prime divisor of d. Any set of n labels has a class mod q containing at least ceil(n/q), and a consecutive run of n≤d labels simultaneously balances every prime modulus. Thus the exact minimum is **ceil(q(f+1)/(q−1))**, when this is at most d, and impossible otherwise. Example: on degree 6, four consecutive copies are needed to survive one erasure for rank two. The same n works regardless of actual coefficient choices, a stronger requirement than repairing a specific witness after observing its ratio.

## Transfer and scope

This is the trace analogue of the [same-label Pascal complement](https://github.com/eliottcassidy2000/math/blob/53c105af1e6711ebbe9f86c79d167f1fcbd9df91/research/gilbreath_pascal_exact_complement_duality_20261215.md): the matrix map differs, but full recovery is equivalently independence of the erased rows in a named dual carrier. The [strided Frobenius calculation](https://github.com/eliottcassidy2000/math/blob/45aa6e9c3e6059f851d896bd69c5c90bd76b71b1/research/project11-strided-frobenius-exact-hidden-field-descent.md) gives the fixed-subfield mechanism for a single step size; the criterion here allows arbitrary masks and exact erasure budgets. The [Hasse-scale reader](https://github.com/eliottcassidy2000/math/blob/bd4dbbf40a9323392b7af804315ce789a1ec0221/research/project11_short_shear_logarithmic_pade_rank_and_scale_jet_20261215.md) instead protects the degree-bounded read of one polynomial by changing its observations. Neither read constructs a common capped integer witness across primes. Everything here pertains to one chosen witness and its coefficientwise functional space for fixed Q.

Replay: 22,320 subspace/cut comparisons of the trace rank identity over binary extensions of degrees 2 through 6, and every nonempty mask (119 in total) on those five rank-two boards compared with all non-prime-field ratios.

```js
let seed=734;const rand=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>10)%n;};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);let cuts=0,rk2=0;
for(const [d,poly] of [[2,7],[3,11],[4,19],[5,37],[6,67]]){
 let L=1<<d;
 function mul(a,b){let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&L)a^=poly;}return z;}
 const pow=Array.from({length:L},(_,a)=>{let A=[];for(let i=0;i<d;i++){A.push(a);a=mul(a,a);}return A;});
 const inv=Array.from({length:L},(_,a)=>{for(let j=1;j<L;j++)if(mul(a,j)===1)return j;return 0;});
 const tr=(a)=>pow[a].reduce((s,v)=>s^v,0);
 function rowRank(rows){let A=rows.map(a=>a.slice()),t=0;for(let j=0;j<(A[0]?.length??0);j++){let i=A.findIndex((r,i)=>i>=t&&r[j]);if(i<0)continue;[A[i],A[t]]=[A[t],A[i]];for(let k=t+1;k<A.length;k++){let q=mul(A[k][j],inv[A[t][j]]);if(q)for(let h=j;h<A[k].length;h++)A[k][h]^=mul(q,A[t][h]);}t++;}return t;}
 function basis(V){let U=[0],out=[];for(let v of V)if(!U.includes(v)){out.push(v);U=U.concat(U.map(a=>a^v));}return out;}
 for(let t=0;t<180;t++){
  let r=rand(d+1),W=[];while(W.length<r){let v=rand(L);W=basis(W.concat(v));}
  let wt=basis(Array.from({length:L},(_,i)=>i).filter(v=>W.every(w=>tr(mul(v,w))===0)));
  if(wt.length!==d-r)throw Error("trace");
  for(let x=0;x<L;x++){let a=[],b=[];for(let j=0;j<d;j++){if(x>>j&1)a.push(W.map(w=>pow[w][j]));else b.push(wt.map(w=>pow[w][j]));}if(rowRank(a)!==r-b.length+rowRank(b))throw Error("dual");cuts++;}
 }
 for(let x=1;x<L;x++){let S=Array.from({length:d},(_,i)=>i).filter(i=>x>>i&1),g=S.reduce((a,i)=>gcd(a,i-S[0]),d);let full=true;for(let u=2;u<L;u++)if(S.every(j=>pow[u][j]===pow[u][S[0]]))full=false;if(full!==(g===1))throw Error("rank2");rk2++;}
}console.log({cuts,rk2});
```
