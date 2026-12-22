# Project03: p-typical coefficient compiler for all sufficiently deep single-root clusters

2026-12-22. Extends the [explicit low minors and three-point discount](https://github.com/eliottcassidy2000/absolute-shtuka/blob/58b5197f2463c49be8cf279d3a9be3cd9953c956/research/erdos-project03-deep-cluster-exact-low-minors-and-triple-discount.md) to every rank and depth in a stable deep-cluster regime. The actual address dependence is isolated in the Vandermonde valuations; the remaining correction is a finite p-typical matrix independent of the addresses.

For depth d>=2 put L=floor(log_p(d-1)), Q=p^L. Remove the single unit root beta by unit row/column scaling. Set

    H_p(t)=sum_{k=0}^L p^(L-k) t^(p^k) modulo t^d,
    C_(i,j)=[t^i] H_p(t)^j / j!, 0<=i,j<d.

All entries of C are p-integral. Define g_r to be the minimum p-valuation of any r-row determinant of its first r columns; g_1=0. These are finite nonnegative integers computable from this fixed sparse power-series matrix alone.

**Theorem.** If r selected distinct addresses in a single-unit-root bank have pairwise differences divisible by p^s with

    s>L+g_r,

the exact minimum r-minor valuation on these columns is

    W - L binom(r,2) + g_r,

where W=sum_{pairs} v_p(address difference). In particular the full Smith determinantal quantities of an arbitrarily large/deep bank with a single common cluster follow by optimizing this over column subsets, once the cluster is sufficiently deep. A crude explicit sufficient depth for rank r is

    s > L(1+binom(r,2)) - sum_{j=0}^{r-1} v_p(j!).

The sharper condition s>L+g_r is directly computable, and is merely sufficient (the previous explicit three-point result often works earlier).

## 1. The actual integral coordinate change

Let A_(i,j)=[U^j] binom(Q U,i). The product formula for the binomial proves A entries p-integral, as every denominator in the factors is <=d-1 and has valuation <=L. We have the series identity

    sum_i binom(Q U,i) X^i = exp(U Q log(1+X)).

The previously used [Artin–Hasse coordinate in the integer-valued triangle conductor](https://github.com/eliottcassidy2000/math/blob/7d0a2585abe3fe68b4270c31fa0bce18716be67b/research/integer-valued-triangle-sharp-second-conductor-degree.md) gives an integral substitution

    X=E_p(t)-1, E_p(t)=exp(sum_{k>=0} t^(p^k)/p^k).

For completeness its Euler product is prod_{p∤n}(1-t^n)^(-mu(n)/n): the coefficient of t^m in the logarithm is (1/m) sum_{n|m,p∤n} mu(n), which equals 1/m at p-powers and zero otherwise. Each exponent belongs to Z_p, so the factors have integral coefficients; E_p(t)-1 has linear coefficient one. Its truncated substitution matrix on the d coefficient rows is therefore triangular unimodular over Z_p. Under this substitution the above exponential becomes exp(U H_p(t)) mod t^d. Thus C is obtained from A by integral unimodular row operations. In particular C is integral, and the leading-r-column determinantal valuation is the same g_r for either matrix.

The explicit matrix recipe is coefficient convolution of a polynomial with at most L+1 monomials, followed by division by j!. The divisions are justified by the integral coordinate change; no digit independence is assumed.

## 2. Stable evaluation

Translate the least address to zero by the integral binomial shift, and write translated addresses Q u_i, with u_i divisible by p^(s-L). For any r rows I, expand their determinant as a polynomial in the u_i by Cauchy–Binet:

    det B_I = sum_K det A_(I,K) det(u_b^(k_a)),

where K ranges over r distinct column indices 0<=k_1<...<k_r<d. Divide by the Vandermonde of the u_i. Each alternant quotient is an integral symmetric homogeneous polynomial of degree sum K-binomial(r,2), since the Vandermonde is monic and the exponents are integers. The unique degree-zero term K=(0,1,...,r-1) is the constant det A_(I,K). Every higher-degree term has valuation at least s-L because all coefficients of A and all Schur quotient coefficients are p-integral.

Among row choices the minimum possible constant valuation is g_r. Under s-L>g_r, higher terms cannot erase that constant's leading unit. Every quotient valuation is >=g_r, and a minimizing row set attains equality. Multiplying back by the Vandermonde gives W-L binom(r,2)+g_r. The triangular row choice i=0,...,r-1 in A has determinant prod_{j<r} Q^j/j!, so g_r<=L binom(r,2)-sum_{j<r}v_p(j!), proving the crude explicit depth bound.

## 3. Exact finite compiler replay

For direct integer evaluation of the two transformed matrices, multiply each row i of A by the p-unit part of i!, and each column j of C by the p-unit part of j!. This keeps all relevant determinantal valuations and makes each entry an ordinary integer; the p-power divisions below are exact. Gaussian pivoting on the ordered columns over Z/p^4096 computes cumulative full-column minor valuations, choosing a smallest-valuation pivot in each column and dividing only the known common p-power. Whenever the cumulative precision is <4096, the value is certified. Both matrices gave identical ordered-column minor valuations at 96 (p,d) pairs, p=2,3,5,7, 2<=d<=25, spanning multiple factorial bands.

```js
function test(){
function vp(a,p){if(a===0n)return Infinity;let v=0;while(a%p===0n){v++;a/=p}return v}
function inv(a,m){let x=a,b=m,u=1n,v=0n;while(b){let q=x/b;[x,b]=[b,x-q*b];[u,v]=[v,u-q*v]}if(x!==1n)throw Error("nonunit");return (u%m+m)%m}
function piv(A,p){A=A.map(r=>r.slice());let d=A.length,r=A[0].length,M=p**4096n,sum=0,vals=[];for(let j=0;j<r;j++){let k=j,v=Infinity;for(let i=j;i<d;i++){let w=vp(A[i][j],p);if(w<v){v=w;k=i}}if(!Number.isFinite(v)||sum+v>=4096)throw Error("precision");[A[k],A[j]]=[A[j],A[k]];let f=p**BigInt(v),u=inv(((A[j][j]/f)%M+M)%M,M);sum+=v;vals.push(sum);for(let i=j+1;i<d;i++){let z=(A[i][j]/f*u)%M;for(let h=j;h<r;h++)A[i][h]=(A[i][h]-z*A[j][h])%M;}}return vals}
let count=0;for(let P of [2,3,5,7])for(let d=2;d<=25;d++){
let p=BigInt(P),Q=1n,L=0;while(Q*p<BigInt(d)){Q*=p;L++}
let A=Array.from({length:d},()=>Array(d).fill(0n)),B=A.map(x=>x.slice()),ff=[1n],f=1n;
for(let i=0;i<d;i++){if(i){f*=BigInt(i);let h=Array(i+1).fill(0n);for(let j=0;j<ff.length;j++){h[j]-=BigInt(i-1)*ff[j];h[j+1]+=ff[j]}ff=h}let den=p**BigInt(vp(f,p));for(let j=0;j<=i;j++){let x=ff[j]*Q**BigInt(j);if(x%den)throw Error("A integrality");A[i][j]=x/den}}
let poly=Array(d).fill(0n);poly[0]=1n;f=1n;
for(let j=0;j<d;j++){if(j){f*=BigInt(j);let h=Array(d).fill(0n);let k=1;for(let t=0;t<=L;t++){let w=p**BigInt(L-t);for(let i=0;i+k<d;i++)h[i+k]+=w*poly[i];k*=P}poly=h}let den=p**BigInt(vp(f,p));for(let i=0;i<d;i++){if(poly[i]%den)throw Error("B integrality");B[i][j]=poly[i]/den}}
let a=piv(A,p),b=piv(B,p);if(String(a)!==String(b))throw Error(JSON.stringify({P,d,a,b}));count++
}
return count}

if(test()!==96)throw Error("coefficient comparison");
```

## Three archived mechanisms

* [Integer-valued triangle second conductor degree](https://github.com/eliottcassidy2000/math/blob/7d0a2585abe3fe68b4270c31fa0bce18716be67b/research/integer-valued-triangle-sharp-second-conductor-degree.md) supplies the actual integral Artin–Hasse coordinate, previously used to price a derivative conductor. Here it acts on the entire Pascal coefficient matrix and preserves the ordered minor valuations.
* [Common integral big-Witt Roth carrier](https://github.com/eliottcassidy2000/math/blob/7d0a2585abe3fe68b4270c31fa0bce18716be67b/research/absolute_shtuka_roth_common_integral_big_witt_evaluation_carrier_20261215.md) separates a shared integral value carrier from a bounded-degree scalar representation. The p-typical sparse matrix similarly supplies a common coefficient read without declaring a global descent.
* [Grassmann larger-field precision reversals](https://github.com/eliottcassidy2000/math/blob/7d0a2585abe3fe68b4270c31fa0bce18716be67b/research/grassmann_circuit_entropy_transition_odd_field_precision_reversals_20261214.md) distinguishes a stable late comparison from early precision ties. The exact cutoff here is s-L>g_r, not simply a large pairwise valuation or a unit rank.

This is a stable-all-rank local Smith formula, conditional only on a sufficiently deep common address cluster. Shallow mixed clusters still require their own Bockstein interactions and higher-band analysis. No absolute shtuka existence or global arithmetic comparison is claimed.
