# Project 11 Roth: the exact dimension/step frontier at fixed approximation exponent

Follow the [exact Chernoff dimension at the released step](https://github.com/eliottcassidy2000/absolute-shtuka/blob/253b20230c8d7f31f887ac5f5245b2d7829127d6/research/heraclitus-project11-roth-exact-chernoff-dimension.md). One can reallocate the source's exponent loss between the Chernoff exponent and the natural step register, while leaving the public rational-approximation exponent unchanged. The resulting dimension/step trade is exact and integer-computable. It is not a claim that minimizing dimension minimizes the final height constant.

## Source edge

At [M21204:33–38](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38) admissibility is kappa≥2 and d·[4(kappa−1)]^n≤kappa^(2n). In [M16800:160–213](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M16800.lean#L160-L213), the proof instantiates a growth family with n≥2 and added loss 1/(t'+1), and the exponent calculation uses their sum. The [renamed public proof](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/B/BinaryGrowthToRothApproximation.lean#L167-L225) has the same separate inputs. Reading-edition main was checked at f43740422600d2ee86e973ff98fc44bd437d142e. The original uses T=t+1, t'=12T−1, kappa=2+5/(6T).

Keep target eta=11/(12T), choose an integer m≥12T, put t'=m−1 and delta=eta−1/m. Then kappa=2+delta, and kappa+1/m=2+eta as before. The other growth hypothesis 1/m≤d−kappa is immediate for d≥3 because d−2−eta>0. The degree-two sibling remains unchanged. With D=12Tm and N=11m−12T, the selector inequality is exactly
```
d [4D(D+N)]^n ≤ (2D+N)^(2n).
```
For fixed n the ratio 4(1+delta)/(2+delta)^2 strictly decreases with m. For fixed m it lies between zero and one, so the condition increases monotonically with n. Thus the first admissible m at any n, or first admissible n at any m, is found by integer doubling and bisection. Enumerating n from the limiting least dimension to the first one at 12T gives the entire nondominated frontier in these two input coordinates (equal least steps are dominated by the lower n).

## The infinite endpoint is attained at a finite step

The smallest dimension achievable anywhere on this frontier is
```
min {n≥2 : d[4·12T·(12T+11)]^n < (24T+11)^(2n)}.
```
This is the m→∞ comparison. Equality is impossible: the reduced ratio 4·12T·(12T+11)/(24T+11)^2 has numerator greater than one, since 12T and 12T+11 are each coprime to the odd 24T+11 except for possible common factors of 11, and 24T+11 is odd, so the even part of the numerator survives. In a reduced ratio a/b, equality d(a/b)^n=1 would imply a^n divides b^n. The strict inequality plus continuity yields a finite first m. The least dimensions and steps below are exact by the integer tests:

| d | T | dimension at original m=12T | smallest dimension | first m there | first m with one extra dimension |
|--:|--:|--:|--:|--:|--:|
| 3 | 1 | 13 | 11 | 40 | 14 |
| 7 | 1 | 22 | 19 | 104 | 25 |
| 10 | 2 | 77 | 66 | 260 | 126 |
| 100 | 2 | 153 | 131 | 569 | 260 |
| 100 | 4 | 516 | 434 | 6033 | 2185 |

## Public transport boundary

Generalize w546622 to an explicit dimension n≥2 and step m−1. Replace the use of the released n and step in the growth callback and their evaluation in w730895, as in the preceding exact-dimension crosswalk. Its estimates outside admissibility use d,T and the unchanged sum 2+eta; the final outer allowance 8(d+2)T and prefactor d+4 are unchanged. Evaluate the source cutoff k=w002529(n,d,m−1) and its growth functions **at the new pair** before comparing heights. The large increases in m in the last column illustrate why reporting only the dimension gain would not justify claiming a smaller overall height bound. No modified Lean build or global shtuka is claimed.

```js
function ok(d,T,n,m){
 let H=12n*BigInt(T),D,N;
 if(m===null){D=H;N=11n;}else{let K=BigInt(m);D=H*K;N=11n*K-H;}
 if(N<=0n)return false;
 const A=4n*D*(D+N),B=(2n*D+N)**2n;
 return BigInt(d)*A**BigInt(n)<=B**BigInt(n);
}
function dim(d,T,m){let n=2;while(!ok(d,T,n,m))n++;return n;}
function step(d,T,n){let L=12*T,R=L;if(ok(d,T,n,L))return L;
 while(!ok(d,T,n,R))R*=2;
 while(R-L>1){const M=Math.floor((R+L)/2);if(ok(d,T,n,M))R=M;else L=M;}
 return R;
}
const R=[[3,1,13,11,40,14],[7,1,22,19,104,25],[10,2,77,66,260,126],[100,2,153,131,569,260],[100,4,516,434,6033,2185]];
for(let [d,T,no,n,m,mp] of R)
 if(dim(d,T,12*T)!==no||dim(d,T,null)!==n||step(d,T,n)!==m||step(d,T,n+1)!==mp)throw Error("table");
```
