# Finite common-norm identification: the sharp cubic scale

This complements the [shared quadratic certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1797293776031509) and the [opposite mixed-prime tail constructions](one-quadratic-norm-for-joint-prime-jets.md). Unrestricted finite jets do not determine a continuation. Within a bounded class of certificate polynomials, however, one can give an exact separation scale.

Let \(D=\prod p^{t_p}\) and retain a common marked root \(r_p\bmod p^{t_p}\) at each specified prime. By CRT this is one marked \(r\bmod D\). Suppose two monic quadratics
\[
 F=X^2+aX+b,\qquad G=X^2+cX+d,\qquad
 \max(|a|,|b|,|c|,|d|)\le H
\]
both vanish on the jet. Set \(\ell=c-a,\ m=d-b\). At the marked jet
\(\ell r=-m\); multiplying out \(\ell^2F(r)\) proves
\[
 D\mid m^2-a\ell m+b\ell^2=\operatorname{Res}(F,G).
\]
This implication does not require \(\ell\) to be a unit at any place. The right side has size at most \(8H^3+4H^2\). Thus if \(D\) exceeds this bound, two irreducible monic quadratic candidates must be the same: their resultant vanishes and they are irreducible. This is a uniqueness result conditioned on a degree and coefficient bound, not existence or a new height bound for the actual logarithm ratios. For general degrees the corresponding statement follows from the Sylvester identity \(UF+VG=\operatorname{Res}(F,G)\); the monic quadratic calculation saves one degree from the naive fourth-power scale.

## Cubic-sized ambiguity, with distinct irreducible polynomials

For \(H=2^k\), \(k\ge3\), use
\[
 F=X^2+HX+H,\qquad G=X^2+X-H .
\]
Then \(\ell=1-H,\ m=-2H\), and \(R=\operatorname{Res}(F,G)=-H^3+4H^2+H\).
We have \(\gcd(\ell,R)=1\): reducing \(R\) mod \(\ell\) yields \(m^2\),
and \(\gcd(H-1,2H)=1\). Therefore \(r=-m/\ell\bmod |R|\)
is a root of both quadratics, since the converse substitution is legal
when \(\ell\) is invertible. This gives shared marked jets at precision product
\[
 D=H^3-4H^2-H\asymp H^3.
\]
Both quadratics are irreducible. The discriminant \(H^2-4H\) lies strictly
between \((H-3)^2\) and \((H-2)^2\). If \(1+4H=s^2\), then
\((s-1)(s+1)=4H\) is a power of two, so the two even factors differing
by two must be 2 and 4, impossible for \(k\ge3\).
At every odd prime divisor of \(R\) both roots are simple: the
discriminants have no odd prime in common with \(R\), since
\(R/H=-H^2+4H+1\) equals \(1\) modulo \(H-4\), and on \(4H=-1\)
it equals \(-1/16\). The factor \(2^k\) in \(R\) needs separate care
if actual 2-adic prolongations are required; dropping it would lose the
cubic scale. For \(k\ge5\), the discriminant \(2^{k+2}(2^{k-2}-1)\)
of \(F\) is not a square in \(\mathbb Q_2\): its valuation is odd
when \(k\) is odd, and otherwise its odd unit is \(7\bmod8\).
This family proves sharpness for finite jets, not for jointly prolongable
jets at a fixed prime set.

**Interpretation.** A bounded polynomial certificate is extra structural
data and changes what exact finite overlap tests can identify. If it can
be supplied in a future absolute-shtuka construction, the marked
tournament/CRT comparison can certify uniqueness above a finite
threshold. The cap on certificate complexity, or a proof of existence
for the fixed arithmetic carrier, does not come from the tournament.


## Sharpness even when both candidates prolong at all observed primes

Take \(H=2^k\) with \(k\ge3\) odd, and use instead
\[
 F=X^2+(H+1)X+(H+2),\qquad G=X^2+X-H-1 .
\]
Here \(\ell=-H,\ m=-2H-3\) and \(R=-H^3+H^2+9H+9\). For this sequence
\(R\) is odd and coprime to \(3\) (since \(H=2\bmod3\)); consequently it is
coprime to \(\ell\) and the marked root \(r=-m/\ell\bmod |R|\) exists.
Its jet product is again asymptotic to the cube of the coefficient bound.

Both polynomials are irreducible: the discriminant \(H^2-2H-7\) of \(F\)
lies strictly between \((H-2)^2\) and \((H-1)^2\), while the discriminant
\(4H+5\) of \(G\) is \(5\bmod8\). Both are coprime to \(R\). For \(F\),
reduce the polynomial expression for \(R\) modulo \(H^2-2H-7\), obtaining
2. For \(G\), the congruence \(4H=-5\) yields \(64R=81\).
Thus the common root is simple for both at every prime dividing \(R\).
Hensel extends it, separately for the two polynomials, at every one of
those primes. The cubic-scale ambiguity therefore persists even for jets
with two actual algebraic continuations at all stipulated primes, as long
as the prime set is allowed to vary with \(H\). Fixed-prime sharpness is
not implied.
