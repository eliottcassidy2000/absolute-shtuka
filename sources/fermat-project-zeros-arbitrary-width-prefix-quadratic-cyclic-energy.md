# Exact prefix energy for arbitrary integer grid widths: a cyclic quadratic transform

The [marked prefix carry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01b00a8bd60175b4ac9947c527ab8380095f3e0f/sources/project-zeros-exact-prefix-carry-for-branched-grid-comparisons.md) and [energy-per-class gluing theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2227de0584389423f26de35d03007a783ded2e01/sources/project-zeros-prefix-carry-energy-profile-and-sharp-gluing-gap.md) pin a useful finite record. The previous reachable-carry recurrence assumes nested integer widths. Here the prefix can have **any positive integer inverse widths**, including 1,4,6 followed by a branch of width 7. We determine the exact energy profile without an a priori height cutoff, in one cyclic quadratic min-plus transform per row. This extends rather than replaces maximum-stride and sum-of-strides heights; the observable here is intrinsic squared variance.

## 1. Unnest the prefix without losing integrality

Let w_i>0 be integer masses, q_i>0 integer inverse widths, i=0,...,r. Pin u_0 and choose one reference of the grid representatives with normalized innovations y_j^0=q_j(u_j^0−μ_(j−1)^0), where W_j=Σ_(i<=j)w_i and μ_j is the weighted mean. Preserve those old innovation phases: Δy_j=t_j∈Z. A physical shift is Δu_j=m_j/q_j with m_j∈Z. Subtract the two weighted-mean recurrences:

    m_j = t_j + q_j Δμ_(j−1),
    Δμ_j = Δμ_(j−1) + [w_j/(W_j q_j)] t_j.

Consequently choose

    L = lcm_(j>=1) denominator(w_j/(W_j q_j)),
    c_j = L w_j/(W_j q_j),
    s_j = L Δμ_j,  s_0=0.

Everything is integral. At row j the **only** condition is D_j | s_(j−1), where D_j=L/gcd(L,q_j). Then s_j=s_(j−1)+c_j t_j. Conversely any integer innovations obeying these conditions give actual integral m_j by the displayed recurrence, with the same reference and pinned base. There is no nesting assumption.

In particular the exact reachable subgroup is g_j Z, where g_0=0 and

    g_j = gcd(c_j,lcm(g_(j−1),D_j)),  lcm(0,D)=0.

This is intersection with the next divisibility requirement then addition of a free cyclic direction. Bézout solves the reachability equation recursively. The final suffix grid of physical inverse width Q reads Q s_r/L mod 1. A collection of such widths has ambient cyclic modulus M_r=lcm_Q L/gcd(L,Q). On the reachable subgroup the exact alphabet size is M_r/gcd(M_r,g_r). This handles comparisons across unrelated integer refinements, not only integer ratios with the last prefix width.

## 2. Exact energy profile, no height search

The weighted variance identity in the [many-grid source model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e798bfc665e493981185b43a68d4a7ed8bcab7a0/sources/heraclitus-project-zeros-many-grid-sharp-rectangularity-test.md) gives intrinsic prefix cost

    V=Σ_(j>=1) d_j²(y_j^0+t_j)²,
    d_j²=w_j W_(j−1)/(W_j q_j²).

Retain the backwards moduli M_(j−1)=lcm(M_j,D_j). They are divisors of L and each contains exactly the divisibility checks and branch reads still pending. Start F_0(0)=0, all other states infinite. At step j:
1. Reject old classes not divisible by D_j; min-project the remaining values to residues mod M_j.
2. For the projected G, update
       F_j(x)=min_(t∈Z) [G(x−c_j t)+d_j²(y_j^0+t)²],
   where residues are modulo M_j.

