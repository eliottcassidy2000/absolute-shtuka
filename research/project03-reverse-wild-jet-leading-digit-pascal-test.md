# The leading digit of the reverse wild-jet denominator

[Hardy's marked comparison](https://github.com/eliottcassidy2000/math/blob/c2661ba60e67a568567e8fee859129e0b140f96a/research/hardy-project03-marked-wild-jet-lattice-denominator.md) gives the exact forward budget W(N)=v_R(p)[(s−k)N+v_p(N!)] when k<s and a matching common upper bound. The reverse direction reaches W(N) **if and only if a residue-field Pascal recursion produces a nonzero matrix**. The test is independent of the higher digits of the unit roots and of the size of the wild deficit s−k. In particular only grades whose base-p digits are bounded digitwise by N can affect the test. It decides whether the reverse cost drops at least one uniformizer digit, not how many digits are saved when it drops.

## The residue computation

Use the same assumptions: characteristic-zero DVR, offset stride ℓ with v_p(ℓ)=k<s=v_p(d), common unit β=α_i^d, pairwise distinct r_i=α_i^ℓ in the residue field, at least two branches, and N the largest retained grade. Set I_h={i:m_i>h}. Let V_h=(r_i^a) have rows indexed by I_h and columns 0≤a<|I_h|. For j<h write D_hj=(r_i^a a^(h−j)), with rows indexed by I_h and columns 0≤a<|I_j|. Every entry here is in the residue field. Compute

    R_0 = V_0^(-1),
    R_h = −V_h^(-1) Σ_{0≤j<h} binom(h,j) D_hj R_j.

Then the reverse budget is W(N) exactly when R_N is nonzero. By Lucas, the recursion for R_N only visits digitwise subindices of N. There are at most ∏(N_i+1) such grades, and at most ∏((N_i+1)(N_i+2)/2) comparable grade pairs, where N_i are the base-p digits. One need not invert the entire rational jet matrix. Use the face test in the [Gilbreath work](https://github.com/eliottcassidy2000/math/blob/6faca1e258b64c4a10a01b4c0c61fb35f989b456/research/littlewood-gilbreath-three-cube-prime-odd-budget.md) as an analogy for the actual common mechanism here: binomial reduction discards grade chains outside the digitwise order, rather than assuming they are independent.

## Proof

Let G be the matrix taking the offset columns into split coordinates in the graded y chart of Hardy's proof. Set u=(p^(s−k)ℓ/d)/β, a unit, and L_t=p^((s−k)t)t!·u^(−t). The valuation of L_t is W(t). A (row h, column j) block of G is obtained from the coefficient of y^(h−j) in α_i^(ℓa)(1+y/β)^(ℓa/d). Multiplying this block by L_(h−j) and reducing gives exactly D_hj for h>j: after clearing the factorial, all corrections to the leading factor a are divisible by p. The diagonal reductions are V_h. No unit α_i^ℓ has been replaced by a residue before this normalization.

Write H_h=(G^(-1))_(h,0); by the common upper bound L_h H_h is integral. In the equation GH=I in the zero-th block column, multiply grade h by L_h. In its j-th term factor out L_(h−j) and L_j. Their quotient into L_h is the integer binom(h,j); the p powers and unit powers cancel exactly. Reduction now gives the displayed recursion for the residue of L_h H_h. Since W(t) is strictly increasing, the only block of G^(-1) with enough grade difference to attain W(N) is (N,0). Its normalized residue vanishes precisely when every entry has smaller denominator. N=0 is just the unit grade-zero case.

Two checks beyond the prime-power corollary:

- If all lengths are equal, G is the same constant Vandermonde followed on its columns by multiplication by (1+y/β)^(ℓa/d). Its inverse uses (1+y/β)^(−ℓa/d), so at a=1 the top denominator is attained for **every** N.
- For exactly two branches and lengths (N+1,1), every positive grade has only a=0, so there are no lower off-diagonal blocks except from grade zero. The direct top block has full reverse cost for every N as well. With lengths (5,2), p=3, the carried grade-one term can instead cancel the deepest digit, as in Hardy's example.

This is a local marked-lattice result, consistent with the [spaced-offset Smith comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/project03-wild-offset-tame-stride-splitting.md). It does not establish compatibility of marked frames across different primes or any global gluing.

## Replay

The exact rational matrix and inverse are adapted from Hardy's linked replay. The residue recurrence independently agrees on whether the reverse bound is sharp in 702 cases with roots ±1, primes 3, 5, 7, and both equal and ragged lengths through 12.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function R(a,b=1n){if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>R(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b];
const mul=([a,b],[c,d])=>R(a*c,b*d);
const div=(x,[a,b])=>mul(x,R(b,a));
const z=()=>[0n,1n],one=()=>[1n,1n];
const vp=(a,p)=>{if(!a)return Infinity;let n=0;while(a%p===0n){a/=p;n++}return n};
const val=([a,b],p)=>vp(a,p)-vp(b,p);
function C(A,B,n){let v=one();for(let i=0;i<n;i++)v=mul(v,R(A-B*BigInt(i),B*BigInt(i+1)));return v}
function inv(M){
 let m=M.length;
 const W=M.map((row,i)=>[...row,...Array.from({length:m},(_,j)=>i===j?one():z())]);
 for(let j=0;j<m;j++){
 const h=W.findIndex((row,i)=>i>=j&&row[j][0]);if(h<0)throw Error('singular');
 [W[h],W[j]]=[W[j],W[h]]; const d=W[j][j];
 W[j]=W[j].map(x=>div(x,d));
 for(let i=0;i<m;i++)if(i!==j&&W[i][j][0]){
 const f=W[i][j];W[i]=W[i].map((x,k)=>add(x,neg(mul(f,W[j][k]))));
 }
 }return W.map(row=>row.slice(m));
}
function compare(p,d,l,m){
 const rows=[],cols=[];
 for(let j=0;j<Math.max(...m);j++){
   const active=m.map((x,i)=>i).filter(i=>j<m[i]);
   for(const i of active)rows.push([j,i]);
   for(let a=0;a<active.length;a++)cols.push([j,a]);
 }
 const G=rows.map(([g,i])=>cols.map(([j,a])=>{
   if(g<j)return z();
   const x=C(BigInt(l*a),BigInt(d),g-j);
   return i===1&&l*a%2?neg(x):x;
 }));
 const size=M=>Math.max(0,...M.flat().map(x=>-val(x,BigInt(p))));
 return [size(G),size(inv(G))];
}

function critical(p,m){
 const V=(h)=>m.map((n,i)=>[n,i]).filter(([n])=>h<n).map(([,i])=>i);
 const md=x=>(x%p+p)%p;
 const N=Math.max(...m)-1;
 const F=[];
 const C=Array.from({length:N+1},()=>[]);
 for(let h=0;h<=N;h++)for(let j=0;j<=h;j++)C[h][j]=(j===0||j===h)?1:md(C[h-1][j-1]+C[h-1][j]);
 const pw=(a,b)=>{let v=1;while(b-- >0)v=md(v*a);return v;};
 for(let h=0;h<=N;h++){
  const active=V(h),H=active.map(i=>Array.from({length:m.length},(_,k)=>{
    if(!h)return Number(i===k);
    let v=0;for(let j=0;j<h;j++)if(C[h][j])
      for(let a=0;a<V(j).length;a++)v=md(v-C[h][j]*pw(i===0?1:-1,a)*pw(a,h-j)*F[j][a][k]);
    return v;
  }));
  // Invert the Vandermonde over F_p (these replays use roots +1 and -1).
  if(active.length===1)F[h]=H;
  else F[h]=[H[0].map((z,i)=>md((z+H[1][i])*((p+1)/2))),H[0].map((z,i)=>md((z-H[1][i])*((p+1)/2)))];
 }
 return F[N].flat().some(Boolean);
}
let checked=0;for(let p of [3,5,7])for(let s of [1,2])for(let k=0;k<s;k++)for(let h=1;h<=12;h++)for(let q=1;q<=h;q++){
 const d=2*p**s,l=p**k,m=[h,q];const [w,b]=compare(p,d,l,m);
 if((w===b)!==critical(p,m))throw Error([p,s,k,h,q,w,b]);
 checked++;
}if(checked!==702)throw Error('count');
```
