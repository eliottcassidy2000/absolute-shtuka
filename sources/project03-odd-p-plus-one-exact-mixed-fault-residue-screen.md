# All odd primes at order p+1: the exact mixed-fault screen

Let p be odd and take p+1 distinct integral Q_p nodes x_i sharing a nonzero residue. As in the [initial-vanishing sampling model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md), use common precision t+D, where t≥1 is coefficient target precision and D is the first-(p+1) inverse denominator loss. Read distinct nonnegative times. Write each time modulo p² as a+p b with a,b in F_p, and call a low-digit row *split* if at least two of its high digits occur.

**Exact universal criterion.** A surviving set recovers the coefficients at the clean precision if and only if
```
# occupied low rows + # split low rows >= p+1.
```
Here “if and only if” means the guarantee over all allowed root lists. Failure is witnessed by the single arithmetic list x_i=1+p i, 0≤i≤p, even when large time lifts have been chosen arbitrarily. The theorem generalizes the [two-digit derivative argument at p=3](https://github.com/eliottcassidy2000/absolute-shtuka/blob/818b5e43d905f31337770c32469aa82e3a38480e/sources/project03-ternary-four-root-exact-arbitrary-fault-budget.md), and goes beyond a test on the [hardest single digit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6c70aaed68439a598bbd2a242ff593f993e379af/sources/project03-cluster-rectangular-lucas-arbitrary-noise-budget.md). Allowing the extra digits from the [geometric-class visibility analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/218bf83a86a25ec378eb029befb5a52ac5349bc5/sources/project03-geometric-cluster-exact-extra-digit-witness.md) is a separate question.

## The derivative certificate

Normalize the common node residue to one by a unit, and use moment coordinates w_j=sum_i a_i(x_i−1)^j for 0≤j≤p. Let Z be the map from moments to coefficients multiplied by p^D. Its column Z_j is divisible by p^(p−j), by the elementary symmetric numerator in U=X−1; Z_p has a unit entry. In the recurrence algebra the row X^n has mod-p entries binom(a,j) for j<p, and b in coordinate p. Its lower coordinates even agree with binom(n,j) mod p² for j<p: on reducing terms U^k with k≥p+1 they receive at least k−j≥2 factors of p from the shifted-root recurrence. Consequently a difference of reads in row a with b'≠b, applied to a vector with top moment divisible by p, is divisible by p and has divided reduction
```
(b'−b)(g'(a)+w_p/p),    g(A)=sum_(j<p) binom(A,j) w_j mod p.
```
The reason is ordinary polynomial first-order expansion for the lower coordinates; the top coordinate is already multiplied by p, so only its mod-p row is relevant.

Let A be the occupied rows, m=p−|A|, and S⊆A the split rows. Assume |S|≥m+1 and that a difference vector gives zero at every retained sample mod p^K, K=t+D. If its least moment valuation l<K, scale by p^(−l). At level one a split forces the top moment to vanish mod p and g vanishes on A. If l≤K−2, the divided differences give g'(a)=−β on S, where β is the divided top moment. Write H=∏_(a∈A)(X−a), Q=∏_(a∉A)(X−a), and g=HR with deg R<m (take R=0 when m=0). Since H Q=X^p−X, one has H'(a)Q(a)=−1 for a∈A. The divided equations become R(a)=βQ(a) for a∈S. A polynomial of degree at most m with at least m+1 roots is zero, and comparison of its top coefficient gives β=0 and then R=0. This contradicts minimality of l. We are left with l≥K−1 and w_p divisible by p^K. The column divisibilities of Z now force the target coefficient difference to be zero mod p^t.

## Sharpness at arbitrarily large time lifts

On the arithmetic list x_i=1+p i the Lagrange denominator valuation is p+1 at i=0,p and p otherwise. For the next-to-top column of Z the numerator is p(i−∑_(k=0)^p k). Since ∑k=p(p+1)/2 is divisible by p, Z_(p−1) is divisible by p² also in the two deepest rows. Thus **every** lower column is divisible by p², while the top retains a unit. This is the extra mark that turns second-digit rank loss into a genuine coefficient ambiguity.

If no row splits, choose moments p^(K−1)(h,1), where h is the coefficient list of a mod-p polynomial of degree <p whose value in each occupied row is −b. All readings vanish and the coefficient change is nonzero modulo p^t. Otherwise a bad set has 1≤|S|≤m. Choose β=1 and interpolate R of degree <m with R(a)=Q(a) on S. Set the lower moments to p^(K−2) times the binomial-basis coefficients of g=H R, and top moment to p^(K−1)β. The low digit vanishes on each occupied row. On split rows the second-digit slope vanishes by construction, and on unsplit rows there is only one high digit. A lower correction p^(K−1)h cancels the residual on every occupied row, by interpolation. The resulting moments give integral coefficients since every lower Z column is divisible by p², and give reduction p^(t−1)Z_p mod p^t, which is nonzero. The two-digit computation depends only on the stated time residues, so all lifts are covered.

## Exact fixed-budget evaluation for arbitrary fault counts

For e wrong values and h flagged erasures, let d=2e+h+1. A bank works exactly when its size N minus the largest bad retained subset is at least d. Write low-row totals T_1≥⋯≥T_p. At fixed totals, an optimal choice balances the high digits in each row, giving single-digit maxima M_i=ceil(T_i/p); any worse maximum only makes a bad retained set larger. With these balanced columns, the exact largest bad size is
```
B(T) = max_{0<=j<=(p−1)/2} (
  sum_{i=1}^j T_i + sum_{i=j+1}^{p−j} ceil(T_i/p)).
```
Indeed a bad subset can use j full rows and at most p−2j further single-digit rows, corresponding to the two unit prices in its score. Sorting places the full rows first: both ceil(T/p) and T−ceil(T/p) are nondecreasing, so an exchange into a larger row for either price never hurts. The formula still works if a “full” row is really unsplit, since the displayed choice has actual score at most p; and any actual bad set is bounded using its genuinely split rows. Thus checking sorted integer partitions of N into p parts gives the exact budget for each p,d without enumerating high-digit patterns, time lifts, or root clusters. At p=3 this reduces to the closed nine-reads-per-five-distance law.

For all odd p there is a closed sharp family. Put b=(p−1)/2 and Δ=p²−bp−1=(p−1)(p+2)/2. The minimum for d=mΔ is exactly m p² for every positive integer m. In fact B(T)≥∑_(i≤b) T_i + T_(b+1)/p≥(b+1/p)N/p by the nonincreasing weights and sorted totals. A bank containing each residue mod p² exactly m times has N=m p² and achieves equality, since at this balanced allocation the maximum uses j=b. Balanced allocations also give a bounded-in-d additive gap at each fixed p: the optimal fixed count is (p²/Δ)d+O_p(1).

This finite coefficient-reading statement neither changes the Lean theorem's exact hypotheses nor claims an adaptive optimum or a global descent theorem.
