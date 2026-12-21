# Optimizing the actual Project 11 Roth selector cutoff, not the dimension

The [dimension/step frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b37d9accc0116e8843edacbfc1af9e50854a7b41/research/heraclitus-project11-roth-exact-dimension-step-frontier.md) gives the exact admissible trade at fixed rational-approximation exponent. The polynomial selector in the released final assembly has an **interior** optimum on that frontier. At d=100,T=4, choosing the very smallest dimension (434) raises the polynomial cutoff above the exact-dimension released-step choice (516). The best cutoff comes instead from (n,m)=(451,201).

## Pinned source and symbol ledger

* Original [M74725:8–20](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L20): w909624 = polynomialCertificateDegreeBound; w885794 = polynomialHTwoBound; w002529 = polynomialRothIndexBound; w716925 = polynomialRothConstantFromSelection; w799813 = RothParametersExistWith. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/Roth/P/PolynomialTowerParameters.lean#L14-L26) agrees; the relevant file has the same blob on reading-edition main (6e7c522339680b434cc9ef174c8aff64d773a9fe).
* Original [M10391:8–29](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L8-L29) gives the base parameter, correction and outer constants. Its w581183 is a **different**, doubly exponential sizing function; do not substitute it for w002529 at this edge.
* The chosen degree index is fed through [the reading-edition assembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/B/BinaryGrowthAndRothBoundAssembly.lean#L45-L62), where both prime-selection inputs can be B(k). The final conclusion uses [M00090:76–107](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L76-L107). This is a source dependency check and an exact integer model, not a modified Lean build.

## Exact integer optimization

Fix d≥3 and T≥1. Set m=t′+1≥12T, R=32nd²m. The released polynomial degree-index function is exactly

    k(n,m) = 6[(R+2n+2)^(4n−2)+(d−1)(n+2)(R+1)+4n]+R+8(d+2).

At any fixed n it increases strictly with m, so only the first admissible m for that n needs checking. At fixed m it increases strictly with n, so all dimensions above the released-step exact minimum n₀ are dominated by (n₀,12T). The frontier result gives the smallest feasible dimension n∞ and an exact integer bisection for each m in the closed range n∞≤n≤n₀. Evaluating these finitely many k gives the global optimum at this fixed exponent **within this assembly**. This is not an asymptotic comparison or an approximation using floating logarithms.

| d | T | n∞ | n₀ | optimum (n,m) | decimal digits of k at n∞ | at n₀,12T | optimum |
|--:|--:|--:|--:|:--|--:|--:|--:|
| 3 | 1 | 11 | 13 | (11,40) | 216 | 234 | 216 |
| 7 | 1 | 19 | 22 | (20,25) | 482 | 484 | 461 |
| 10 | 2 | 66 | 77 | (69,64) | 2029 | 2073 | 1960 |
| 100 | 2 | 131 | 153 | (136,84) | 5418 | 5534 | 5184 |
| 100 | 4 | 434 | 516 | (451,201) | 20676 | 20413 | 18855 |

The height-constant downstream wrapper is increasing in k **if the same B is nondecreasing**. The generic source interface alone does not assert monotonicity of B; in that interface this theorem optimizes the selector index, not every possible final height constant. Even with monotone B it compares this particular bound, not the best possible Roth constant. This is an exact example of why selector dimension is not a proxy for arithmetic height.

## Replay
```js
function choose(d,T){
 const D0=BigInt(d),H=12n*BigInt(T);
 function ok(n,m){const D=m===null?H:H*m,N=m===null?11n:11n*m-H;
 return D0*(4n*D*(D+N))**BigInt(n)<=((2n*D+N)**2n)**BigInt(n);}
 function dim(m){let n=2;while(!ok(n,m))n++;return n;}
 function mfirst(n){let a=H,b=H;if(ok(n,a))return a;while(!ok(n,b))b*=2n;
 while(b-a>1n){const p=(b+a)/2n;if(ok(n,p))b=p;else a=p;}return b;}
 function cutoff(n,m){const q=BigInt(n),B=32n*q*D0**2n*m;
 return 6n*((B+2n*q+2n)**(4n*q-2n)+(D0-1n)*(q+2n)*(B+1n)+4n*q)+B+8n*(D0+2n);}
 const lo=dim(null),hi=dim(H);let best=null,opts=[];
 for(let n=lo;n<=hi;n++){const m=mfirst(n),k=cutoff(n,m);opts.push({n,m,k});if(!best||k<best.k)best={n,m,k};}
 return {lo,hi,best,opts,base:cutoff(hi,H)};
}
const rows=[[3,1,11,13,11,40,216,234,216],[7,1,19,22,20,25,482,484,461],
[10,2,66,77,69,64,2029,2073,1960],[100,2,131,153,136,84,5418,5534,5184],
[100,4,434,516,451,201,20676,20413,18855]];
for(const [d,T,l,h,n,m,L,H,K] of rows){const r=choose(d,T);
 if(r.lo!==l||r.hi!==h||r.best.n!==n||r.best.m!==BigInt(m)||
 String(r.opts[0].k).length!==L||String(r.base).length!==H||String(r.best.k).length!==K)
  throw Error(JSON.stringify([d,T]));
}
```
