# All-depth Smith thresholds on short arithmetic-progression banks

For the Project 03 single-unit-root matrix B_(i,j)=binom(x_j,i) beta^(x_j−i) over an unramified p-DVR, suppose x_j=a+cj (c>0), j=0,…,r−1, and r≤p. Put k=v_p(c). For **every** positive row depth d, the finite Smith exponents are indexed by 0≤j<min(r,d). The first is 0. For j≥1 let
```
M_j = max {jq+b : 0≤jq+b≤jk, 0≤b<j,
                      p^q (j+(p−1)b) < d}.
e_j = jk−M_j.
```
The exponents are already nondecreasing; if r>d the unused columns are dependent. In particular each positive mode falls exactly one step as its named depth crosses one successive threshold 1+p^q(j+(p−1)b). Neither the origin nor the unit in the stride (c) changes the profile.

This complements [Shannon's dense Bockstein analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6640e3233ff44f1e99c18fc141264abce029ab/research/shannon-project03-dense-second-digit-bockstein-correction.md) and [Euler's raw-address precision budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b1f666f658e4ef68f1ee93ce16026d4c89ebdd60/research/euler-project03-sharp-address-precision-all-smith-layers.md): arithmetic progression structure avoids the divided-relation test in this range by giving distinct leading degrees after each column has been individually normalized. The arbitrary-depth rank alone does not give the positive exponents or their breakpoints.

## Proof

Unit row and column rescaling removes beta. Regard column j as the truncated series (1+T)^(a+cj), in R[T]/T^d. Multiplying by the common unit (1+T)^(-a) is an integral triangular row change. The triangular finite-difference transform of the columns now replaces them by h(T)^j, where h(T)=(1+T)^c−1. This is a finite unimodular change on the **actual r columns**, not an infinite output-coordinate substitution. Columns j≥d vanish.

If n≤p^k then v_p(binomial(c,n))=k−v_p(n), by n binomial(c,n)=c binomial(c−1,n−1) and the latter binomial being a p-unit (compare the factors c−u and u for 1≤u<n). For every positive n the coefficient valuation is therefore at least k−min(k,floor(log_p n)), with equality at n=p^u for 0≤u≤k. Zero coefficients count as having infinite valuation.

A monomial contribution in h^j with valuation at most jk−m needs digit mass at least m: associate u_i=min(k,floor(log_p n_i)) to its j positive degrees n_i. At fixed total m=jq+b, the smallest possible summed degree is p^q(j+(p−1)b), by balancing the u_i (moving one unit from a larger exponent to an exponent at least two smaller strictly reduces the cost). This minimal summed degree is strictly increasing in m. Consequently every coefficient of h^j through degree d−1 is divisible by p^(jk−M_j). At the smallest degree for mass M_j, exactly the multiset with j−b terms of degree p^q and b terms of degree p^(q+1) can contribute at this valuation. Its reduced coefficient is a unit times binomial(j,b), nonzero since j<p. This is the first nonzero coefficient of the normalized column.

Those leading degrees for j=1,…,r−1 lie in different classes j mod (p−1) and are positive, so they are pairwise distinct and also differ from the constant-column leader 0. The normalized columns are independent modulo p. An integral row change therefore makes them coordinate columns and the original Smith exponents are exactly their contents. Monotonicity follows because multiplying by h cannot lower the minimum coefficient valuation in the truncated ring.

For p=3, c=9, r=3, the third exponent starts at 4 at depth 3 and falls at depths 5,7,13,19. The extra-column boundary matters: for p=3,c=3,d=6 and r=4, the maximal-minor valuation is 4, not the value 3 obtained by naively applying the formula at j=3. The carry coefficient then has a factor 3 and leading-degree separation is no longer automatic.

## Replay: full modular Smith elimination on 2,500 banks

```js
const count=(()=>{let seed=81365;const rng=n=>Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*n);
const vp=(x,p)=>{let a=0;while(x&&x%p===0n){x/=p;a++}return a};
function inv(a,m){let [r,s,x,y]=[m,a,0n,1n];while(s){let q=r/s;[r,s,x,y]=[s,r-q*s,y,x-q*y]}if(r!==1n)throw Error("inverse");return (x%m+m)%m}
function val(S,d,p){const M=p**256n,r=S.length;let A=S.map(s=>{let b=1n;return Array.from({length:d},(_,i)=>{let v=b%M;b=b*(BigInt(s)-BigInt(i))/BigInt(i+1);return v})});let ans=[];for(let i=0;i<r;i++){let w=257,X,Y;for(let a=i;a<r;a++)for(let b=i;b<d;b++){let u=A[a][b];if(u){let t=vp(u,p);if(t<w)[w,X,Y]=[t,a,b]}}if(w===257)throw Error(JSON.stringify({S,d,p:String(p),i}));ans.push(w);[A[i],A[X]]=[A[X],A[i]];for(let a=0;a<r;a++)[A[a][i],A[a][Y]]=[A[a][Y],A[a][i]];const s=p**BigInt(w),q=M/s,I=inv(A[i][i]/s,q);for(let a=i+1;a<r;a++){let C=(A[a][i]/s*I)%q;for(let b=i+1;b<d;b++)A[a][b]=((A[a][b]-C*A[i][b])%M+M)%M;}}return ans}
let tests=0;
function exponents(p,k,d,r){return Array.from({length:r},(_,j)=>{if(!j)return 0;let m=0;for(let a=0;a<=k*j;a++){let q=Math.floor(a/j),b=a%j;if(p**q*(j+(p-1)*b)<d)m=a;}return k*j-m;})}
for(const p of [2,3,5,7,11])for(let z=0;z<500;z++){const k=rng(5),r=1+rng(p),d=r+rng(75),stride=p**k*(1+p*rng(5)),offset=rng(100),es=exponents(p,k,d,r);const a=val(Array.from({length:r},(_,i)=>offset+i*stride),d,BigInt(p));if(String(a)!==String(es))throw Error(JSON.stringify({p,k,r,d,stride,offset,es,a}));tests++}
return tests;})();
if(count!==2500)throw Error(count);
console.log(count);
```