The profile F_r gives exactly the least intrinsic variance for each named combined branch carry. The proof is a straightforward induction on the common integer witness: any old path attaining the recorded minimum can be lifted through a compatible transition, since the prefix divisibility and all remaining reads depend only on its checkpoint class. Conversely every actual lift appears in the recursion. Projection cannot choose different historical representatives for different branches; a single predecessor path is retained for the eventual chosen class. This supplies V_* for the [carry-energy gluing theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2227de0584389423f26de35d03007a783ded2e01/sources/project-zeros-prefix-carry-energy-profile-and-sharp-gluing-gap.md) directly, with no cutoff on physical representative size.

### Exact linear-time cyclic quadratic transform

For a cyclic register of size n, step β=c_j, split into g=gcd(n,β) independent residue orbits. On one orbit label x_i=b+βi mod n, i mod m=n/g. After clearing rational denominators the cost is A t²+B t+C with A>0. For integer i=0,...,m−1 the update is

    A i²+B i+C + min_(s∈Z)[G(x_s)+A s²−B s−2A s i].

Only the representative s closest to i+B/(2A) in each class mod m can matter (G is periodic). Thus s in [floor(B/(2A))−m, floor(B/(2A))+2m−1] is exhaustive. These 3m intercepts define lines with strictly decreasing slopes −2As. Maintain their lower envelope by comparing consecutive intersection positions (integer cross-products); each line is pushed and popped at most once. Evaluate at the ordered i's by advancing one pointer. This yields an exact O(m) arithmetic calculation per orbit, and O(n) total. The cutoff on s is a complete cyclic-lift formula, not an assumed physical height bound. Backpointers give the chosen increment t=i−s.

The complete exact profile uses O(Σ_j M_j) arithmetic operations and O(max M_j) temporary memory, or store all predecessor rows for one witness. This is pseudopolynomial in the finite carry alphabet (the lcm can be large), not a polynomial-in-bit-length or cross-prime complexity claim. Rational affine marks give rational coefficients, so all comparisons can be exact integers as in the replay. Real marks admit the same mathematical envelope with exact real arithmetic.

## 3. When a branch sees only the last innovation

Immediately before the last prefix row j=r, admissibility requires q_r Δμ_(r−1) integral. Therefore q_r Δμ_r mod 1 is exactly w_r t_r/W_r mod 1, independently of every earlier innovation, even for a nonnested prefix. For suffix widths that are integer multiples λ_i q_r, the joint phase register is

    B_last=lcm_i W_r/gcd(W_r,λ_i w_r),

read from t_r mod B_last. In particular the integer-ratio branch alphabet depends only on the final mass and total mass; earlier rows can affect the exact physical lift and intrinsic variance but not the phase. Since t_r is freely choosable after an admissible prefix, the optimum energy per class is the unconditional minimum over all earlier innovations plus the single last-coordinate squared cost in that residue class.

For nested prefix ratios a_(j+1)=q_(j+1)/q_j, there is an even simpler description of the feasible difference lattice: t_j for j<r is independently divisible by W_j/gcd(W_j,a_(j+1)w_j), while t_r is free. This follows by applying the previous integral normalized mean at row j and requiring the next integral shift; the old mean term multiplied by a_(j+1) remains integral. It explains why the earlier gcd-lcm recurrence, while important for absolute physical carry, collapses modulo the last total mass.

For a two-row prefix with masses (W−1,1), centered marks, and W=ab with coprime a,b, branches λ=a,b have separate energy ceilings d_r² floor(b/2)² and d_r² floor(a/2)². Joint coverage needs d_r² floor(ab/2)². The ratio to the larger separate ceiling grows like min(a,b)². This is a worst-class energy statement (not a maximum physical stride cap). Sharing the residue does not make the independent minimal lifts agree.

## 4. Two sharp nonnested branch examples

**A. Nonnested prefix (1,4,6); unit masses; centered old innovations.** Here t_1 must be divisible by 4, t_2 is free. For branch inverse width 7, the phase 1/2 is realized by either t_1=4,t_2=0 or t_1=0,t_2=9. The former costs exactly 1/2 (representatives 0,1,1/2), the latter 3/2 (representatives 0,0,3/2). No cheaper representative exists: t_1=0 requires |t_2|≥9, a nonzero t_1 costs at least 1/2. Therefore the earlier innovation cuts this prescribed energy by a factor three. The suffix width 7 is not an integer multiple of 6, so it sees an earlier integral carry that a nested read would lose.

