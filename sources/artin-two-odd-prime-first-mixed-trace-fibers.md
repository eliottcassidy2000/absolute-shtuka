# First genuinely mixed fibers of a primitive trace at two odd primes

For distinct odd primes \(p<q\), write a rank-\(R\) complex multiplicity array of order dividing \(pq\) on the CRT grid \(p\times q\). Keep the rank and primitive conductor-\(pq\) trace, forgetting conductors \(p,q\). The [binary–odd case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/28667cf8231493219f4a520e8a4fe17a796166c8/sources/artin-two-prime-shared-offset-trace-fibers.md) has a one-offset formula. Here we isolate the first interaction of the two odd axes, and count it exactly.

Two same-rank arrays have the same primitive trace iff their difference is \(D_{ij}=u_i+v_j\), with integral \(u,v\) of sum zero. The tensor products of the two cyclotomic bases show that the primitive trace reads exactly the anchored rectangle contrasts. The sum of entries in \(D\) is zero, so \(q\sum u=-p\sum v\); coprimality permits one unique constant shift of \(u,v\) that makes both sums zero. Call a difference mixed if neither vector vanishes.

* The first rank where mixed differences occur is \(T=p+q-2\).
* At \(T\) there are exactly \(p(p-1)q(q-1)/2\) mixed fibers. Each has exactly two arrays, both already of exact order \(pq\).
* Through rank \(T\), the largest fiber still comes from one axis alone. For positive \(R\le T\), let \(F_{a,b}(R)=\binom{\lfloor R/a\rfloor+b-1}{b-1}\). The unrestricted maximum is \(\max(F_{p,q},F_{q,p})\); the exact-order maximum is \(\max(F_{p,q}-\mathbf1_{p\mid R},F_{q,p}-\mathbf1_{q\mid R})\).

## Proof

The mass of the positive part of \(D\) is \( \tfrac12\sum_{ij}|u_i+v_j|\) and cannot exceed \(R\). Summing first along the columns gives the lower bound \((q/2)\sum_i |u_i|\). If \(\sum_i|u_i|\ge4\), this gives \(2q>T\). Otherwise for a mixed pair at rank at most \(T\), \(u\) has one plus and one minus. Its two nonzero rows contribute at least \(2q\) to the absolute sum. The \(p-2\) zero rows contribute exactly \((p-2)\sum_j|v_j|\), at least \(2(p-2)\). Equality holds when \(v\) also has one plus and one minus, and only then since \(p\ge3\).

At \(T\), the two arrays must be precisely \(D^+\) and \(D^-\). The first has a unique entry 2 at the plus intersection. The missing cell on that row and the missing cell on that column identify the minus column and minus row. Thus there is only one possible mixed partner. Neither array contains a completely positive row or column, so neither can have a pure-axis partner. Their supports each project onto at least two rows and two columns, hence see both prime factors of the order in the marked coordinates. Swapping the two arrays changes the sign of \(D\) and accounts for the factor 2 in the count.

If all differences in a fiber are pure, they must use the same axis: differences relative to one point in two distinct directions would give a mixed pair. For a column-shift fiber, subtract the minimum within each column as its fixed baseline. The residual units each cost \(p\) in rank, with free distribution into \(q\) columns. Maximizing gives \(F_{p,q}\). A nonzero remainder in the rank may be placed in a primitive coordinate of the baseline, so it costs nothing to impose exact order. With zero remainder, the maximizing baseline is zero and the sole all-in-column-zero array is excluded. A nonzero baseline then costs at least one residual unit, and \(F_{p,q}-1\) is no smaller than the corresponding reduced composition count. The row case is transposed. At \(R=T\), both axis maxima dominate a two-element mixed fiber, even in exact order.

For order 15, \(T=6\), and there are 60 genuinely mixed two-element fibers; the global maxima are still 15 without the order condition and 14 with it. The replay checks 54,263 multiplicity arrays up to rank six using only integer rectangle contrasts.

This is an exact first cross-axis interaction threshold for a finite trace menu, not cross-prime Frobenius transport for a shtuka over Spec Z.

```js
function replay(p,q,R){
const F=new Map(),T=p+q-2,a=Array(p*q).fill(0);let n=0;
function go(i,r){
 if(i<a.length-1){for(let k=0;k<=r;k++){a[i]=k;go(i+1,r-k)}return}
 a[i]=r;n++;
 const z=[];for(let j=1;j<p;j++)for(let k=1;k<q;k++)z.push(a[j*q+k]-a[j*q]-a[k]+a[0]);
 const key=z.join(),f=F.get(key)??{n:0,x:0,base:a.slice(),mixed:false};f.n++;
 if(a.some((v,j)=>v&&j>=q)&&a.some((v,j)=>v&&j%q))f.x++;
 const d=a.map((v,j)=>v-f.base[j]);
 f.mixed||=d.some((v,j)=>v!==d[j%q])&&d.some((v,j)=>v!==d[j-j%q]);
 F.set(key,f);
}
go(0,R);
const choose=(n,k)=>{let v=1;for(let j=1;j<=k;j++)v=v*(n+1-j)/j;return v;};
const size=(a,b)=>choose(Math.floor(R/a)+b-1,b-1);
const exact=(a,b)=>size(a,b)-Number(R%a===0);
const v=[...F.values()],g=v.filter(f=>f.mixed),h=R===T?p*(p-1)*q*(q-1)/2:0;
if(Math.max(...v.map(f=>f.n))!==Math.max(size(p,q),size(q,p))||
 Math.max(...v.map(f=>f.x))!==Math.max(exact(p,q),exact(q,p))||
 g.length!==h||g.some(f=>f.n!==2||f.x!==2))throw Error(JSON.stringify({p,q,R,h,n,g:g.length}));
return n;
}
let n=0;for(let R=1;R<=6;R++)n+=replay(3,5,R);console.log({n});
```
