# The Lean coefficient gate: prime-power rigidity and a sharp donor construction

The [two-term classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7d0afc57acbbb92bf39d37c24de99e4a6ae8c52/sources/bombieri-lang-coefficient-gate-rational-spectrum-multiplication-table.md) reads a multiplication table. Two different questions remain when larger degree permits more terms: can one carry defeat its local test by adding terms, and what changes if a *second marked coordinate* can supply a donor? The answers differ.

Let \(g\ge1\), \(a=2^g-1\). The coefficient gate is the literal [M33179:18](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33179.lean#L18), with the one-variable integer mass test identified in the linked note.

## A prime-power carry is rigid at every degree

For \(X=t,\ Y=p^k t^r\), with \(1\le r\le g\), the bounded relation register is nonzero exactly when
\[
 k\le 2\lfloor\log_p a\rfloor .
\]
The corresponding two-term relation already generates the whole target ideal. Indeed any nonzero individually admitted coefficient \(\alpha\) has \(|v_p(\alpha)|\le \lfloor\log_p a\rfloor\) in every \(p\)-adic embedding. For positive valuation, strip powers from an admitting integer polynomial. If \(v_p(\alpha)\) exceeded the valuation of the constant term, the constant would be the unique term of minimal valuation. Reverse the polynomial for negative valuation. The constant and leading coefficients of the stripped polynomial are both nonzero and at most \(a\).

Now a nonzero relation in one \(t\)-exponent block has the form \(\sum_j b_j(p^k)^j=0\). Once \(k>2\lfloor\log_p a\rfloor\), the valuation bands of these terms are strictly disjoint. There is a unique minimum valuation and no cancellation. For the converse split \(p^k=uv\) with \(u,v\le a\). The admitted coefficients \(1/u\) and \(v\) give \(Y/u-vX^r\).

For a general integer multiplier \(C\), the same argument excludes it at all degrees if some \(v_p(C)>2\lfloor\log_p a\rfloor\). In particular no prime factor \(p>a\) can enter *a standalone carry* by adding more terms.

## One donor defeats the standalone bound without enlarging size

Fix \(r\ge1\), \(2r\le g\), and independent parameters \(t_0,\dots,t_s\). Evaluate \(X_i=t_i,\ Y_i=C_i t_i^r\), where
\[
 C_0=a^2,\qquad C_i=a^2(C_{i-1}+1).
\]
One bounded relation fixes the initial pair: \(Y_0/a-aX_0^r\). Then each neighboring pair fits a three-term relation
\[
 \frac1a\,Y_i X_{i-1}^r-aY_{i-1}X_i^r-aX_i^rX_{i-1}^r=0.
\]
Every coefficient passes the actual gate because the linear witnesses for \(a\) and \(1/a\) have mass \(a+1=2^g\). Every total degree is at most \(2r\). On the torus where the \(X_i\) are nonzero, these relations generate the full target prime: divide the three-term equation by \(X_i^rX_{i-1}^r\) and eliminate the rescaled \(Y_i\) successively. Thus the bounded **localized ideal** has height \(s+1\), though every later \(C_i\) exceeds the sharp standalone outer limit \(a^2\). The common source size did not grow. This is precisely an ideal-closure effect, not an assertion that the inferred single-carry polynomial is itself bounded.

At size \(g=4\) with \(r=2\), the first donor has \(C_0=225\) and the next multiplier is \(C_1=50,850=450\cdot113\). The prime \(113>15\) proves this second carry is invisible in isolation even if more powers of its coordinates are admitted at the same coefficient cap. It becomes visible in the bounded joint register with the donor. In the displayed nearest-neighbor three-slot chart the recurrence is sharp: any \(A C_i+B C_{i-1}+D=0\) with \(A\ne0\) and individually admitted coefficients obeys \(C_i\le a^2(C_{i-1}+1)\), by the archimedean bounds \(1/a\le |A|\) and \(|B|,|D|\le a\). The construction attains equality at every slot.

This realizes the difference between testing one bounded relation and closing the bounded ideal in a restricted model of the source generic tuple step. It uses one marked chart and never changes earlier coordinates. It does not provide the arithmetic geometric existence or general size bounds needed downstream.

```js
let cases=0;
for(let g=2;g<=10;g++)for(let r=1;2*r<=g;r++){
 const a=(1n<<BigInt(g))-1n;
 if(a+1n!==(1n<<BigInt(g)))throw Error("coefficient");
 let C=a*a; if(C/a-a)throw Error("seed");
 for(let j=0;j<12;j++){
  const D=a*a*(C+1n);
  if(D/a-a*C-a!==0n||D<=a*a||2*r>g)throw Error("carry");
  C=D;cases++;
 }
}
if(50850n!==450n*113n)throw Error("prime factor");
console.log({cases});
```
