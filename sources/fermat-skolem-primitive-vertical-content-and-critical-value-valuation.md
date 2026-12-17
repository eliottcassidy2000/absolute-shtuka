# The primitive Skolem interval guard: remove vertical content even at real zeros

This is a rank-one deobfuscation note for the critical-value/sign-propagation step of [Project 03, M15772](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M15772.lean#L193-L263). It concerns the [moving-reflection interval normal form](https://github.com/eliottcassidy2000/math/blob/a9e5d7ce21f2b4aa3ed259aa417e279e159e7426/research/ramanujan-skolem-moving-circle-radius-removes-discriminant-factor.md), not a change to the released Lean theorem or a general absolute-shtuka existence argument.

Let \(F(X,v)=a_D(X)v^D+\cdots+a_0(X)\) on the interval \([-\sqrt L,\sqrt L]\), with \(L>0\) for real \(X\), and let \(Y\) denote its minimum. Work over a characteristic-zero embedded coefficient field. In the endpoint–discriminant guard
\[
C(X,Y)=(F(X,\sqrt L)-Y)(F(X,-\sqrt L)-Y)\operatorname{disc}_v(F-Y)
\]
**remove every common factor in \(X\) of its \(Y\)-coefficients**, even if the factor has real zeros. Then remove the persistent power of \(Y\). The resulting primitive polynomial \(P\) still satisfies \(\mu(X)=0\) or \(P(X,\mu(X))=0\) at every real \(X\), and \(P(X,0)\) is nonzero as a polynomial.

The reason is that at every point where \(\mu\ne0\), it stays nonzero nearby by continuity; choose nearby parameters avoiding the finite zero set of the removed content, then pass to the limit in \(P\). If \(\mu\) were negative anywhere above the largest real zero of \(P(X,0)\), despite being eventually nonnegative, a boundary point of the negative set in that interval would give \(P(X,0)=0\). Unlike the previous radius factor, the removed content need not be positive or nonvanishing on the real line.

## Exact local multiplicities

The endpoint product is monic in \(Y\), so its vertical content is 1. For an irreducible \(\pi(X)\), extend its valuation to the algebraic closure of the function field and take \(r_i\) to be the \(D-1\) derivative roots, counted with multiplicity. Then
\[
\nu_\pi(\operatorname{content}_Y C)=
(D-1)\nu_\pi(a_D)+\sum_{i=1}^{D-1}\min(0,\nu_\pi(F(r_i))).
\]
Indeed the discriminant is, up to a nonzero constant, \(a_D^{D-1}\prod_i(F(r_i)-Y)\) by the [resultant product identity](https://reference.wolfram.com/language/ref/Discriminant.html). Extend the valuation by the Gauss rule in \(Y\); its residue is transcendental over the residue field of the algebraic extension, so no cancellation occurs between a critical value and \(Y\). This is an exact multiplicity formula, including escaping critical points.

The possible vertical factors are precisely the irreducible divisors of \(\gcd(a_D,a_{D-1})\). For the support test homogenize \(F-Y\) to binary degree \(D\). Its generic finite roots in the residue field are simple because \(Y\) is transcendental and the residue has characteristic zero. A repeated root at infinity occurs exactly when the top two coefficients vanish; if the reduction is constant, all roots are at infinity and \(D\ge2\) gives the same conclusion. For \(D=1\) the discriminant is the constant 1 instead.

## Sharp extra degree saving from harmonic content

In the moving normal form write \(F=c_0+G F_0\) with \(G\) the gcd of all normalized nonconstant harmonic coefficients. The derivative critical roots are the same as those of \(F_0\); the critical-value formula shows that \(G^{D-1}\) divides the raw discriminant. After removing radius and vertical content the degree bound becomes
\[
\deg_X P\ \le\ 2DE-D(D-1)d-(D-1)e,\qquad e=\deg G .
\]
At a prime of \(G\) where the highest coefficient of \(F_0\) is a unit, all its derivative roots are integral, and the displayed multiplicity is exactly \((D-1)\nu_\pi(G)\).

For \(D\ge2,d\ge1,E\ge Dd+e\) this bound is sharp for the **guard**, not necessarily for a sign-only formula. Take \(h=(X+i)^d\), \(G=(X-1)^e\), \(A_D=G X^{E-Dd-e}\), \(A_{D-1}=G\), and \(c_0=3X^E\) in the normalized harmonic coordinates (also \(A_1=G\) when \(D>2\)). The top two power coefficients after dividing by \(G\) have gcd 1; at \(X=1\) the leading quotient is nonzero. Thus the only vertical factor is exactly \(G^{D-1}\). As \(X\to+\infty\), the original unit-interval form divided by \(X^E\) tends to \(3+2T_D\), with nonzero endpoint values and distinct roots. Therefore the raw endpoint–discriminant degree before the radius and content divisions is exactly \(2DE\) already at \(Y=0\); there is no persistent \(Y\) factor in this example. Both degree savings are attained.

## Two examples that separate the layers

- On \([-1,1]\), \(F=1+X v^4+v\) has **coprime nonconstant coefficients**, yet the raw guard has the vertical factor \(X^2\). After removing it the guard is, up to sign, \((X-Y)(X+2-Y)(256X(Y-1)^3+27)\). The removed factor has a **real** zero: the actual minimum crosses zero there, and the primitive endpoint factor still detects it.
- For \(F=X^m v^D+v^k\), \(1\le k<D\), put \(s=D-k\), \(g=\gcd(D,k)\). Zero contributes \(Y^{k-1}\). For the other derivative roots, \(v^s=-k/(D X^m)\) and \(F=s v^k/D\). Consequently the discriminant is, up to sign,
\[
X^{m(s-1)}Y^{k-1}
\left(D^{D/g} X^{mk/g}Y^{s/g}-(-k)^{k/g}s^{s/g}\right)^g .
\]
The vertical factor, persistent zero value, and repeated reporting of the same nonzero critical value are three independent reasons to shrink the cutoff guard. After division and deduplication the nonzero critical-value factor has \(X\)-degree \(mk/g\).

## Exact specialization replay

```js

function determinant(a){a=a.map(r=>[...r]);let prev=1n, sign=1n;for(let k=0;k<a.length-1;k++){let pivot=k;while(pivot<a.length&&a[pivot][k]===0n)pivot++;if(pivot===a.length)return 0n;if(pivot!==k){[a[pivot],a[k]]=[a[k],a[pivot]];sign=-sign;}let d=a[k][k];for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++){let top=d*a[i][j]-a[i][k]*a[k][j];if(top%prev)throw Error("Bareiss");a[i][j]=top/prev;}for(let i=k+1;i<a.length;i++)a[i][k]=0n;prev=d;}return sign*a.at(-1).at(-1);}
function disc(p){const d=p.length-1,q=p.slice(1).map((x,k)=>x*BigInt(k+1));let v=[],P=[...p].reverse(),Q=[...q].reverse(),n=2*d-1;for(let i=0;i<n;i++){let r=Array(n).fill(0n),w=i<d-1?P:Q,h=i<d-1?i:i-(d-1);for(let j=0;j<w.length;j++)r[h+j]=w[j];v.push(r);}return (d*(d-1)/2%2?-1n:1n)*determinant(v)/p.at(-1);}
function gcd(a,b){return b?gcd(b,a%b):a;}
let checks=0;
for(let D=3;D<=9;D++)for(let K=1;K<D;K++)for(let M=1;M<=3;M++){
 const g=gcd(D,K),d=BigInt(D),k=BigInt(K),m=BigInt(M),b=BigInt(g),h=d-k;
 let ratio=null;
 for(const X of [-3n,-1n,1n,2n])for(const Y of [-4n,-1n,0n,1n,3n]){
   const p=Array(D+1).fill(0n);p[0]=-Y;p[K]=1n;p[D]=X**m;
   const lhs=disc(p);
   const rhs=X**(m*(h-1n))*Y**(k-1n)*
      (d**(d/b)*X**(m*k/b)*Y**(h/b)-(-k)**(k/b)*h**(h/b))**b;
   if(!rhs){if(lhs)throw Error("zero");continue;}
   if(ratio===null){if(lhs%rhs)throw Error("unit");ratio=lhs/rhs;}
   if(ratio!==1n&&ratio!==-1n||lhs!==ratio*rhs)throw Error("identity");
   checks++;
 }
}
for(const x of [-4n,-1n,1n,4n])for(const y of [-5n,0n,1n,8n]){
 const d=disc([1n-y,1n,0n,0n,x]);
 if(d!==-x*x*(256n*x*(y-1n)**3n+27n))throw Error("quartic");
}
if(checks!==1764)throw Error('count');
console.log(checks);
```