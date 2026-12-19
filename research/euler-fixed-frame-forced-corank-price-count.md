# Exact leading multiplicity for forced corank profiles

The [large-residue-field corank allocation](https://github.com/eliottcassidy2000/math/blob/17a4be34ae31b8e410494757938aa9a07b6ed129/research/fixed-frame-dvr-rank-defect-large-q-allocation.md) gives a nested greedy optimizer, but the simple binomial count only applies without forced prefix quotas. All final coranks, including forced ones, have exact leading multiplicities computable with a polynomial-size recursion. The same recursion counts the profiles at the next exponent and supplies the first correction to the probability.

Let $a_t$ be the unfilled row count at layer $t$, $s_t$ its surplus, $b_t$ its new defect and $K_t$ its cumulative defect. At transition $u=K_{t-1}\to v=K_t$, require $0\le v-u\le a_t$ and $v\ge -s_t$. Its price is the integer
$$
e=(v-u)(s_t+v).
$$
Retain the two smallest **distinct** total prices at state $(t,v)$ with the number of paths at each price. Start with price zero and count one at $(0,0)$. At a new state, shift each available predecessor's two prices by its transition price, merge equal prices by adding their counts, and discard all but the two least. This is exact by induction: a third distinct price at a predecessor is behind two distinct prices from that same predecessor at each successor. The minimum and its count at the last state give the exponent and coefficient for final corank $v$. It uses $O(L A^2)$ arithmetic operations and $O(A)$ live states for $L$ layers and $A=\sum_t a_t$; counts themselves are integers and need not be small.

## First correction, with signs

For a transition let $r=a_t-(v-u)$ be the required rank and $d=a_t+s_t+u$ the actual number of available columns. Strip the leading $q^{-e}$ from the exact rank probability. Its next coefficient in powers of $q^{-1}$ is
$$
\gamma=\mathbf1_{r>0}\big(1-\mathbf1_{r=a_t}-\mathbf1_{r=d}\big).
$$
Indeed factor a rank-$r$ matrix through its image; the stripped probability is
$$
\prod_{i=0}^{r-1}\frac{(1-q^{i-a_t})(1-q^{i-d})}{1-q^{i-r}}.
$$
A linear term comes only from a factor with exponent one, and the empty product has none. Along a path the next coefficient is the sum of its transition $\gamma$ values. Thus retain, with each price and its count $N$, the sum $G$ of these path corrections. A transition updates $(N,G)$ to $(N,G+\gamma N)$, and merging equal prices adds both entries. If the least price is $E$ and the next distinct price equals $E+1$, add that second price's count to the least price's $G$; otherwise add zero. The result is the exact signed coefficient of $q^{-E-1}$. The finite profile count makes the resulting error $O(q^{-E-2})$ for fixed layer data.

This separates two effects that can cancel: extra defect histories one unit above the optimum, and the finite-field correction to the histories at optimum. For instance a single uniform square block has correction $-1$ at its full rank state, whereas an interior rank in the same block has correction $+1$ before adding any other histories. No generic positivity claim for the first correction is needed. This is an ordinary fixed-frame residue rank computation, not a statement about Frobenius descent.
