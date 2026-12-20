# Optimal allocations for two marked Witt jets

[Fermat's inverse-column formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a413b7e261efaa84d3253cfffed17c8122ba3363/research/fermat-project11-two-witt-jets-pascal-carry-precision.md) gives the maximal Smith loss E for jets of sizes k and l at separation J. Write N=k+l−2, a=k−1, b=l−1. Its two maxima are over the numbers

    (m+1)J − v_p binom(m,a), a ≤ m ≤ N,
    (m+1)J − v_p binom(m,b), b ≤ m ≤ N.

With output precision p^(h+E), one recovers coefficients mod p^h. These are supplied derivatives, not inferred point values.

## Close separation: exact optimization when N=p^L

If a,b>0, the m=N−1 binomials are units (all digits of N−1 are p−1). This term gives NJ and dominates every earlier term. At m=N both valuations equal L−v_p(a), by the carry rule. Hence, for **all** J≥1,

    E(a) = (N+1)J − min(J, L−v_p(a))  (0<a<N).
    E_min = (N+1)J − min(J,L).

An endpoint split a=0 or a=N has no saving at all. Every optimal interior split satisfies v_p(a)≤L−min(J,L). With T=min(J,L), the exact number of ordered optimal splits is p^L−p^(T−1). In particular at p=2, N=8, J=1 the balanced split is optimal again; the saving cannot exceed one digit, regardless of the three possible carries in the final term. At J=2 it ceases to be optimal. At J≥3 only the four even splits are optimal, as in Fermat's separated example.

A factorial-valuation replay compared the entire inverse-column maximum with this expression for all interior allocations and J=1,…,7, p=2,3,5,7 and all p^L≤300 (7,462 cases).

## Large separation: optimal value and the complete winning-digit rule for arbitrary N

Assume N≥1 and J≥floor(log_p N); at equality a nonfinal term can tie but cannot beat the final term. Write L=floor(log_p N), t=v_p(N+1), N_i for the base-p digits. The maximum carry count is max(0,L−t). If t≥L all splits tie. Otherwise the first borrow must start at digit t and run uninterrupted through L−1, because digits below t are p−1 and thus cannot initiate borrowing. The leading digit must terminate it. Conversely all such choices are valid subtractions N−a and realize the upper bound. The complete winning set is:

    i<t:    any a_i;
    i=t:    N_t < a_t ≤ p−1;
    t<i<L:  N_i ≤ a_i ≤ p−1;
    i=L:    0 ≤ a_L < N_L.

In total there are p^t (p−1−N_t) N_L ∏_(t<i<L)(p−N_i) ordered optimal splits if t<L. Thus the minimal loss in this regime is (N+1)J−max(0,L−t); no search over splits is necessary.
