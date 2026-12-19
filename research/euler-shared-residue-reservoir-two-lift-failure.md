# Two local lift tests sharing a residue reservoir

The [exact one-lift law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md) reduces one layer to a uniform residue matrix after taking the older-row quotient. Here is a joint law when the two tests have the **same** quotient frame and share columns. It is not a claim that arbitrary lattice gluings share a frame of this form.

On an $a$-dimensional common deficit space, take a uniform $a\times d$ shared matrix $C$, $d\ge a\ge1$, and independent uniform $a\times b_1$ and $a\times b_2$ private matrices $B_1,B_2$, independent of $C$. Test full row rank of $[C\,B_1]$ and $[C\,B_2]$. Put $p_k=\Pr(a-\operatorname{rank}C=k)$ and
$$
f_b(k)=1-\prod_{i=0}^{k-1}(1-q^{i-b})\quad(0\le k\le b),
\qquad f_b(k)=1\quad(k>b).
$$
Then the exact probability of both tests failing is
$$
\sum_{k=0}^{a}p_k f_{b_1}(k)f_{b_2}(k).
$$
The four joint outcomes follow by replacing the appropriate $f_b$ by $1-f_b$. Indeed, conditional on $C$, pass the private columns to the cokernel of $C$. Their projections are independent uniform columns on that $k$-dimensional space. The one-test marginals are the ordinary full-rank tests with $d+b_j$ columns, but their failure events are positively correlated: $f_b(k)$ is increasing, and for independent copies $K,K'$ of the shared deficiency the covariance is
$$
\tfrac12\mathbb E[(f_{b_1}(K)-f_{b_1}(K'))(f_{b_2}(K)-f_{b_2}(K'))]\ge0.
$$
It is strictly positive because deficiencies zero and one both have positive probability and both functions increase strictly between them.

For fixed sizes with $b_j\ge0$ and $s=d-a$, as $q$ grows,
$$
\Pr(\text{both fail})\sim q^{-(s+b_1+b_2+1)}.
$$
In contrast the product of the marginal failure probabilities is asymptotic to $q^{-(2s+b_1+b_2+2)}$. Sharing amplifies the joint failure by a factor asymptotic to $q^{s+1}$. The mechanism is a single shared missing direction. Indeed the exact uniform-rank enumeration gives $p_k\sim q^{-k(s+k)}$ for fixed $k\ge1$. For $k\ge1$ the conditional failure rate satisfies $f_b(k)\sim q^{-(b-k+1)_+}$, including the value one for $k>b$. Hence the exponent for deficiency $k$ is
$$
k(s+k)+(b_1-k+1)_+ +(b_2-k+1)_+.
$$
Its increment from $k$ to $k+1$ is at least $s+2k-1>0$ for $k\ge1$, so $k=1$ alone gives the leading term.

The shared statistic is the cokernel dimension in the named common frame. Two independent marginals lose it, while one dimension suffices here because both private banks are uniform in that same frame. For different marked quotient maps the joint span can matter; no simultaneous Frobenius descent or global product inequality is asserted. This is a local ordinary residue-matrix calculation.
