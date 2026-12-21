# Project 11: lifting the Witt translation clock, with a sharp degree obstruction

[The previous Lang trace audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c9bb776441f386cee3e12952720e69871fb5ba4e/research/heraclitus-project11-lang-trace-sharp-filter-cutoff.md) distinguished an algebra trace-one splitting from a geometric point section. There is a different lift one can actually construct: preserve the cyclic translation law, not a section of the quotient.

## Original source chain

The original [Project 11 M14500 lines 16–41](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M14500.lean#L16-L41) identifies w181528/w995281 as the coordinate evaluation of the universal vector. w252844 computes w073250 on a generator as the corresponding coordinate of the sum of the two universal vectors. Separately w763967 identifies equality after Witt truncation with equality of all digits below depth. The [M31110 carry argument](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/Q/M31110.lean#L230-L278) computes the lower-coordinate carry in the actual additive law. Thus the finite-depth test below uses the original marked translation action, not an arbitrary permutation of its points. The reading edition remained [f43740422600d2ee86e973ff98fc44bd437d142e](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/f43740422600d2ee86e973ff98fc44bd437d142e), with no open PR at inspection. The lifting statement below is an independent local argument; no standalone Lean check is claimed.

## Compatible finite-precision lifts exist in every depth

Over F_p let σ be the generator of translations by W_d(F_p), a cyclic group of order N=p^d, acting on the coordinate polynomial ring of W_d. Let h be a polynomial whose orbit sum under σ is 1. Such h exists by the preceding Lang trace calculation: take (−1)^d times the product of digit variables to powers p−1.

Then for every k≥1 the action has a compatible lift of the same exact order to polynomial automorphisms modulo p^k. The resulting lift acts on the p-adic completion of the polynomial ring.

Inductively lift the coordinates of an order-N automorphism from modulus p^k to p^(k+1) arbitrarily, giving F. This is still an automorphism: lift an inverse and correct the two compositions, which differ from the identity by maps with square-zero p^k coefficients. Its Nth power is id+p^k D, where D is a derivation over F_p; the product rule follows by expanding once and using p^(2k)=0 at this precision. Since F commutes with F^N, D is invariant under conjugation by σ. Replacing F by (id+p^k E)F changes its Nth-power defect to
```
 D + Σ_(i=0)^(N−1) σ^i E σ^(−i).
```
Choose E=−hD, a derivation. The orbit sum property and invariance cancel the defect exactly. The order cannot decrease because reduction modulo p already has order N. Each step is compatible with the earlier polynomial action. Taking the inverse limit gives the claimed automorphism of the completed ring, not a bound on polynomial degree.

## One digit: the first correction has sharp degree p−1

Modulo p² write a lift of x↦x+1 as x↦x+1+p f(x). Iterating p times yields
```
 F^p(x)=x+p[1+Σ_(i∈F_p) f(x+i)]  (mod p²)
```
as a polynomial identity, not just equality on residue points. Hence order p is possible exactly when the displayed trace of f is −1. Every polynomial of degree <p−1 has trace zero, because each of its binomial summands contains a sum of powers of degree <p−1 over F_p. At degree p−1 the trace of x^(p−1) is −1, so the leading coefficient must be 1 and this condition is sufficient. This reproduces the sharp Lang weight cutoff in an actual order-preserving lift.

For **odd p** no bounded-degree polynomial can supply all these lifts. An automorphism of Z_p[x] is affine by degree multiplicativity. An affine automorphism of order p must have multiplier a pth root of unity, and Q_p has no nontrivial pth root of unity for odd p: reduction gives residue 1, and the binomial valuation of (1+p^r u)^p−1 is r+1 for r≥1 and unit u. With multiplier 1 a finite-order affine translation is the identity in characteristic zero, contradicting the required reduction. More strongly, even allowing unrelated lifts at each precision, a uniformly bounded degree would give a coefficientwise convergent subsequence by compactness of finitely many Z_p coefficient registers. The limit would satisfy F^p=id and have the same reduction, again impossible. At p=2 the finite-degree exception x↦1−x exists.

This is a one-prime, formal-versus-algebraic comparison. It does not lift absolute Frobenius on a global object or reconstruct the unpublished absolute-shtuka definition.

## Polynomial replay

The following composes the one-digit lift in (Z/p²)[x], verifying coefficients, for nine primes.

```js
function check(p){
 const mod=p*p, norm=x=>((x%mod)+mod)%mod;
 const plus=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>norm((a[i]||0)+(b[i]||0)));
 function times(a,b){const r=new Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=norm(r[i+j]+a[i]*b[j]);while(r.length>1&&!r.at(-1))r.pop();return r;}
 function compose(a,b){let r=[0];for(let i=a.length-1;i>=0;i--)r=plus(times(r,b),[a[i]]);while(r.length>1&&!r.at(-1))r.pop();return r;}
 const f=new Array(p).fill(0);f[0]=1;f[1]=1;f[p-1]=norm(f[p-1]+p);
 let r=[0,1];for(let i=0;i<p;i++)r=compose(f,r);
 if(r.join()!=="0,1")throw Error(p);
}
for(const p of [2,3,5,7,11,13,17,19,23])check(p);
```
