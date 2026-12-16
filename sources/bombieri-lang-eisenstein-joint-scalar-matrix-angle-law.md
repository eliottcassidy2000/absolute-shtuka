# Comparing scalar and projective heights at the same Eisenstein angle

The [marked rational two-shell minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4aa9e28428345b0f33bf736247b19905d629fe25/sources/bombieri-lang-eisenstein-marked-rational-height-exact-two-shells.md) and the [projective four-basis envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1940310d3ae3e2792f7e00749d53ed1d78c821/sources/three-point-eisenstein-projective-four-basis-angle-dictionary.md) use conjugate ideals with the same norm. This makes their two height tests comparable at the **same depths**, not merely comparable in distribution. Write $H_s$ for the scalar rational minimum, $H_m$ for the projective matrix minimum. Then
$$
1\le H_m/H_s\le4,
$$
with sharp constants on either prime rail. The scalar norm-three shortcut occurs precisely in the interior of the final projective linear chamber, not throughout the norm-three basis chamber.

## Change of angle and exact ratio

Let $\Delta=(2-\omega)^n(20+3\omega)^m$, $N=7^n349^m$. The scalar ideal generator is exactly $\overline{\Delta}$, since $\bar\omega=-1-\omega$. Rotate $\Delta$ by a unit to $A+D\omega$, $0\le t=D/A\le1$. The conjugate is $(A-D)-D\omega$. For $t\le1/2$ it already lies in the scalar sector $[-\pi/6,\pi/6]$; for $t\ge1/2$, multiply by $1+\omega$ to get $A+(A-D)\omega$, in that sector. Substitution into the two-shell formulas gives
$$
\frac{H_s}{A}=
\begin{cases}
\max(t,1-2t),&0\le t\le 1/2,\\
t,&1/2\le t\le3/4,\\
\max(2t-1,3-3t),&3/4\le t\le1.
\end{cases}
$$
The strict shortcut is exactly $3/4<t<1$. The projective basis switches to its norm-three second multiplier already at $t=2/3$. Its final **linear** piece is $H_m=D$ for $3/4\le t\le1$, so on the shortcut sector the ratio is $t/\max(2t-1,3-3t)$. Here it is at most $4/3$, attained at $t=4/5$.

On $0\le t\le1/2$ the ratio is $(1+t)/\max(t,1-2t)$, increasing to 4 at $t=1/3$ and then decreasing to 3. On $1/2\le t\le3/4$, the denominator is $t$ and the seven-piece numerator divided by $t$ is monotone or constant per linear piece. Its breakpoint values at $1/2,6/11,5/9,5/8,2/3,3/4$ are respectively $3,13/6,11/5,7/5,3/2,1$. Together these prove the bounds. Unit-sector endpoints are identified, and the formulas agree there.

## Joint and conditional frequencies

Let $\phi(t)=\arctan(\sqrt3\,t/(2-t))$. By the [angular frequency law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d027fcd137bc2f1e6a64dcc43cb3dfb8d9a62b4/sources/bombieri-lang-eisenstein-marked-height-angle-frequency.md), $\phi$ is asymptotically uniform on $[0,\pi/3]$ along either prime rail and rectangular depth windows with a growing side. In particular $H_m\ge3H_s$ exactly at $t\in[2/7,1/2]$, so its limiting probability is
$$
\frac3\pi\bigl(\pi/6-\arctan(\sqrt3/6)\bigr).
$$
Conditional on the scalar shortcut, for $1\le q\le4/3$ the probability of $H_m/H_s\ge q$ is
$$
\frac{\phi(q/(2q-1))-\phi(3q/(1+3q))}{\pi/3-\phi(3/4)}.
$$
Indeed the two terms in the scalar maximum require $3q/(1+3q)\le t\le q/(2q-1)$. Thus the low scalar height and high matrix/scalar ratio need not coincide: on the entire scalar shortcut the ratio stays below $4/3$ apart from its single maximizing angle. None of these height comparisons recovers the pinned affine coefficient or establishes cross-prime descent outside the given chart.
