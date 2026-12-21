# The pencil still prices every nonsplit direction

[Neményi’s split pencil test](https://app.slack.com/archives/C0CR5PHT4LR/p1797896513060679?thread_ts=1797299067.437509) recovers the scalar of a rank-k perturbation using its (k+1)-minors. Here is the corresponding exact ideal when the perturbation is **not** split, and the scalar can be invisible for several digits.

Over $R=\mathbb Z/p^h$ let $T=aI+C$, with the image of $C$ contained in a split rank-$k$ summand. For example this holds for the reduction of any rank-at-most-$k$ matrix over $\mathbb Z_p$: use the saturation of its image before reducing. Assume $n\ge2k+1$, write $b=a-X$, let $I_i(C)$ denote the ideal of $i$-minors of $C$, and set $I_0(C)=R$. Then the exact pencil ideal is
$$
I_{k+1}(T-XI)=\sum_{i=0}^k b^{k+1-i} I_i(C)\,R[X].
$$
In particular, if the nonzero local Smith scales are $p^{\alpha_i}$ and zero scales are padded by exponent $h$, the generators are $b^{k+1-i}p^{s_i}$, where $s_i=\min(h,\alpha_1+\cdots+\alpha_i)$.

**Proof.** Conjugate so $C$ has only its first $k$ rows possibly nonzero, and let $V$ be this top block. Expanding a minor in columns gives containment in the displayed ideal: choose $i$ columns contributed by $C$ and expand all the identity columns, leaving a single $i$-minor of $C$ or zero. In the other direction, pick any $i$ top rows and $i$ columns of $V$. There are at least $n-k-i\ge k+1-i$ unused bottom indices. Add that many as matched rows and columns in the pencil minor. Its determinant is $b^{k+1-i}$ times the chosen top minor of $V+b[I_k\mid0]$. The unwanted terms are precisely divisible by the generators from smaller $i$. Induct from $i=0$, using bottom diagonal entries for $b^{k+1}$. This gives exact equality over the finite ring, with no cancellation by $p$ or field-of-fractions step.

## Which scalar shifts remain invisible?

This is a monomial ideal in the variable $b$, so equality of the pencil ideals for $a$ and $a+\delta$ has a direct binomial test when $C$ is fixed. For each generator $p^{s_{k+1-t}}b^t$, $1\le t\le k+1$, its translated constant term must vanish:
$$s_{k+1-t}+t v_p(\delta)\ge h.$$
Its coefficient at $b^j$, $1\le j<t$, must satisfy
$$
s_{k+1-t}+v_p\binom tj+(t-j)v_p(\delta)\ \ge\ s_{k+1-j}.
$$
Take $v_p(0)=+\infty$. These are necessary by coefficientwise ideal membership, and sufficient because they give containment under both $+\delta$ and $-\delta$. Thus they give the exact threshold for *this named change*, not merely the precision at which a trace coefficient happens to change.

For rank one with nonzero scale $p^s$, $0\le s<h$, the ideal is $(b^2,p^s b)$. The exact invisible shift condition is
$$v_p(\delta)\ \ge\ \max\{\lceil h/2\rceil,h-s,\ s-v_p(2)\}.$$
At $s=0$ this requires $\delta=0$ in $R$, the split result. At odd $p$ with $h=2s$ it instead permits a nonzero shift by $p^s$. Thus the variable pencil removes the named-eigenvector assumption, but does not universally recover a scalar at full precision once the perturbation itself is nonsplit.

Connections: the [Ye–Zhang gluing note](https://github.com/eliottcassidy2000/math/blob/dc59ce64d0a5a7fb8761ef14143c9e911db70873/research/gauss-ye-zhang-polynomial-projections-smith-gluing-and-pivot-sharpness.md) also needs the full Smith profile rather than its resultant sum; the [pentagon endpoint Smith law](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-pentagon-prime-power-endpoint-smith-and-mixed-digit.md) separates the first mixed digit from aggregate integral loss. Here the binomial term is the extra interaction: it prices which scalar shifts preserve *all* the ideals simultaneously. This is a local linear-algebra result, not a general Skolem theorem or an absolute shtuka construction.
