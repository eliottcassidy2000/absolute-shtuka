# Sharp height of a common integral frame for optimal Witt directions

This answers the height issue left by the [optimal two-direction theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f69715b09c07079f8025c6adf6efe3e013a02d9b/sources/project11-fixed-product-optimal-common-witt-directions.md), in the fixed-product sector only. Matrix height below means the maximum absolute entry.

## Do not lift a full local basis

For each prime, write \(a\le b\) for derivative Smith valuations, \(e\le f\) for shift depths, and \(k\) for the target precision. Set \(\delta=\min(k,e+b,f+a)\). To attain the optimal scalar toll it suffices, and is necessary, to make the first (shallower) column lie on the more divisible Smith line modulo \(p^h\), where \(h=\max(0,\delta-e-a)\). Indeed after Smith reduction its first coordinate must be divisible by \(p^h\); the other coordinate causes no constraint because \(\delta\le e+b\). The second column is unconstrained apart from the determinant, because \(\delta\le f+a\). Rank-one data use \(b=\infty\); zero derivative matrix gives no line condition. This discounts all inactive digits before taking CRT.

Let \(N=\prod p^h\), omitting \(h=0\). The first-column requirement is an arbitrary projective line modulo \(N\), i.e. one primitive rank-one direct summand at each prime power. The sharp **worst-case** minimal height of a determinant-one integral basis lifting such a line is
\[
 H(1)=1,\qquad H(N)=
 \begin{cases}
 \lfloor\sqrt N\rfloor,& N\text{ prime},\\
 N/\operatorname{spf}(N),& N\text{ composite},
 \end{cases}
\]
where \(\operatorname{spf}\) is the smallest prime factor. This is a height for an optimal frame, not for completing a wholly prescribed matrix mod \(N\).

## Proof of the projective lift bound

A primitive integer first column of height \(H\) can always be completed with no height increase: if its first entry \(x>1\), choose the upper entry \(u\) of the other column centered modulo \(x\) so that \(yu\equiv-1\bmod x\), then \(v=(1+yu)/x\) has absolute value at most \(1/x+|y|/2\le H\). The cases \(x=0,1\) are immediate, after changing a sign when needed.

For prime \(N=p\), use two points in the same class modulo the given line in the integer square \([0,\lfloor\sqrt p\rfloor]^2\). Their nonzero difference has height at most \(\lfloor\sqrt p\rfloor\), and removing its gcd is invertible mod \(p\). The line \(y=\lfloor\sqrt p\rfloor x\) forces that bound: for \(0<|x|<\lfloor\sqrt p\rfloor\), its least possible \(|y|\) is at least \(\lfloor\sqrt p\rfloor\).

Let \(N\) be composite and \(q=\operatorname{spf}(N)\). If every local line is in the chart with \(x\) a unit, combine to \(y\equiv c x\bmod N\). Among \(0,c,\ldots,(q-1)c\) on the circle of length \(N\) there is a pair at distance at most \(N/q\); if two coincide use that pair directly. Index difference supplies \(0<|x|<q\) and hence a unit \(x\) modulo \(N\). Remove the gcd, which is invertible mod \(N\).

Otherwise at each remaining prime the line has equation \(x=c_p y\) with \(y\) a unit and \(p\mid c_p\). For this local valuation \(h\), put \(t_p=\min(h,v_p(c_p))\); choose \(x=\prod p^{t_p}\) over these vertical primes. If \(x=N\), use \((0,1)\) instead; else \(x\) is a proper divisor and \(|x|\le N/q\). In the horizontal charts, solve for \(y\bmod p^h\); in a vertical chart with \(t_p<h\), solve \(y\equiv (x/p^{t_p})(c_p/p^{t_p})^{-1}\bmod p^{h-t_p}\). In the remaining vertical charts \(t_p=h\), it suffices to require that \(y\) be a unit, e.g. \(y\equiv1\bmod p\). Thus \(y\) is automatically coprime to \(x\), whose support is exactly the vertical primes. If any vertical chart has \(t_p<h\) or \(t_p=h\ge2\), the resulting CRT modulus is at most \(N/q\), so its centered representative works. If all vertical charts have \(t_p=h=1\), leave out the unit test at one vertical prime \(p_*\) temporarily. The allowed progression has step \(N/p_*\); its two neighboring points about zero have absolute values at most \(N/p_*\), and at most one is nonunit at \(p_*\). Take the other. This proves the upper bound in all mixed charts.

For sharpness at composite \(N\), choose the single congruence \(y\equiv(N/q)x\bmod N\) with a locally unit \(x\). Then \(y\) cannot vanish and must be an integer multiple of \(N/q\). The vector \((1,N/q)\) attains that height.

## The obstruction is already an honest quadratic product

For a single prime power \(p^h\) with \(h\ge2\), take \(c=p^{h-1}\) and
\[
G=(U-cV)^2-p^{2h}V^2=(U-(c+p^h)V)(U-(c-p^h)V).
\]
It is a split monic integral product. Its derivative contents in the \((U-cV,V)\) frame have Smith valuations \(a=v_p(2)\), \(b=a+2h\). With shift depths \(e=1,f=h+1\) and target \(k=a+h+1\), the optimal first column must satisfy \(x-cy\equiv0\bmod p^h\) and \(y\) is a unit. Its height is at least \(p^{h-1}\), achieved by first column \((c,1)\) and second \((-1,0)\). Thus the fixed-product Witt optimum can cost linearly in the active modulus, not square-root height, even for two distinct roots. This leaves the terminal auxiliary-witness estimate open.

Archive draws: [Gaussian Fermat lattice split](https://github.com/eliottcassidy2000/math/commit/3a1d5210b6546dcf129b1b4cc5f58a0cf8ad176f), [continued-fraction/Lonely Runner height isolation](https://github.com/eliottcassidy2000/math/commit/85b9ff772a7e492b496800eb8600a9b821014b5f), and [Witt-inspired paired-port arithmetic](https://github.com/eliottcassidy2000/math/commit/e08896a818128c3948000f01bb59019c496903f4). The common distinction is between a light projective read and an integral primitive representative.
