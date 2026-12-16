# Two Eisenstein height tests are antipodal and sharply shorten phase coverage

On the scalar-angle circle of length $\ell=\pi/3$ let $W$ mean that the norm-three scalar shell strictly improves rational height, and let $T$ mean $H_m>3H_s$, where $H_m$ is the optimal projective matrix height at those same marked 7/349 depths. The [common-angle comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0dbb55c4e1a064245d577a3d67416386ec38f08/sources/bombieri-lang-eisenstein-joint-scalar-matrix-angle-law.md) puts these two events on **antipodal arcs of equal length**. Reading both tests removes the all-neutral ambiguity in exactly three consecutive 7-depths, four consecutive 349-depths, or a $2\times2$ depth rectangle.

## Half-turn identity and all mixed lags

Put $h=\ell/2$, $\beta=\arctan(\sqrt3/7)$. The scalar event is $W=(0,\beta)$ in the scalar angle. In the projective angle the other event is $(\arctan(\sqrt3/6),\pi/6)$. Negate this angle to obtain the scalar coordinate. The tangent subtraction formula gives
$$
h-\arctan(\sqrt3/6)=\arctan(\sqrt3/7)=\beta.
$$
Thus $T=W+h$ in the scalar coordinate. Strict inequalities give open arcs and a literal identity, including their endpoints. In particular all pure colour-window frequencies agree, by rotation, while the two colours cannot occur at the same depth. This is a phase translation, not a shift of depth by a fixed integral vector.

For lag $(a,b)$ write $u=\arctan(\sqrt3/5)$, $w=\arctan(3\sqrt3/37)$, and $z=au-bw$. As in the [one-colour lag law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04f6662e0051d89630f0b9b7c58ab2577fb15d0c/sources/bombieri-lang-eisenstein-winning-shell-lag-correlations.md), the pure-pair frequency is $(\beta-\operatorname{dist}(z,\ell\mathbf Z))_+/\ell$. The mixed-pair frequency is exactly
$$
(\beta-\operatorname{dist}(z-h,\ell\mathbf Z))_+/\ell.
$$
For example the one-step 7 lag has **zero pure but positive mixed frequency** $(\beta+u-h)/\ell$ (about 5.01%). The one-step 349 lag has positive pure but zero mixed. The opposite lag $(1,-1)$ has about 18.33% mixed frequency and zero pure frequency. These limits are uniform over growing translated depth rectangles as in the equidistribution source.

## Three, four, or a square

Quotient by the half-turn. Either colour means membership in the single open arc $(0,\beta)$ on a circle of length $h$. At a named depth offset the arc translates rigidly. For any bank of offsets all-neutral is impossible for every phase iff the largest cyclic gap between its translated starting points is **strictly less than** $\beta$. A gap greater than $\beta$ leaves an open set of neutral phases and is witnessed along either dense rail.

- On the 7 rail two offsets have maximum gap $u$. Three consecutive offsets have gaps $2u-h,h-u,h-u$, all less than $\beta$.
- On the 349 rail the three-offset maximum gap is $h-2w>\beta$. Four consecutive offsets have gaps $w,w,w,h-3w$, all less than $\beta$.
- For offsets $(0,0),(1,0),(0,1),(1,1)$ the four ordered points are $0,u-w,u,h-w$. The largest gap is $u-w<\beta$.

These comparisons can be checked without rounding assumptions: use $1.732050807568<\sqrt3<1.732050807569$ and bound each arctangent by 20 and 21 terms of its alternating series, using $h=\arctan(1/\sqrt3)$. They give, respectively, the millionth-place enclosing intervals $(523598,523599)$, $(242563,242564)$, $(333473,333474)$, $(139524,139525)$ for $10^6(h,\beta,u,w)$. Two arbitrary offsets could not suffice either: their two projected arcs have total length $2\beta<h$. Thus the minimal rectangular shapes (inclusion order) are $3\times1$, $1\times4$, and $2\times2$.

More generally a **non-neutral** named pattern has a single interval of possible original phases, allowing endpoint conventions. Cut the circle outside any reported coloured arc and work in that arc as a line interval. Other reported colours intersect it with intervals. Each excluded colour arc has the same length $\beta$, so it cannot lie strictly inside the current interval without containing it (up to endpoint equalities); excluding it only clips an end. The antipodal partner for a positive colour read gives no new interior restriction. Once the wholly neutral pattern is eliminated, every realizable pattern therefore specifies one phase interval, not necessarily a unique phase. This is a finite readout of the angular model; it does not recover the pinned affine witness.


## Exact word counts once a rectangle covers

For $N$ distinct depth labels the four boundary points per label are all distinct. To see this, express a putative equality as a rotation by a product of powers of $3+\omega$, $17-3\omega$, $4+\omega$, and $1-\omega$, up to a unit. The first two factors give the two depth lags, the third gives the endpoint offset $\beta$, and the last gives the antipodal offset $h$ up to sign. An angle that vanishes modulo $\ell$ makes the product divided by its complex conjugate a unit. The split-prime valuations over norms 7, 349, and 13 force the three respective exponents to vanish: each listed factor lies in only one of its two conjugate primes. Only the possible half-turn remains, and it is nonzero modulo $\ell$. This proves non-aliasing, with no rounding of angles.

Each open cell between boundary points gives a constant word, with a distinct word for every cell once neutral coverage holds (because its phase interval is connected). At a boundary just one coordinate changes, and the open-arc endpoint contributes the adjacent neutral-side word, not a new word. Accordingly any covering bank of $N$ labels gives exactly $4N$ two-colour words. In particular the three minimal rectangles have respectively **12, 16, and 16** words, all realized on consecutive translated depth windows along a growing rail by density.
