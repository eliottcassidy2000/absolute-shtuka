# Depth-three Witt: every pair of integer bases switches once as degree grows

The [all-strict-cutoff two-prime reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a2491ca9d58e2ac718bb5db802acf11d731e1e1/sources/effective-ridout-depth-three-two-prime-compiler-all-strict-cutoffs.md) fixes the cutoff ν and degree e, then varies the base. We now fix ν and two integer bases 2≤p<q, and vary degree. Put k=e−2ν. The polynomial
`B(k) = A_q R_p − A_p R_q`
has exactly one positive real root. On integer degrees below that root q is better; above it p is better. An integer root is an exact tie, and there cannot be another tie for the same pair at the same cutoff. Consequently, for each fixed ν, every minimizing prime moves weakly downward with the degree throughout k>0 (even allowing either choice at a tie). Each prime's winning integer interval is contiguous, but some primes can be skipped. This is consistent with [eventual switches as ν grows](https://github.com/eliottcassidy2000/absolute-shtuka/blob/645d52eefaf3e99c6e2c47df6db7504942c76a68/sources/effective-ridout-witt-all-prime-phase-diagram.md) and does not apply to the [off-grid cuts with cycling winners](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d74316362343064e19e35df5c6270332ce6c4bc/sources/effective-ridout-oblique-off-grid-prime-switch-and-residue-compiler.md).

## Exact certificate

Use the same two-slot block polynomials as in [Littlewood's degree-cutoff count](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md), scaled by 12. Each count has degree ≤4 in its base and total degree ≤5 in ν,k after summing its degree-four blocks over the first-slot index. So B has degree ≤10 in k and ν separately. Change coordinates to u=ν−1, a=p−2, b=q−p−1. Degree bounds in a,b are 8 and 4; multiplying a coefficient by ν raises the u bound to 11. For computation, expand B in powers of k using a length-11 finite-difference table (falling factorials divided by i!, then multiply by 10!).

Write c_i for these scaled coefficients. The replay verifies c₈=c₉=c₁₀=0 at the tensor interpolation grid, hence identically, and verifies that all Newton coefficients of the following eight polynomials in (u,a,b) are nonnegative, with positive constant coefficients:
```
−c₀, νc₁−4c₀, 2νc₂−3c₁, νc₃−c₂, 4νc₄−c₃, νc₅, νc₆, νc₇.
```
There are no omitted terms past the degree bounds. In this basis the value at any nonnegative integer point is a sum with nonnegative binomial weights. Thus c₀<0, c₇>0 and the first nonnegative coefficient can only be followed by positive ones. Descartes' rule and the opposite signs at zero and infinity give the result. For the minimizing prime conclusion, if p is a minimizer at k₀, all larger q have B(k₀)≥0, and then B(k)>0 at every k>k₀. This does not establish the missing geometric comparison.

```js
function parts(e,v){let a=Array(5).fill(0n),r=a.slice();e=BigInt(e);v=BigInt(v);
for(let q=0n;q<=e;q++){let n=e-q,y=n-1n;let C=[12n,6n*e,3n*q*n,0n,0n].map(z=>z*(q+1n)*(n+1n));
let B=[-12n,-6n*(q+y+1n),10n-3n*q*y,3n*q+3n*y+6n,3n*q*y+3n*q+3n*y+2n];
for(let j=0;j<5;j++){C[j]+=B[j]*(q+1n)*n;a[j]+=C[j];if(q<v)r[j]+=C[j];}}
return [a,r];}
function val(c,p){return c.reduceRight((a,x)=>a*p+x,0n);}

const dif=a=>a.map((_,i)=>{const b=a[0];a=a.slice(1).map((x,j)=>x-a[j]);return b});
const cross=(p,q,v,k)=>{const[a,r]=parts(2*v+k,v);return val(a,q)*val(r,p)-val(a,p)*val(r,q);};
const power=(xs)=>{let a=Array(xs.length).fill(0n),M=3628800n,fac=1n,b=[1n],ds=dif(xs);for(let i=0;i<xs.length;i++){for(let j=0;j<b.length;j++)a[j]+=ds[i]*b[j]*(M/fac);b=[...b,0n].map((x,j)=>(b[j-1]??0n)-BigInt(i)*x);fac*=BigInt(i+1);}return a};
const F=[[4n,1n],[3n,2n],[1n,1n],[1n,4n],[0n,1n],[0n,1n],[0n,1n]];
function sample(v,p,h) {
 const cc=cross;
 const a=power(Array.from({length:11},(_,k)=>cc(BigInt(p),BigInt(p+h),v,k)));
 if(a.slice(8).some(x=>x!==0n))throw Error("degree");
 return [-a[0],...F.map(([n,d],i)=>d*BigInt(v)*a[i+1]-n*a[i])];
}
const U=Array.from({length:12},(_,v)=>Array.from({length:9},(_,p)=>Array.from({length:5},(_,h)=>sample(v+1,p+2,h+1))));
for(let i=0;i<8;i++){
 const T=U.map(A=>A.map(B=>dif(B.map(row=>row[i]))));
 const Y=T.map(A=>A[0].map((_,h)=>dif(A.map(B=>B[h]))));
 const Z=Y[0].map((B,h)=>B.map((_,p)=>dif(Y.map(C=>C[h][p]))));
 if(Z.flat(2).some(a=>a<0n)||Z[0][0][0]<=0n)throw Error("positivity");
}
```

## Prime-gap check: true consecutive-prime windows do not restore order

This follows up on the synthetic all-prime-admissible pair in the preceding note. The two exact runs are
```
17387,17389,17393,17401,17417,17419,17431
189347,189349,189353,189361,189377,189389,189391
```
Trial division of every integer in each closed interval through its square root certifies these are the full prime lists. Their half-gap rows are (1,2,4,8,1,6) and (1,2,4,8,6,1), a single adjacent swap, with left edges (1,1,1,1,0,0) and (1,1,1,1,1,0). Thus even two actual consecutive-prime windows with the same half-gap multiset and same four-entry prefix can disagree at the next wall level. This is local Gilbreath dynamics, not the conjecture anchored at 2; it neither disproves the conjecture nor claims a bound on longer gaps.

The old [cubic norm/Paley slice](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/littlewood_seam_64_tilings_catalan_cubic_paley_4_27_20261212.md) warns not to move a parameter without preserving the coordinate plane, as the oblique cutoff changes this comparison. The [triangle/book bridge](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518) keeps the *same* witness between two counting bounds, as the pair sign test keeps the same bases p,q while varying degree. The [shared odd-composite fold strip](https://github.com/eliottcassidy2000/math/blob/8c4ba32ba95d9188a6a8465afd8f91b8e56bc5b9/research/gilbreath_shared_composite_fold_strip_linear_depth_20261214.md) retains signed order under several modular reads; the two actual runs show where discarding that order fails even before trying to lift to a true run.
