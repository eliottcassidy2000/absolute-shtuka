# Euler factors and exact root-count laws for alternating binomial wings

Use the [exact reserve-prime affine Galois fibers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f8e78a01dcd541217c7c8b8550259c613ef42fc2/sources/project11-binomial-wing-exact-galois-fiber.md). We count rational roots at unramified good primes of a fixed wing. [Chebotarev](https://live.ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_lec28.pdf) transfers the uniform-element conjugacy-invariant distribution of its finite group. This is about these Galois groups, not a general independence assertion for arbitrary Witt packets.

For each odd prime power \(q^n\parallel t\), let \(r=v_q(a-1)\) capped at \(n\) for a uniform unit multiplier \(a\). Its distribution is
\[
r=0:\frac{q-2}{q-1};\qquad
1\le r<n:q^{-r};\qquad
r=n:\frac{1}{(q-1)q^{n-1}}.
\]
Given \(r\), the local root count is \(q^r\) with probability \(q^{-r}\), otherwise zero. This uses the affine fixed-point equation \((a-1)x=-b\) and the independent uniform odd-prime offset \(b\). The local positive-root probability is exactly
\[
 F_q(n)=1-\frac{q}{q^2-1}(1-q^{-2n}).
\]

For an even wing write \(t=2^n m\) with \(n\ge2\) and \(m\) odd. In the two-primary factor the allowed parity of \(b\) is \((a-1)/2\bmod2\). For \(r=1\) (that is \(a\equiv3\bmod4\)), the local root count is always zero. For \(r\ge2\), the count is \(2^r\) with probability \(2^{1-r}\), otherwise zero. The law of \(r\) is \(2^{-r}\) for \(1\le r<n\) and \(2^{1-n}\) at \(r=n\). Consequently its positive-root probability is
\[
 F^{\rm tw}_2(n)=\sum_{r=2}^{n-1}2^{1-2r}+2^{2-2n}
              =\frac{1+8\cdot 4^{-n}}6 .
\]
All CRT factors are independent *after* imposing the parity fiber inside the two-primary factor. The global root count is the product of these independent local root counts. This gives its entire distribution; the root-positive probability is the product of the displayed factors. Conditional on having a root, the product coordinates remain independent under their local conditional laws.

## Moments and a literal 24/8 link

The global mean root count is \(1\), also explained by transitivity and Burnside. The second raw moment is \(\tau(t)\) for odd square \(t\), and \(2n\,\tau(m)\) in the even case. Indeed at odd \(q^n\), conditional \(r\) contributes \(q^r\) to the second moment, and averaging gives \(n+1\). The twisted two-primary average is \(2n\). Thus the same mean can hide very different second-moment root fluctuation. The third raw moment factors too: each odd factor contributes \(((q+1)q^n-2)/(q-1)\) and the twisted two-primary factor contributes \(6\cdot 2^n-8\).

At wing degree \(24=8\cdot3\), the positive root counts are 4, 8, 12, 24, with probabilities \(1/16,1/32,1/48,1/96\) respectively. The rational-root density is exactly **1/8**, complete splitting is **1/96**, and the variance is **11**. This is a real \(24\mapsto1/8\) arithmetic calculation for a specified family of binomial fields, not a claim that every earlier occurrence of the 1/8 wedge is this density.

Over growing wing degrees the density can tend to zero, but its smallest scale is order \(1/\log\log t\). Each odd \(F_q(n)\) differs from \(1-1/q\) by a factor \(1+O(q^{-3})\), uniformly in \(n\ge1\), and the even factor stays between \(1/6\) and \(1/4\). [Mertens' product theorem](https://math.colgate.edu/~integers/graham17/graham17.pdf#page=1) gives the uniform lower order: primes greater than \(\log t\) contribute a factor bounded below, since their reciprocal sum is at most \(1/\log\log t\) by the product constraint. Odd squared primorials or four times odd primorials attain this order. This asymptotic varies the degree across different global wings; it is not a uniform prime error term for Chebotarev and does not provide the terminal Witt witness.

Archive draws: [Lonely Runner dissociated arcs versus Mertens coverage](https://github.com/eliottcassidy2000/math/commit/04d414f8045acfc46c15783d576fe47ab659d673), [Bernoulli corner boundary audit](https://github.com/eliottcassidy2000/math/commit/4212bbf7010b652dacd7517b2f0a240b790e0765), and [Mathieu-property obstruction in twisted de Rham classes](https://github.com/eliottcassidy2000/math/commit/8b1398bae9580208bc3d962b932357b15ddea603). One-point averages, boundary valuation contributions, and a global vanishing test represent different observables.

```js

function gcd(a,b){return b?gcd(b,a%b):a;}
const N=24;
const H={};let all=0;
for(let a=0;a<N;a++)if(gcd(a,N)===1)for(let b=0;b<N;b++)if(b%2===((a-1)/2)%2){
  let R=0;for(let x=0;x<N;x++)if(((a-1)*x+b)%N===0)R++;
  H[R]=(H[R]??0)+1;all++;
}
if(all!==96||JSON.stringify(H)!=='{"0":84,"4":6,"8":3,"12":2,"24":1}')throw Error("degree-24 law");
```
