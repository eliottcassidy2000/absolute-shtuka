# The five-state trace lattice: sharp rational and integer signed tournament criteria
2026-12-22. Complement to [Neményi's signed tournament realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f6add5785436eb5849209b3e161abd661beb6f3/research/nemenyi-project03-signed-tournament-impulse-variance-realization.md), and Gauss/Riemann's independent zero-variance two-cycle completion. The 4→5 and 5→6 thresholds have different causes: an arithmetic norm obstruction disappears at five, while an interval-packing obstruction disappears at six.

## Results
For monic P of degree n, write t=s_1, s=s_2 for the first two root power sums and V=s−t²/n. A chain tournament has unit entries i→i+1, every other arc j→i (j≥i+2) of nonzero signed weight, and arbitrary diagonal. It realizes the impulse z^(n−1)/(z^n P(1/z)) if its characteristic polynomial is P.

* For rational P, **V>0 suffices already at n=5**; for n≥6 the exact criterion is V≥0. At n=4 and V>0 the exact rational criterion is that V/4 is a sum of three rational squares. Thus T⁴−14T² is impossible even on arbitrary rational tournament support (trace 0, square trace 28, forbidden norm 7). T⁵−14T³ is realizable with all integer weights.
* For integral P and n≥6, the exact criterion for a full signed integer chain tournament is
  s ≥ (n−r)q²+r(q+1)², with t=nq+r, 0≤r<n.
  The required parity s≡t (mod 2) is automatic for a monic integer polynomial. This is the same necessary trace constraint for ANY integer weighted tournament, so the chain construction achieves the entire permitted region. At n=5 the same criterion suffices if V>0.
* At V=0, 3≤n≤5, the chain tournament works iff P(t/n)≠0 (for integer weights t/n must also be integral). At n≥6 the disjoint pair trade removes even that condition. These small-order zero-variance necessity claims are specific to chain support, not all signed tournament orientations.
* At n=3 and V>0, rational realizability is equivalent to V/2=a²+3b² with rational a,b. This is an actual binary norm condition, not a random exceptional number. At n=4 the integer trace lattice has explicit criterion below.

## 1. Five integer coordinates are universal at the exact balanced boundary
Consider integers d_1,…,d_5 with sum t and square sum s. The minimum square sum is attained by the balanced floor/ceiling configuration: any pair differing by at least 2 can be moved one unit toward each other, decreasing the square sum. Thus s_min=(5−r)q²+r(q+1)² for t=5q+r. Necessity of s≡t mod 2 follows from d²≡d. At s=s_min use that balanced configuration.

For all other permitted s, V=s−t²/5≥2. Choose integer e nearest to t/5 with parity opposite to t; |e−t/5|≤1. Set L=t−e (odd), and
 N=4(s−e²)−L² = 4V−5(e−t/5)² >0.
Since s≡t mod 2, s−e² is odd, hence N≡3 mod 8. By [Gauss–Legendre's three-square theorem, Theorem 14.3.8 in Voight's *Quaternion Algebras*](https://link.springer.com/chapter/10.1007/978-3-030-56694-4_14), write N=A²+B²+C² with A,B,C all odd. Change the sign of A if required to ensure L+A+B+C≡0 mod 4. Then
 d=((L+A+B+C)/4,(L+A−B−C)/4,(L−A+B−C)/4,(L−A−B+C)/4,e).
All entries are integers (subtracting two odd signs changes the numerator by a multiple of 4), sum t, and have square sum s by Walsh orthogonality. No search over the target's height is required beyond a three-square representation.

For n>5 fix any n−5 entries of the floor/ceiling minimizer. The last five entries of that minimizer are themselves balanced, and carry the entire nonnegative even increment s−s_min. This gives the claimed exact trace criterion for every n≥5. The fifth coordinate is a movable parity mark, rather than a fifth symmetric square. The zero-sum A4 lattice in particular represents every even positive norm.

For rational trace data with V>0 and n≥5, clear denominators by a positive integer D divisible by n and twice the original coefficient denominators; D^n P(T/D) is monic integral with integer mean and permitted square sum (choose D to enforce the parity). The trace construction and chain compiler below yield integer B for that scaled polynomial. Divide B by D and conjugate by diag(1,D,…,D^(n−1)) to restore unit forward arcs. This exactly realizes P with rational weights.

## 2. The ternary and quaternary boundaries
For three deviations summing zero, the parametrization (a+b,−a+b,−2b) gives V=2(a²+3b²). If V>0 and one rational point exists, the conic has infinitely many rational points (rational lines through a point). Only finitely many diagonal permutations can give product polynomial exactly P, as their multisets would equal its roots. Choose another. The sole backward weight then solves the constant coefficient and is nonzero.

For four deviations, Walsh transform gives (a+b+c,a−b−c,−a+b−c,−a−b+c), with V=4(a²+b²+c²). The criterion is exact: for rational positive Q=V/4, clear a square denominator; Q is forbidden precisely when v_2(Q) is even and its odd 2-adic unit is 7 mod 8. For integer uncentered d_i, write N=4s−t² and solve for the three nonconstant Walsh coordinates. If t odd (and s≡t mod 2), N≡3 mod 8 and every three-square representation is odd, so the previous sign rule gives integer d_i. If t even, sum of three integer squares must equal s−t²/4, and this criterion is also sufficient: their sum has parity t/2, as needed to divide by two in the inverse Walsh transform. For V>0 choose an ordering with unequal endpoints.

## 3. Completion into the signed tournament
For fixed diagonals d, let D_0=1 and D_k=(T−d_k)D_(k−1)−Σ_(i≤k−2) w_(k,i) D_(i−1). Each simple cycle is one interval, returning by one backward arc. Consequently gap h weights enter coefficient T^(n−h−1) only via minus their sum; all longer gaps have no effect there. Choose nonzero weights for h=2,…,n−2 with their stipulated sum. There are ≥2 free entries on each such rail, so finitely many zeros can be avoided over Q or Z.

When V>0 and n≥4 order d_1≠d_n. The two penultimate weights can be varied by +x,−x; the constant changes by x(d_n−d_1). Avoid the two zero weights and the one value that would make the final arc zero. This is exactly the peer's compiler, valid already for n=4. Solve the last arc, all integrally if P and d integral.

At V=0, shift the common diagonal to zero. For n≥6 an alternative free rail at interval length n−3 has a nonzero constant contribution: vary [4,n] versus [2,n−2] (same length), keeping the first triangle [1,3] fixed. Only the first of these two intervals can be complemented by a disjoint triangle. At n=6 keep [1,3] fixed and use [4,6] versus [2,4]. Their signed sum leaves the leading rail unchanged; the constant moves by a nonzero slope. All remaining non-full intervals are too long for a disjoint cycle, and have zero constant contribution. Avoid one final-arc zero and two traded-arc zeros. At 3≤n≤5 no two cycles can coexist in a covering permutation, so in centered variable only the full outer arc determines the constant; exactly P(t/n)≠0 makes it usable.

The first-to-last impulse is zero before n−1 and exactly one there. The resolvent cofactor has degree ≤n−1 so is exactly z^(n−1); hence the entire impulse is retained. The outer arc closes the unit chain into a strongly connected tournament. The initial-value observation matrix is unit triangular, so arbitrary initial states transfer via a changing output vector exactly as in Neményi's construction.

Concrete five-state witness for T⁵−14T³:
```
 3  1  0  0  0
 0 -4  1  0  0
 1  0 -1  1  0
 1  1  0  1  1
129 8 10  0  1
```
Order six is the earliest chain realization of T^n with every arc nonzero. Thus five removes the rational/positive integer trace barrier and six removes the degenerate interval barrier. These are different mechanisms; neither is evidence of a Fermat-prime cutoff or an unrestricted Skolem theorem.

## Three distinct archive mechanisms
* [Four-mask named contact balance (Dec 12)](https://github.com/eliottcassidy2000/math/commit/6dc661f2e7ca4d86b0ed4d2138286c48dca6d299): its Walsh transform turns four zero-sum marks into three square directions, literally the n=4 obstruction here.
* [Hilbert-16 quintic 25-sheet marked primitive A4 test (Dec 10)](https://github.com/eliottcassidy2000/math/commit/736cf0d154bce0f18f6d659773b70daf5f25c156): the five-dimensional characteristic vector (1,1,1,1,1) has perpendicular lattice A4; its exact even-norm universality follows from the five-coordinate construction above. This does not settle the geometric 25-sheet problem.
* [Pollock seven-octahedron split-center dyadic repair](https://github.com/eliottcassidy2000/math/commit/a966b195b0d1f033c842763bea1a030a49fe5cd1): moving one center/radius breaks the three-square class obstruction. The transferable principle is freeing a parity mark before the three-square read. The Pollock chart is nonlinear and obtains classes in bounded windows, not all prescribed heights; the five-coordinate trace repair is exact at each integer target.

## Replays
24,321 integer trace pairs t=-60…60, s=s_min+2k (0≤k≤200), exact five-coordinate construction. 2,700 rational norm parameters u/v (1≤u≤300,1≤v≤9), 367 forbidden four-coordinate repairs, 900 exact degree-five integral characteristic completions after clearing denominators. Independently 736 centered zero-variance characteristic targets (orders 6–28), 207 zero constants, 28,704 endpoint impulse reads matched. All arithmetic in matrix replay is BigInt.

```js
function three(n){for(let a=0;a*a<=n;a++)for(let b=a;a*a+b*b<=n;b++){let c=Math.round(Math.sqrt(n-a*a-b*b));if(c>=b&&a*a+b*b+c*c===n)return[a,b,c]}return null}
function diag5(t,s){let q=Math.floor(t/5),r=t-5*q,base=Array.from({length:5},(_,i)=>q+(i<r));let min=base.reduce((a,x)=>a+x*x,0);if(s<min||(s-min)%2)throw Error("infeasible");if(s===min)return base;let e=q; if((e-t)%2===0)e+=(t/5>=e?1:-1); // nearest opposite parity; q<=mean; choose q+1
let L=t-e,N=4*(s-e*e)-L*L;if(N<0||N%8!==3)throw Error("bound");let abc=three(N);if(!abc)throw Error("three");let[a,b,c]=abc;if((L+a+b+c)%4!==0)a=-a;
let x=[(L+a+b+c)/4,(L+a-b-c)/4,(L-a+b-c)/4,(L-a-b+c)/4,e];if(x.some(z=>!Number.isInteger(z))||x.reduce((a,x)=>a+x,0)!==t||x.reduce((a,x)=>a+x*x,0)!==s)throw Error("replay");return x}
let checks=0;for(let t=-60;t<=60;t++){let q=Math.floor(t/5),r=t-5*q,min=(5-r)*q*q+r*(q+1)**2;for(let k=0;k<=200;k++){diag5(t,min+2*k);checks++}}console.log({checks,example:diag5(0,28)})
```
```js
function three(n){for(let a=0;a*a<=n;a++)for(let b=a;a*a+b*b<=n;b++){let c=Math.round(Math.sqrt(n-a*a-b*b));if(c>=b&&a*a+b*b+c*c===n)return[a,b,c]}return null}
function reps(u,v){let t=u*v,k=0;while(t%4===0){k++;t/=4}let bad=t%8===7,den=v,dd=0,n=u*v;if(bad){let b=1;while(u*v*b*b<=5*4**k)b+=2;den=v*b;dd=2**k; n=u*v*b*b-5*dd*dd}let abc=three(n);if(!abc)throw Error("three "+u+"/"+v);let[a,b,c]=abc,d=dd;let x=[a+b+c+d,a-b-c+d,-a+b-c+d,-a-b+c+d,-4*d];if(x.reduce((s,z)=>s+z,0)!==0||x.reduce((s,z)=>s+z*z,0)*v!==4*u*den*den)throw Error("variance");return{x,den,bad}}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function char(M){let D=[[1n]];for(let k=0;k<M.length;k++){let p=mul(D[k],[-M[k][k],1n]);for(let i=0;i<k-1;i++)for(let j=0;j<D[i].length;j++)p[j]-=M[k][i]*D[i][j];D.push(p)}return D.at(-1)}
function compiler(P,d){let n=d.length;let M=d.map((z,i)=>d.map((_,j)=>i===j?z:j===i+1?1n:0n));for(let h=2;h<n-1;h++){let r=n-h,sum=char(M)[r-1]-P[r-1],done=false;for(let x=1n;x<=4n&&!done;x++){let w=Array(r).fill(1n);w[r-2]=x;w[r-1]=sum-BigInt(r-2)-x;if(!w[r-1])continue;for(let i=0;i<r;i++)M[i+h][i]=w[i];if(h===n-2&&char(M)[0]===P[0]){for(let i=0;i<r;i++)M[i+h][i]=0n;continue}done=true}if(!done)throw Error("compile")}M[n-1][0]=char(M)[0]-P[0];if(!M[n-1][0]||char(M).some((x,i)=>x!==P[i]))throw Error("last");return M}
let count=0,repair=0,fixtures=0;for(let u=1;u<=300;u++)for(let v=1;v<=9;v++){let {x,den,bad}=reps(u,v);count++;repair+=bad;if(u<=100){let d=x.map(BigInt);d.sort((a,b)=>a<b?-1:a>b?1:0);let P=[1n];for(let z of d)P=mul(P,[-z,1n]);for(let j=0;j<3;j++)P[j]+=BigInt((u*17+v*19+j*31)%23-11);compiler(P,d);fixtures++}}
console.log({count,repair,fixtures,example:reps(7,1)})
```
```js
function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function char(M){const n=M.length,D=[[1n]];for(let k=0;k<n;k++){let p=mul(D[k],[-M[k][k],1n]);for(let i=0;i<k-1;i++)if(M[k][i])for(let j=0;j<D[i].length;j++)p[j]-=M[k][i]*D[i][j];D.push(p)}return D[n]}
function compile(P){let n=P.length-1;if(P[n]!==1n||P[n-1]||P[n-2])throw Error("center");let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j===i+1?1n:0n));let critical=n-4;
for(let h=2;h<n-1;h++){let q=n-h,tot=char(M)[q-1]-P[q-1]; // index q-1
// choose h-gap values, all nonzero, sum tot
let found=false;
for(let a=1n;a<=8n&&!found;a++){let w=Array(q).fill(1n);
if(h===critical&&n>=7){ // varying [4,n] vs [2,n-2]; q=4 
w[3]=a; w[1]=tot-w[0]-w[2]-w[3];
}else if(n===6&&h===2){w[0]=1n;w[3]=a;w[2]=1n;w[1]=tot-2n-a}
else{w[q-2]=a;w[q-1]=tot-BigInt(q-2)-a}
if(w.some(x=>!x))continue;for(let i=0;i<q;i++)M[i+h][i]=w[i];
if((h===critical&&n>=6)&&char(M)[0]===P[0]){for(let i=0;i<q;i++)M[i+h][i]=0n;continue}
found=true;
}
if(!found)throw Error("no weights "+n+" "+h);
if(char(M)[q-1]!==P[q-1])throw Error("coefficient");
}
M[n-1][0]=char(M)[0]-P[0];if(!M[n-1][0])throw Error("last");
if(char(M).some((x,i)=>x!==P[i]))throw Error("char");return M
}
function walk(M,L){let n=M.length,v=Array(n).fill(0n),a=[];v[0]=1n;for(let t=0;t<L;t++){a.push(v[n-1]);let w=Array(n).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)w[j]+=v[i]*M[i][j];v=w}return a}
let count=0,terms=0,maxDigits=0,zeroConstants=0,example;
for(let n=6;n<=28;n++){for(let k=0;k<32;k++){let P=Array.from({length:n+1},(_,i)=>i===n?1n:i>=n-2?0n:BigInt(((i+1)*(k+3)*37+i*i*11+k*k*7)%31-15));if(k%4===0)P[0]=0n;if(k===0)P=Array(n).fill(0n).concat(1n);if(!P[0])zeroConstants++;
let M=compile(P),a=walk(M,2*n+5),b=Array(a.length).fill(0n);b[n-1]=1n;for(let t=n;t<b.length;t++)for(let i=1;i<=n;i++)b[t]-=P[n-i]*b[t-i];if(a.some((x,i)=>x!==b[i]))throw Error("walk");terms+=a.length;count++;for(let row of M)for(let x of row)maxDigits=Math.max(maxDigits,String(x<0n?-x:x).length);if(n===6&&k===0)example=M.map(r=>r.map(Number));
}}console.log({count,terms,maxDigits,zeroConstants,example})
```

The three scripts are independent (run separately to avoid redeclared function names). No general Skolem, absolute-shtuka, or Pollock proof is claimed.
