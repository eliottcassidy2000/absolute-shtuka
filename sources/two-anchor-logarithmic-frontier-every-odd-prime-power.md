# Logarithmically long two-anchor frontiers at every fixed odd prime

The [even-anchor periodic construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4e90cd7627305819cb2da02114814ca833630f4d/sources/two-anchor-logarithmic-frontier-period-four-even-anchors.md) can be transferred to **every fixed odd prime-power ladder**. For each odd prime p and all sufficiently large k there is a unit mark at D=N=p^k with an unrestricted-reserve Pareto frontier of size \(\Theta_p(\log D)\). The modulus need not be a special convergent denominator.

Use
\[
X=[0;p,3p,3p,\ldots]=\frac1{p+t},\qquad
t=\frac{\sqrt{9p^2+4}-3p}{2},\qquad \lambda=1/t.
\]
Choose \(r=\lfloor DX\rfloor\) unless that integer is divisible by p, in which case increase it by 1. Thus \(|r/D-X|\le1/D\) and \(r\) is a unit. The multiplier is \(1+D\kappa\bmod D^2\), with \(\kappa=-r^{-1}\bmod D\). In the [unrestricted frontier filter](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6807baa2c2de7983dca4ec2b1ab0569d63fabf78/sources/two-anchor-arbitrary-mark-partial-precision-pareto.md), every shell taller than the short frame that beats its determinant must come from a continued-fraction convergent of \(r/D\). Its displacement \(c\) must be prime to p, and the costs at the least residue \(s=\lVert cr\rVert_D\) are \(H=cD-s\) and \(\Delta=s(cD-s)\). For these candidates height increases strictly with \(c\). The same criterion gives the logarithmic upper bound.

Let \(a_i/q_i\) be the convergents of \(X\), including \(a_0/q_0=0/1\). The denominator recurrence starts with \(q_0=1,q_1=p\), and \(q_i=3p q_{i-1}+q_{i-2}\). Therefore \(q_{2j}\equiv1\pmod p\), whereas \(q_{2j+1}\equiv0\pmod p\). The odd-index convergents are precisely the interfering early candidates removed by the good-reduction condition. Any even-index candidate retained at \(r/D\) has \(s=|q_i r-a_iD|\) and \(\gcd(q_i,s)=1\) since \(\gcd(q_i,a_iD)=1\); also s is prime to p. These are primitive valid frames.

The recurrence gives
\[
q_i=A\lambda^i+B(-t)^i,\quad
A=\frac{p+t}{\lambda+t},\quad B=\frac{\lambda-p}{\lambda+t},\qquad
q_iX-a_i=X(-t)^i.
\]
For even i the normalized determinant at the ideal irrational input is
\[
|q_iX-a_i|(q_i-|q_iX-a_i|)=XA+C t^{2i},\qquad C=X(B-X)>0.
\]
For example \(B>2p/(3p+2)>1/p>X\) for p≥3. Thus the drop between successive even indices is \(C(1-t^4)t^{2i}\).

**Finite denominator control.** Set \(L=3p+1\), so \(q_n\le L^n\), \(1/L<t<1\). The cylinder of the first n coefficients has endpoints obtained by replacing the complete quotient \(\lambda\) in
\[
X=\frac{a_n\lambda+a_{n-1}}{q_n\lambda+q_{n-1}}
\]
by 1 and infinity. The determinant-one identity for consecutive convergents gives distance at least \(1/((L+1)q_n^2)\) from either endpoint (for the endpoint 1 use \((\lambda-1)/(q_n+q_{n-1})\ge1/q_n\)). Therefore \(r/D\) has all these initial convergents if \(D>(L+1)L^{2n}\). At every \(i\le n\), the absolute error \(|q_i z-a_i|\) is less than \(1/2\) on the segment from \(X\) to \(r/D\) once D is large enough compared with \(L^n\), since the ideal error is at most \(X<1/3\). Hence it is the nearest-integer error, and the normalized determinant changes by at most \(3q_i^2/D\) on this segment. For two successive even indices through n the total perturbation is at most \(6L^{2n}/D\), while the ideal drop is at least \(C(1-t^4)L^{-2n}\). Taking \(D>K_p L^{4n}\) with a constant \(K_p\) larger than \(L+1\) and \(6/[C(1-t^4)]\) preserves every strict drop and the cylinder. The short shell is \(i=0\). No omitted earlier shell can intervene by the filter, and the odd-index denominators are forbidden. Thus all even \(i\le n\) are Pareto records. Take \(n\) growing as a positive constant times \(\log D\).

**Replay at p=3.** The first shell sequence on sufficiently long ladders begins \(1,28,2323,192781,15998500,1327682719,\ldots\). Compute \(\lfloor DX\rfloor=(\lfloor\sqrt{85D^2}\rfloor+3D)\mathbin{\mathrm{div}}38\) by integer square root. At k=25,50,100,200, the convergent and strict-record scan gives respectively 6,9,16,28 points. The proof does not require finding primes in progressions: all primes away from p may be used, and the determinant of each produced frame has no factor p. This is fixed two-anchor gluing only and does not impose a fixed reserve across the ladder.