Archive transfers via [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): [the tournament replacement dependency graph](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973) suggests choosing a triangular order on actual marked columns, not invisible replacements; [Paley 27 addition phases](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c) suggest retaining the numerator's allocation across digit bands, not just its total; [the Fricke swap's next-shell failure](https://github.com/eliottcassidy2000/math/commit/3213e32330252f94b2065f2f660569a7b1451279) suggests testing the first extra column explicitly rather than extrapolating separation past r=p.

## Extension: spacing is not actually necessary

The same theorem holds for an arbitrary short bank with all addresses congruent modulo p^k and with distinct next digits. Write x_j=a+p^k y_j, taking a to be the smallest address. After removing the common row unit, its columns are (1+h)^y_j for h=(1+T)^(p^k)−1. Their coefficient matrix on the first r powers of h is (binom(y_j,i)), i<r, with determinant ∏_(j<l)(y_l−y_j)/∏_(i<r) i!, a p-unit. Its inverse is a legal finite change on the original r columns. The new column j is h^j+h^r Q_j(h) with integral coefficients (a finite polynomial Q_j). Modulo T^d it is p^e_j times the normalized h^j multiplied by a power series with constant term one: factor h^j and use r>j. Thus the same leading dividend and leading degree survive in every column, giving exactly the same Smith spectrum. This permits arbitrary changes at all digits past the first separating digit; it does not assume a deep-stability threshold compared with d.

This adds 2,500 further exact checks on banks with irregular spacings and distinct next digits:

```js
const count=(()=>{let seed=81365;const rng=n=>Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*n);
const vp=(x,p)=>{let a=0;while(x&&x%p===0n){x/=p;a++}return a};
function inv(a,m){let [r,s,x,y]=[m,a,0n,1n];while(s){let q=r/s;[r,s,x,y]=[s,r-q*s,y,x-q*y]}if(r!==1n)throw Error("inverse");return (x%m+m)%m}
function val(S,d,p){const M=p**256n,r=S.length;let A=S.map(s=>{let b=1n;return Array.from({length:d},(_,i)=>{let v=b%M;b=b*(BigInt(s)-BigInt(i))/BigInt(i+1);return v})});let ans=[];for(let i=0;i<r;i++){let w=257,X,Y;for(let a=i;a<r;a++)for(let b=i;b<d;b++){let u=A[a][b];if(u){let t=vp(u,p);if(t<w)[w,X,Y]=[t,a,b]}}if(w===257)throw Error(JSON.stringify({S,d,p:String(p),i}));ans.push(w);[A[i],A[X]]=[A[X],A[i]];for(let a=0;a<r;a++)[A[a][i],A[a][Y]]=[A[a][Y],A[a][i]];const s=p**BigInt(w),q=M/s,I=inv(A[i][i]/s,q);for(let a=i+1;a<r;a++){let C=(A[a][i]/s*I)%q;for(let b=i+1;b<d;b++)A[a][b]=((A[a][b]-C*A[i][b])%M+M)%M;}}return ans}
let tests=0;
function exponents(p,k,d,r){return Array.from({length:r},(_,j)=>{if(!j)return 0;let m=0;for(let a=0;a<=k*j;a++){let q=Math.floor(a/j),b=a%j;if(p**q*(j+(p-1)*b)<d)m=a;}return k*j-m;})}
for(const p of [2,3,5,7,11])for(let z=0;z<500;z++){const k=rng(5),r=1+rng(p),d=r+rng(75),stride=p**k*(1+p*rng(5)),offset=rng(100),es=exponents(p,k,d,r);const seen=new Set,Y=[];while(Y.length<r){const y=rng(5001);if(seen.has(y%p))continue;seen.add(y%p);Y.push(y);}const a=val(Y.map(y=>offset+y*stride),d,BigInt(p));if(String(a)!==String(es))throw Error(JSON.stringify({p,k,r,d,stride,offset,es,a}));tests++}
return tests;})();
if(count!==2500)throw Error(count);
console.log(count);
```