**B. Nested prefix (1,3,6); masses (1,1,3); centered innovations; suffix inverse width 8.** Here t_1,t_2 are free, q_r Δμ_r=t_1+3t_2/5. The branch phase is 4t_1/3+4t_2/5 mod1; 15 distinct classes occur, of which only five can be supplied by the last innovation alone. For b=5t_1+3t_2 mod15 the exact energy is t_1²/18+t_2²/30 with the nearest t_1≡2b mod3 and t_2≡2b mod5. On denominator 90 the 15 costs are

    0,17,8,3,17,5,12,8,8,12,5,17,3,8,17.

Worst cost 17/90. This is a small literal CRT interaction of two weighted registers, neither an independently optimized pair of local models nor a claim about the original arithmetic source.

## 5. Source dependency and boundary

Rechecked the pinned [original M06609.lean](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105). w037161 bounds a finite-measure squared-displacement integral when the absolute displacement is uniformly bounded. w756577 applies it to one rounding v189190 using w952491; w363269 applies the same inequality to a two-sided order restriction via the pairing measure w663959 and w375710. w805022 is the clipping convergence lemma. These are exactly the scalar prerequisites. They do **not** provide a common nested or nonnested chart with integral representatives shared across actual prime comparisons. The model supplies an exact computation if such a chart, masses, widths, and normalized phase marks can be exhibited. No arithmetic descent or entropy dominance is inferred.

## Replay

The transform was checked against direct quadratic convolution in 1,800 random finite cyclic cases, including disjoint subgroups and unreachable states. The backwards checkpoint reduction was checked against unreduced propagation in 1,024 random rational-mark arbitrary-width grids (725 also against direct convolution). Maximum L in those tests was 21,600. The code uses exact BigInt scores; finite array indices and deliberately small tested integers use JS Numbers.

