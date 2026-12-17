# Complete Smith formula for a single wild jet branch

The [top staircase law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f80dfdf3fbe160294fede6a8008f99a67c2c5e5/sources/project03-split-wild-branch-largest-smith-vandermonde-law.md) left the middle exponents open. They reduce exactly to a weighted p-ordering. The key is a column extremality lemma: the first consecutive powers attain every forward determinantal divisor.

With the [tame-spaced split sampler](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/project03-wild-offset-tame-stride-splitting.md), arbitrary jet lengths now have a complete local Smith algorithm: compute the separate branch profiles and take the multiset union. The [arbitrary sparse split test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69ac59a2a218de6c95ba8b6a2541297150378e32/sources/heraclitus-project03arbitrary-sparse-split-sampling.md) identifies other banks to which this applies. Raw unsplit sampling, the relative marked lattice, and global gluing remain separate questions.

## Exact formula

For a length N+1 branch let s=v_p(d), ρ=v_R(p), and write λ_0≤⋯≤λ_N for its Smith exponents. For r=1,…,N+1 put a=N−r+1 and define
```
F_a(j)=∏_(0≤k<a)(j−dk)
e_r = min over J⊆{0,…,N}, |J|=r [
       Σ_(j∈J) v_p(F_a(j)) + Σ_{i<j in J} v_p(j−i)].
```
Treat the seed labels 0,d,…,(a−1)d as forbidden (infinite cost). Then
```
Σ_(j=a)^N λ_j = ρ [Σ_(j=a)^N (s·j+v_p(j!)) − e_r].
```
Successive differences give every individual exponent. The rule also works for tame strides.

## Why the consecutive columns are enough

Normalize the branch by unit rescalings to Y=(1+T)^d−1 in R[T]/T^(N+1). In the r-fold tensor of this truncated algebra introduce independent variables T_i and put Y_i=Y(T_i). The coefficients of det(Y_i^(j_l)) are the forward r-minors up to signs; the T_i exponents name the rows. As a polynomial in independent Y_i, any such alternant is the ordinary Vandermonde det(Y_i^(l−1)) times an **integral** polynomial. Each monic factor Y_j−Y_i divides the alternating polynomial, and their product divides by unique factorization in the integer polynomial ring. Substitution and multiplication by the quotient preserve the ideal containing all coefficients. Thus the first r consecutive forward columns generate the same ideal as all forward r-minors. This never divides by r!.

By the complementary-minor identity, the minimum valuation of inverse r-minors is therefore attained on the last r consecutive inverse rows. Changing inverse column basis from powers of (1+Y)^(1/d)−1 to powers of (1+Y)^(1/d) preserves that row-restricted ideal. The inverse entries are now binom(j/d,i). Factor d^(−i)/i! from each row i=a,…,N and F_a(j) from each chosen column. The remaining rows are monic polynomials of consecutive degrees, so their determinant is the Vandermonde on the named integers j. This proves the formula.

## Weighted residue ordering

The interaction v_p(j−i) contributes one for every non-root level where the chosen pair is in the same residue node. For fixed a, assign each allowed leaf j weight v_p(F_a(j)). At a residue node merge and sort the nondecreasing marginal cost lists of its children. To the k-th merged marginal add k−1, charging the new pairs in that node. At the root omit k−1. By induction the sum of the first r marginals gives the exact best cost for r labels: choosing least marginals preserves the prefixes of the children's convex cost lists. Repeat for each a to get the full profile. This avoids enumerating label subsets and does not require knowing the marked inverse in full. The integer replay checks **3,016** partial sums.

```js
function choose(n,k){if(k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x}
function inv(a,N){let x=1n,y=0n,b=N;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("unit");return (x%N+N)%N}
function vals(A,P,L,N){let d=A.length,ans=[];const v=x=>{if(!x)return L;let i=0;while(x%P===0n){i++;x/=P}return i};
 for(let j=0;j<d;j++){let t=L,ix=-1,iy=-1;
  for(let i=j;i<d;i++)for(let k=j;k<d;k++){const h=v(A[i][k]);if(h<t){t=h;ix=i;iy=k}}
  if(ix<0)throw Error("precision");ans.push(t);
  [A[j],A[ix]]=[A[ix],A[j]];for(const row of A)[row[j],row[iy]]=[row[iy],row[j]];
  const b=P**BigInt(t),u=inv(A[j][j]/b,N);
  for(let i=j+1;i<d;i++){const c=(A[i][j]/b)*u%N;
   for(let k=j+1;k<d;k++)A[i][k]=((A[i][k]-c*A[j][k])%N+N)%N}
 }return ans;
}

function order(p,d,n,a){
  let lev=1;while(lev<=n)lev*=p;
  let D=new Map();
  for(let j=0;j<=n;j++){
    let w=0;
    for(let k=0;k<a;k++){
      let z=j-d*k;if(z===0){w=Infinity;break;}
      while(z%p===0){w++;z/=p;}
    }
    if(Number.isFinite(w))D.set(j,[w]);
  }
  while(lev>1){
    lev/=p;
    const G=new Map();
    for(const [j,W] of D){const c=j%lev;if(!G.has(c))G.set(c,[]);G.get(c).push(...W);}
    for(const w of G.values()){
      w.sort((a,b)=>a-b);
      if(lev>1)for(let i=0;i<w.length;i++)w[i]+=i;
    }
    D=G;
  }
  return D.get(0);
}
function vf(p,n){let z=0;for(let q=p;q<=n;q*=p)z+=Math.floor(n/q);return z}
let count=0;
for(const p of [2,3,5,7])for(const s of [1,2])for(let n=1;n<=26;n++){
  const d=p**s,P=BigInt(p),L=220,M=P**BigInt(L);
  const A=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>choose(d*j,i)%M));
  const V=vals(A,P,L,M);
  for(let r=1;r<=n+1;r++){
    const a=n-r+1,z=order(p,d,n,a).slice(0,r).reduce((x,y)=>x+y,0);
    let f=-z;for(let j=a;j<=n;j++)f+=s*j+vf(p,j);
    if(V.slice(-r).reduce((x,y)=>x+y,0)!==f)throw Error([p,s,n,r,f,V]);
    count++;
  }
}
if(count!==3016)throw Error(count);

```
