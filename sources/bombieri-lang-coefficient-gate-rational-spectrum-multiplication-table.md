# The exact rational spectrum of the Lean coefficient gate

The [first source-size reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/098eb48c96907d738a9b58412f96b7ba06370320/sources/bombieri-lang-lean-size-marked-toric-carry-gates.md) found two different filters and sharp outer bounds for a single carry. The gap inside the algebraic-coefficient filter has a precise arithmetic shape.

Fix size \(g\ge1\), and set \(H=2^g\). The nonzero individually admissible coefficients are the roots of nonzero integer polynomials of degree at most \(g\) and coefficient mass at most \(H\). This follows directly from [M33179:18](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33179.lean#L18), [M48547:15](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M48547.lean#L15) and [M51105:19–26](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M51105.lean#L19-L26).

**Rational replacement theorem.** A reduced positive rational \(C/D\) is a ratio of two nonzero admissible algebraic coefficients iff it is a ratio of two admissible *rational* coefficients. Explicitly, there must exist factorizations \(C=c_1c_2,D=d_1d_2\) with \(c_1+d_1\le H,\ c_2+d_2\le H\). In particular the positive integer ratios are exactly the distinct entries in the \((H-1)\)-by-\((H-1)\) multiplication table.

To prove the replacement, suppose \(\beta=(C/D)\alpha\) and let \(P\in\mathbb Z[X]\) be the primitive minimal polynomial of \(\alpha\), of degree \(n\), with coefficients \(a_j\). Let \(b_j\) be the primitive minimal coefficients for \(\beta\). The lead and nonzero constant magnitudes of both primitive polynomials are at most \(H-1\): strip zero powers from a bounded integer witness, then use the primitive factorization over \(\mathbb Z\), whose leading and constant coefficients multiply. The scaled polynomial for \(\beta\) has coefficients \(a_j C^{n-j}D^j\). Divide by their gcd \(G\) to make it primitive. By coprimality and primitivity no prime outside \(CD\) divides \(G\). The \(C\)-part \(G_C\) divides \(a_n\) by inspecting the leading coefficient; the \(D\)-part \(G_D\) divides \(a_0\) by inspecting the constant. Consequently
\[
 C^n\mid G_C b_0,\quad D^n\mid G_D b_n,\qquad
 C^n,D^n\le(H-1)^2.
\]
If \(n\ge2\), this implies \(C,D\le H-1\). Replace the two coefficients by \(1/C\) and \(1/D\), both admitted by linear polynomials. If \(n=1\), the original coefficients were rational already.

A rational \(u/v\) in lowest terms is individually admitted exactly when \(|u|+v\le H\). Its primitive linear polynomial realizes this cost, and the same leading/constant argument is a lower bound. From a ratio \(xv/(yu)\) of two such coefficients, distribute the factors of the reduced numerator among \(|x|\) and \(v\) and the factors of the reduced denominator among \(y\) and \(|u|\). Each distributed factor stays within its original budget. Conversely the stated factors give the admissible ratio \((c_1/d_1)/(d_2/c_2)\).

**Exact carry register in the two-term degree window.** Let \(X=t,\ Y=(C/D)t^r\) with \(r\le g<2r\). In each exponent block through degree \(g\), at most two distinct monomials can appear: a difference of two in the \(Y\)-powers would force the lower-\(Y\) monomial to have \(X\)-power at least \(2r\). A relation is therefore possible exactly when its nonzero block with two terms realizes the ratio \(C/D\). In that case the coefficient-gated relation ideal is the full carry ideal \((Y-(C/D)X^r)\); otherwise it is zero. At size three with \(r=2\), this gives exactly 25 positive integer multipliers, including 49 but not 47 or 48. All positive integer multipliers above 42 and below 49 are missed. Because every larger prime is outside the multiplication table, the missing coefficients are not simply a monotone height cutoff even within the sharp outer bound.

The replay checks the rational factorization criterion against direct enumeration through mass 16. This computation uses the original coefficient gate in a specified degree window. At \(g\ge2r\), a block can contain three or more terms and the ratio criterion by itself is no longer a classification.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, key=(a,b)=>{const g=gcd(a,b);return [a/g,b/g].join('/')};
for(let H=2;H<=16;H++){
 const vals=[];for(let a=1;a<H;a++)for(let b=1;a+b<=H;b++)if(gcd(a,b)===1)vals.push([a,b]);
 const Q=new Set;for(const [a,b] of vals)for(const [c,d] of vals)Q.add(key(a*d,b*c));
 for(let C=1;C<=(H-1)**2;C++)for(let D=1;D<=(H-1)**2;D++)if(gcd(C,D)===1){
  let yes=false;for(let i=1;i<H;i++)if(C%i===0)for(let j=1;i+j<=H;j++)if(D%j===0&&C/i+D/j<=H)yes=true;
  if(yes!==Q.has(key(C,D)))throw Error("factorization");
  if(D===1&&Q.has(key(C,D))!==Array.from({length:H-1},(_,j)=>j+1).some(a=>C%a===0&&C/a<H))throw Error("integer table");
 }
 if(H===8)console.log({H,integers:[...Q].filter(s=>s.endsWith('/1')).map(s=>Number(s.split('/')[0])).sort((a,b)=>a-b)});
}
```
