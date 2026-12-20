# The Project 11 Witt translation tail converges, not just in valuation

**Proved for the full scalar \(p\)-typical Witt chart.** Put \(c_i=(p^a)_i\), \(a\ge1\), and \(\ell=\log_p(c_a)\), where at \(p=2\) use \(\log_2(c_a^2)/2\). Here the subscript denotes the \(p\)-adic logarithm, not a real logarithm to base \(p\). The pivot \(c_a\) is a unit. There is a unique \(x\in p^2\mathbb Z_p\) satisfying
\[
x+\sum_{s\ge1}\frac{x^{p^s}}{p^s}=-\ell .
\]
Every tail term \(c_{a+r}\), \(r\ge1\), agrees with \(x\) modulo \(p^r\). In particular the valuation plateau of the [prime-power iterate tail law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/32869168270449131f66c31169a339f913f0858c/research/heraclitus-project11-witt-prime-power-iterate-tail-precision.md) eventually stabilizes at **every fixed digit precision**. This is a statement about the translation coefficients, not about identifying Witt vectors by their valuation lists.

## Fixed point and convergence

The cited valuation law gives \(v_p(c_{a+r})\ge2\) for all \(r\ge1\), and shows that \(\ell\in p^2\mathbb Z_p\). For \(p=2,a=1\) the pivot is −1 and \(\ell=0\). On \(p^2\mathbb Z_p\), \(x\mapsto -\ell-\sum_{s\ge1}p^{-s}x^{p^s}\) is a contraction. In fact, for \(u,v\in p^2\mathbb Z_p\), scale out one factor \(p\). The scaled difference has valuation at least one, so each of the \(s\) repeated \(p\)-th powers adds at least one digit of agreement. After restoring the factor and dividing by \(p^s\), this proves
\[
v_p\!\left(p^{-s}(u^{p^s}-v^{p^s})\right)\ge
v_p(u-v)+p^s-1\ge v_p(u-v)+s.
\]
The terms are bounded individually by \(2p^s-s\) in valuation from below, so the sum converges and the contraction gives a unique fixed point.

The normalized ghost recursion at \(i=a+r\) has the form
\[
c_{a+r}=\frac{1-c_a^{p^r}}{p^r}
-\sum_{1\le s<r}\frac{c_{a+r-s}^{p^s}}{p^s}
-\sum_{1\le h\le a}\frac{p^{a-h}c_{a-h}^{p^{r+h}}}{p^{a+r}}.
\]
The first term is \(-\ell\) modulo \(p^r\): \(c_a^{p^r}=\exp(p^r\ell)\) for \(r\ge1\), also in the binary case since the sign disappears, and the quadratic and later normalized exponential terms are divisible by \(p^r\). The last sum is zero modulo \(p^r\), since each term has valuation \(h(p^{r+h}-1)-r\ge r\). The missing \(s\ge r\) terms of the fixed-point series are zero modulo \(p^r\), since \(2p^s-s\ge r\). Finally every \(s<r\) pair of terms agrees mod \(p^r\) by induction on \(r\) and the gain of at least \(s\) from the displayed inequality. This starts at \(r=1\) with empty previous tail.

## Readout and boundary

For \(p=2,a=2\), the pivot is \(c_2=-81\); the limiting tail is 48 mod 128 and 176 mod 256. Thus the mod-32 appearance threshold is only the first bit of a repeatable deep-tail value. The limit is zero in the exceptional binary one-double case, consistent with its strictly rising valuations. The named distinction is like the [older p-adic Bellman tail test](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/witt-clock-digit-loss-lp-persistency.md): the valuation gives the first readable digit, while the normalized recurrence identifies values and their stabilization. Unlike a full lattice return clock, this is convergence of one coordinate sequence after shifting the depth; it is not a period of all images. The original [Project 11 translation interface](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L230-L271) licenses the coordinate interpretation, not global descent or a statement about a restricted chart.

## Exact replay

800 modular tail comparisons. Computing the pivot modulo \(p^{K+1}\) suffices for the normalized pivot term at visible precision \(K\): repeated \(p\)-th powers lift an agreement of positive depth by at least one at each step.

```js
function pow(a,n,m){let y=1n;a%=m;for(;n;n>>=1n,a=a*a%m)if(n&1n)y=y*a%m;return y}
function coords(p,a,L,K){const cs=[];for(let i=0;i<=L;i++){
 const d=p**BigInt(i),m=d*p**BigInt(K);let z=p**BigInt(a);
 for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(cs[j],p**BigInt(i-j),m);
 z=(z%m+m)%m;if(z%d)throw Error('integral');cs.push(z/d);}
 return cs;}
function limit(p,c,K){
 const Q=p**BigInt(K),v=p===2n?4n:p-1n;
 const r=BigInt(K+2),R=p**r;
 const e=(1n-pow(c,R,Q*R))/R;
 let x=0n;
 for(let i=0;i<=K;i++){
  let y=e;
  for(let s=1n;v*p**s-s<BigInt(K);s++){const z=p**s;y-=pow(x,z,Q*z)/z;}
  x=(y%Q+Q)%Q;
 }return x;
}
let n=0,ex=[];
for(const p of [2n,3n,5n,7n])for(let a=1;a<=6;a++)for(let K=5;K<=12;K++){
 const c=coords(p,a,a+K+3,K+1);
 const x=limit(p,c[a],K),m=p**BigInt(K);
 for(let j=a+K;j<c.length;j++){if(c[j]%m!==x)throw Error([p,a,K,j,c[j]%m,x]);n++}
 if(a===2&&K===12)ex.push([String(p),String(x),String(x%128n)]);
}
console.log(n,ex);
```
