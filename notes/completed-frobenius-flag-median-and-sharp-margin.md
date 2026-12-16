# A monotone Frobenius repair for flags, and its sharp margin

This extends the [same-prime fixed-locus and rank-median theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md) in the decoded Project Zeros interface. Work in one arity of its complete bounded measured lattice, with finite strictly monotone modular mass μ, and H the compact coefficient-Galois group. The H-fixed locus is the smaller-field chart closure by that theorem. No comparisons between different primes or proof compilation are asserted.

For 0<θ<1 let P_θ(X) be the greatest maximizer of
```
J_(X,θ)(Y) = I_X(Y) − θ μ(Y),      I_X(Y)=∫ μ(Y ∧ gX) dg.
```
The supermodularity and attainment argument for θ=1/2 works unchanged for every θ: subtracting a modular function does not affect supermodularity, and the increasing join and decreasing tail-limit argument applies to the continuous objective. Invariance of the objective makes the greatest maximizer fixed. If X is already fixed, then X is the unique maximizer: splitting μ(Y) at Y∧X gives a reward of 1−θ inside X and a strict penalty θ outside. Thus P_θ is a canonical retraction onto the fixed locus.

## Nested repairs without paying twice

For A≤B and C≤D in a modular lattice,
```
μ(B∧D)−μ(A∧D) ≥ μ(B∧C)−μ(A∧C).
```
Indeed (A∧D)∨(B∧C)≤B∧D and the two terms intersect in A∧C. Apply this orbitwise. For X≤X′ it says the increment I_X′−I_X increases with the choice variable. Consequently X≤X′ implies P_θ(X)≤P_θ(X′). In detail set A=P_θ(X), B=P_θ(X′), J=A∨B, M=A∧B. Supermodularity and the increasing increment yield
```
J_(X′,θ)(J)−J_(X′,θ)(B)
≥ J_(X,θ)(J)−J_(X,θ)(B)
≥ J_(X,θ)(A)−J_(X,θ)(M) ≥0.
```
Thus J is also an X′ maximizer and B is the greatest such maximizer, so J=B. The identical argument with the increment (η−θ)μ proves P_η(X)≤P_θ(X) when θ≤η.

At θ=1/2 the projection is a nearest descended element. Therefore an entire nested flag X₁≤⋯≤X_k has a descended nested flag that attains all individual nearest distances simultaneously. In particular for any nonnegative weights, minimizing the weighted sum of rank distances among nested descended flags gives exactly the sum of the independent optimum costs. There is no extra cost for nesting. This is a statement about a flag in one measured lattice, not about preserving assigned ranks, self-dual conventions, or a choice of linear bases.

## Sharp tradeoff when the input changes

For θ<η and arbitrary X,X′, put A=P_θ(X), B=P_η(X′), M=A∧B and Δ=μ(B)−μ(M). Then
```
(η−θ) Δ ≤ μ(X′)−μ(X∧X′).
```
Indeed J_(X,θ)(A∨B)≤J_(X,θ)(A), so supermodularity gives I_X(B)−I_X(M)≤θΔ. Also I_X′(B)−I_X′(M)≥ηΔ since B maximizes J_(X′,η). The difference between the two increments is at most μ(X′)−μ(X∧X′). To see this, insert X∧X′ as a common input. The increasing-increment inequality makes both comparisons nonnegative; and for an increase U≤U′ the gain at B alone is at most μ(U′)−μ(U), by modularity, while the gain at M is nonnegative. Integrate over the orbit. This is a directed rank-leakage bound, not a symmetric Lipschitz estimate at a single fixed threshold.

The constant is sharp already for a cyclic normal-basis orbit of D coordinate lines as used in the fixed-locus note. For X a span of r of these lines, every invariant Y satisfies I_X(Y)≤(r/D)μ(Y): choose any fixed coordinate order and assign pivots to Y, so rank(Y∩gX) is at most the number of its pivots in the rotated coordinate subset. Each pivot is counted in r of the D shifts. Equality holds for the full space. Thus P_θ(X) is top if θ≤r/D, and zero otherwise (including the greatest-maximizer convention at equality). Let X′ add one line; take θ down toward r/D from above and η=(r+1)/D. In normalized rank, Δ=1 while the input directed rank is 1/D, so the sharp constant is approached. At the *same* threshold 1/2 in even D, adding just one line from r=D/2−1 makes the canonical output jump from zero to top. A universal same-threshold Lipschitz estimate for this greatest repair is impossible.

## Finite check

The cyclic coordinate permutation on F₂^4 provides a small exact measured-lattice test (not a Lean build). All 67 subspaces give 2,565 nested comparisons and 44,890 positive-margin comparisons.

```js
const p=2,D=4,N=1<<D;
function add(x,B){for(let k=D-1;k>=0;k--)if((x>>k)&1){if(B[k])x^=B[k];else{B[k]=x;return;}}}
function span(U){let B=Array(D).fill(0);for(const x of U)add(x,B);let a=[0];for(const x of B)if(x)a=a.concat(a.map(y=>y^x));return a.reduce((m,x)=>m|(1<<x),0);}
const all=new Set([1]);
for(let v=1;v<N;v++)for(const U of [...all]){let a=[];for(let x=0;x<N;x++)if(U>>x&1)a.push(x);all.add(span([...a,v]));}
const S=[...all],rank=U=>Math.log2([...Array(N).keys()].filter(j=>U>>j&1).length);
const rot=U=>{let v=0;for(let x=0;x<N;x++)if(U>>x&1)v|=1<<(((x<<1)|(x>>(D-1)))&(N-1));return v;};
const orbit=U=>{let a=[];for(let i=0;i<D;i++){a.push(U);U=rot(U);}return a;};
const join=(A,B)=>span([...Array(N).keys()].filter(x=>(A|B)>>x&1));
let R=S.map(X=>Array.from({length:D+1},(_,t)=>{
 const o=orbit(X);let k=-Infinity,A=1;
 for(const Y of S){const q=o.reduce((v,g)=>v+rank(Y&g),0)-t*rank(Y);
  if(q>k){k=q;A=Y;}else if(q===k)A=join(A,Y);
 }
 if(rot(A)!==A)throw Error('fixed');return A;
}));
let isotone=0,bound=0;
for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)for(let s=0;s<=D;s++)for(let t=s;t<=D;t++){
 const A=R[i][s],B=R[j][t];
 if(S[i]===(S[i]&S[j])&&s===t){if(A!==(A&B))throw Error('order');isotone++;}
 if(s<t){if((t-s)*(rank(B)-rank(A&B))>D*(rank(S[j])-rank(S[i]&S[j])))throw Error('margin');bound++;}
}
console.log({subspaces:S.length,isotone,bound});
```
