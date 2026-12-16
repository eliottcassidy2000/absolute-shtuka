# A rational Wieferich gate at wild octavic poles

This extends [the tame local power-symbol test](heraclitus-octavic-tame-pole-symbols-halving-sign-20261216.md) along the original [P.M06116:13–23 power-coordinate step](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M06116.lean#L13-L23). The source reads valuations outside coefficient support. At an odd unramified pole, taking a power divisible by the residue characteristic additionally reads a rational principal-unit depth, even when all required valuation multiples hold.

Use the same marked normalization. Work in a finite **unramified** \(F/\mathbf Q_p\), \(p\ne2,7\), with residue degree \(f\), \(q=p^f\), unit coefficients \(c=(1,1,-7,-7)\), and additive valuation \(v(p)=1\). Let \(v(W)=a>0\); write \(u=W/p^a\) and choose \(v(X)=-a\). Assume the marked tuple variables are in \(F\). Put \(N=p^r n\), \(r\ge1\), \(p\nmid n\). The exact simultaneous test in this field is:

1. \(N\mid4a\).
2. In \(\mathbf F_q^\times\), both \(14\) and \((2/\bar u)^4\) are \(n\)-th powers.
3. \(a/2\ge r+1\), \(14^{p-1}\equiv1\bmod p^{r+1}\), and \((2/u)^{4(q-1)}\equiv1\bmod p^{r+1}\) in \(\mathcal O_F\).

As in the tame test, the independent adjusted ratios are \(X^4\), \((K/X^4)/(-7)\), and \(Y^4\). For a unit \(z\), the unramified decomposition into Teichmüller and principal units gives the exact criterion: \(\bar z\) is an \(n\)-th power and \(z^{q-1}\equiv1\bmod p^{r+1}\). Indeed the logarithm identifies the principal units with \(p\mathcal O_F\), and \(n\) and \(q-1\) are units there. The root exists in the named completion; no residue or ramified extension is implicit.

The equality \((Y+1)^2=WY\) gives \(v(Y+1)=a/2\). Since \(Y\equiv-1\) and \(p\) is odd, \(v(Y^4-1)=a/2\), so the first depth restriction in (3) is both necessary and sufficient for this ratio. Next \(WX=2-2W-W/X\), hence \(WX/2\equiv1\bmod p^a\). Once the within-pair depth passes, the adjusted cross ratio
\[
 \frac{K}{-7 X^4}=\frac1{14}\,\frac{Y^2}{(WX/2)^2}
\]
is \(1/14\) modulo \(p^{r+1}\). Its principal-unit test is the rational Wieferich condition shown in (3), because \((q-1)/(p-1)\equiv1\bmod p\). Finally, \(p^aX=(2/u)(WX/2)\), so the principal-unit residue of \(p^{4a}X^4\) is exactly that of \((2/u)^4\) at the required precision. These deductions prove sufficiency as well as necessity.

## Consequence for the fixed-field fourth-lift family

For the [fixed-coefficient rational progression](https://github.com/eliottcassidy2000/math/commit/ff43e5b6), every odd denominator prime other than 7 splits in \(\mathbf Q(\sqrt{14})\), by the [first marked Frobenius gate](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4951e97a). The marked field is unramified away from 2 and 7, by its [fixed discriminant](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0df80144). Thus at any such pole below **20,000**, the same fixed coefficient ratios cannot support an exponent divisible by \(p\), regardless of pole order. The only odd primes below 20,000 other than 7 passing \(14^{p-1}=1\bmod p^2\) are 29 and 353; both have 14 nonsquare modulo \(p\), so neither is a denominator prime. The following exhaustive small check uses only trial division and modular exponentiation.

```js
function pow(a,n,m){let r=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)r=r*a%m;return r;}
const found=[];
for(let p=3;p<20000;p+=2){
 if(p===7)continue;
 let prime=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){prime=false;break;}
 if(!prime)continue;
 const P=BigInt(p);
 if(pow(14n,P-1n,P*P)===1n)found.push([p,Number(pow(14n,(P-1n)/2n,P))]);
}
if(JSON.stringify(found)!=="[[29,28],[353,352]]")throw Error("finite Wieferich cutoff");
```

This cutoff is finite and for these named coefficients. It does not rule out such primes in general, changes of coefficients, or repairs over ramified fields. Nor does it establish the omitted absolute-shtuka definition.