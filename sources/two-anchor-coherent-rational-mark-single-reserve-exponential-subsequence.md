# One fixed rational mark forces large costs infinitely often in a fixed reserve

Fix the same anchors \(0,5\) and the same rational multiplier \(6\) at every level \(5^m\), \(m\ge2\), in the [fixed two-anchor comparison model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md). [Riemann's coherent-principal example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b573e162cab8c800f79e8533d8e2fea55259794a/sources/two-anchor-genuine-principal-precision-single-jump.md) shows reserve \(\{2\}\) always works, with its least determinant tending to infinity. Write \(J_m\) for that determinant. In fact, with no prime-distribution conjecture,
\[
\limsup_{m\to\infty}\frac{\log_2 J_m}{5^{m-1}}\ \ge\ \frac{121}{313}.
\]
This is a limsup bound rather than regularity, normality, or an all-rung estimate. In contrast, allowing all bad primes away from 5 gives **exact optimum 6 in both height and determinant** for every \(m\ge3\), attained by the same rational frame.

## The centered digit clock

An allowed multiplier is \(\pm 2^e\). Congruence to 6 modulo 5 forces \(e=2k\) and its sign to be \((-1)^k\). Thus the multiplier is \((-4)^k\). As \(-4=1-5\) has order \(5^{m-1}\) modulo \(5^m\), there is a single residue class \(k\bmod L_m\), \(L_m=5^{m-1}\). Taking the centered representative \(k_m\) gives the exact cost
\[
J_m=4^{|k_m|}.
\]
The compatible \(k_m\) define \(\alpha\in\mathbb Z_5\). If \(\alpha=A/B\in\mathbb Q\) for integers \(A,B\) with \(B>0\), the defining equality would give \((-4)^A=6^B\) in \(\mathbb Q_5\) and hence in \(\mathbb Q\). To see this without logarithms, reduce \(Bk_m=A\bmod L_m\) separately at each depth. The two rational sides have unequal 3-adic valuations. Thus the centered displacement digits are not eventually periodic: if they were, their power series in 5 would have rational sum.

More generally put \(x_m=k_m/L_m\) and \(d_m=(k_{m+1}-k_m)/L_m\in\mathbb Z\) for a centered tower with \(L_{m+1}=pL_m\). Then \(x_{m+1}=(x_m+d_m)/p\). For an irrational coherent digit string the following purely symbolic lemma holds for every odd base \(p\):
\[
\limsup |x_m|\ \ge\ T_p=\frac{p^3-p+1}{p^4+1}.
\]
Suppose instead that \(|x_m|\le c<T_p\) eventually. Since \(c<1/p\), the only permitted \(d_m\) are \(-1,0,1\). Nonzero digits must alternate in sign: equal signs in the next two nonzero positions, even with zeros between them, would produce \(|x|>1/p\). There cannot be two or more zeros between consecutive nonzero digits, since the ensuing magnitude is at least \((1-c/p^2)/p>c\); here \(T_p<p^2/(p^3+1)\). Nor can zero become permanent, since that gives a rational tower.

Record the magnitude \(z\) immediately after each nonzero digit. It is at least \((1-c)/p\). The two transitions, according as the gap has zero or one zero-displacement digit, are \(f_0(z)=(1-z)/p\) and \(f_1(z)=(1-z/p)/p\). If either transition is used only finitely often, the original signed digits are eventually periodic and the tower rational. Thus there are arbitrarily late consecutive transitions \(f_0,f_1\). At the end of each such pair the magnitude is at least
\[
1/p-1/p^3+(1-c)/p^4>c,
\]
by the definition of \(T_p\). This contradiction proves the lemma. For \(p=5\), \(T_5=121/626\); the factor two in \(\log_2 J_m=2|k_m|\) gives the result.

## The unrestricted comparison

The frame \((a,c,d)=(6,1,1)\) has good reduction at every prime other than 2 and 3 and realizes the target exactly. If determinant were less than 6, then \(|a|,d\le5\). If height were less than 6, the same bounds hold. In either case \(|a-6d|\le35<5^m\) for \(m\ge3\), so the congruence requires equality \(a=6d\), impossible under those bounds. This is a rational mark with one common rational frame, unlike the [fixed algebraic mark with Gaussian repairs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md). It is also not the [worst-mark census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1734fe179709d04ee32d148f703d58e2a60fa99c/sources/two-anchor-reserve-selection-set-cover-and-single-prime-cost.md): the mark 6 never changes.

The symbolic argument shares the [congruence-supported separation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/congruence-supported-product-gap-checkpoints.md) idea of pricing distinct congruent lifts, and the [signed smooth-table principle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aeb2ce44408e8f27d551535ed820928a3624cebc/sources/two-anchor-fixed-reserve-smooth-shortest-table.md) retains the common sign before optimization. The causal chain is finite unit clock \(\to\) centered integer representatives \(\to\) absolute exponent cost. Nothing here identifies this sector with unrestricted shtuka gluing.

### Exact finite clock replay


```js
function pm(a,e,m){a=(a%m+m)%m;let r=1n;while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n;}return r;}
function ladder(n){let q=1n,k=0n,A=[];for(let m=2;m<=n;m++){
 const L=q*5n,M=L*5n;
 const hits=[0n,1n,2n,3n,4n].map(j=>k+j*q).filter(j=>pm(-4n,j,M)===6n%M);
 if(hits.length!==1)throw Error("lift"); k=hits[0];q=L;
 const s=2n*k<=q?k:k-q;A.push([m,String(q),String(s),Number(s<0n?-s:s)/Number(q)]);
}return A}
const a=ladder(22);if (String(a.slice(0,4).map(r=>r[2]))!=="-1,4,54,304"||a.at(-1)[2]!=="-195194680680321")throw Error("clock");console.log(a);
```