```js
const mod=(a,m)=>(a%m+m)%m,gcd=(a,b)=>b?gcd(b,a%b):a,fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
function fast(F,beta,A,B,C){
 const n=F.length,g=gcd(mod(beta,n),n),m=n/g,out=Array(n).fill(null),back=Array(n).fill(0);
 const L=Number(fl(B,2n*A));
 for(let b=0;b<g;b++){
  const idx=s=>mod(b+beta*mod(s,m),n),h=[];
  const bad=(x,y,z)=>(y.c-x.c)*(y.m-z.m)>=(z.c-y.c)*(x.m-y.m);
  for(let s=L-m;s<L+2*m;s++){
    let f=F[idx(s)];if(f===null)continue;let S=BigInt(s),line={s,m:-2n*A*S,c:f+A*S*S-B*S};
    while(h.length>=2&&bad(h.at(-2),h.at(-1),line))h.pop();h.push(line);
  }
  if(!h.length)continue;
  let j=0;for(let t=0;t<m;t++){
   let X=BigInt(t),evalL=l=>l.c+l.m*X;
   while(j+1<h.length&&evalL(h[j+1])<=evalL(h[j]))j++;
   out[idx(t)]=A*X*X+B*X+C+evalL(h[j]);back[idx(t)]=t-h[j].s;
  }
 }
 return {out,back};
}
function slow(F,beta,A,B,C){
 let n=F.length,center=Number(fl(-B,2n*A)),out=Array(n).fill(null);
 for(let i=0;i<n;i++)for(let z=center-n;z<=center+n;z++){
  let v=F[mod(i-beta*z,n)];if(v===null)continue;let Z=BigInt(z),w=v+A*Z*Z+B*Z+C;
  if(out[i]===null||w<out[i])out[i]=w;
 }return out;
}
const lcm=(a,b)=>a/gcd(a,b)*b;
function profile(w,q,y,Q,reduce=true,method=fast){
 const r=w.length-1,W=[];let h=0;for(let x of w){h+=x;W.push(h)}
 let L=1,K=1;for(let j=1;j<=r;j++){L=lcm(L,W[j]*q[j]/gcd(w[j],W[j]*q[j]));K=lcm(K,4*W[j]*q[j]*q[j])}
 const M=Array(r+1);M[r]=Q.reduce((a,b)=>lcm(a,L/gcd(L,b)),1);
 if(reduce){for(let j=r;j>0;j--)M[j-1]=lcm(M[j],L/gcd(L,q[j]))}else M.fill(L);
 let F=Array(M[0]).fill(null);F[0]=0n;
 for(let j=1;j<=r;j++){
  let G=Array(M[j]).fill(null),den=L/gcd(L,q[j]);
  for(let s=0;s<F.length;s++)if(s%den===0&&F[s]!==null){let k=s%M[j];if(G[k]===null||F[s]<G[k])G[k]=F[s]}
  let c=BigInt(K/(4*W[j]*q[j]*q[j])*w[j]*W[j-1]),n=BigInt(y[j-1]);
  F=method(G,mod(L*w[j]/(W[j]*q[j]),M[j]),4n*c,4n*c*n,c*n*n).out;
 }
 let B=Q.reduce((a,b)=>lcm(a,L/gcd(L,b)),1),G=Array(B).fill(null);
 for(let s=0;s<F.length;s++)if(F[s]!==null&&(G[s%B]===null||F[s]<G[s%B]))G[s%B]=F[s];
 return {L,K,M,out:G};
}
let seed=1701,ran=n=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)%n,checks=0;
for(let n=1;n<=90;n++)for(let t=0;t<20;t++){let beta=ran(4*n),A=BigInt(1+ran(20)),B=BigInt(ran(201)-100),C=BigInt(ran(40)),F=Array.from({length:n},()=>ran(4)===0?null:BigInt(ran(500)-100));let a=fast(F,beta,A,B,C),b=slow(F,beta,A,B,C);if(a.out.some((v,i)=>v!==b[i]))throw Error('convolution');checks++}
seed=19;let count=0,slowCount=0,max=0;
for(let k=0;k<1024;k++){let r=1+ran(3),w=Array.from({length:r+1},()=>1+ran(3)),q=[1,...Array.from({length:r},()=>1+ran(5))],y=Array.from({length:r},()=>ran(5)-2),Q=[1+ran(9),1+ran(9)];let a=profile(w,q,y,Q),b=profile(w,q,y,Q,false);if(a.out.some((x,i)=>x!==b.out[i]))throw Error('reduce');if(a.L<=90){let c=profile(w,q,y,Q,false,(F,x,A,B,C)=>({out:slow(F,x,A,B,C)}));if(a.out.some((x,i)=>x!==c.out[i]))throw Error('slow');slowCount++}max=Math.max(max,a.L);count++}
let a=profile([1,1,1],[1,4,6],[0,0],[7]),b=profile([1,1,3],[1,3,6],[0,0],[8]);
if(a.out[a.L/2]*2n!==BigInt(a.K))throw Error('half phase');
if(b.out.map(x=>String(x*90n/BigInt(b.K))).join()!=='0,17,8,3,17,5,12,8,8,12,5,17,3,8,17')throw Error('CRT profile');
console.log({checks,count,slowCount,max});
```

Three archive lenses: [additive inverse towers min-plus period envelope](https://github.com/eliottcassidy2000/math/commit/7d5364b2829cc3451b1ae37923641a59a1890f65) suggests retaining only pending divisibility constraints; [Zeckendorf weighted cycle independence](https://github.com/eliottcassidy2000/math/commit/bf43e53e41a80db15bc8dc49950ab2098aaefad5) suggests separating cycle state from weight; [AMM12592 Archimedean threshold interiority](https://github.com/eliottcassidy2000/math/commit/0ed2c551a9c251fde0c91f3fc583e195fed182ef) suggests checking nearest-lift boundary cases instead of reading a fitted optimum. Here exact convex hull and modular recurrences supply the proof, not these analogies.
