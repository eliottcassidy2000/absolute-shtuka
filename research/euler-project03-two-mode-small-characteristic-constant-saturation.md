# Two wild modes in small characteristic: exact constant determinant and saturation threshold

This complements the [odd Smith ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c521d1808782376d7a76193bd578e124bef13419/research/gauss-project03-partial-two-mode-odd-smith-ladder.md) and the [ambient gap scaling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6230430f4ea153d45085b117adf32cc57989b598/research/euler-project03-two-separated-linear-modes-smith-base-change.md). Retain any two modes. Divide out the first unit mode and let η be their ratio, h=v(η−1), e=v(p), and d=D+1. Read constant slots at 0 through 2d−1, whenever those phases are available. In the monomial coefficient domain, their determinant has exact valuation

    h d² + 2e Σ_(k=0)^D v_p(k!).

Their row span already contains every later constant slot. If

    v(L) ≥ (2D+1)h + e v_p(D!),

then the same first 2d constants generate the row span of the entire raw bank. In this regime the determinant valuation above is exactly the sum of the full raw Smith exponents. Individual exponents in small characteristic are not classified here.

## Pascal calculation without dividing integral input coordinates

First calculate an auxiliary matrix with columns binom(r,k) and η^r binom(r,k), k=0,...,d−1. All row entries at nonnegative integers are integral, although the polynomials need not be integral in the monomial basis. Pass to forward-difference rows, then eliminate the first d columns by the unit pivots. As in the cited Pascal calculation, the remaining d-by-d matrix has entries

    binom(n,k) η^k (η−1)^(n−k),  d≤n≤2d−1, 0≤k≤d−1.

Its determinant extracts h d² in valuation. The remaining binomial matrix has determinant one over the integers: take forward differences in n across d successive values; the i-th difference is zero for k<i and one for k=i. The η factors are units. Every (d−1)-minor of the residual matrix has valuation at least h(d−1)² from Σn−Σk. Its inverse therefore needs at most h(2d−1) digits, by the adjugate formula. The eliminated unit pivots do not increase that cost (for d=1 use the empty minor).

Switch now to actual monomial input columns. The identity Y^j=Σ_k S(j,k) k! binom(Y,k), with S the integer Stirling numbers of the second kind, gives a diagonal factorial matrix times a unit triangular matrix on each mode. This multiplies the determinant by (∏ k!)² and costs at most e v_p(D!) further digits to invert. Consequently the span of the monomial constant rows contains the full coefficient row lattice multiplied by π^((2D+1)h+e v_p(D!)). Every positive raw coefficient slot has all entries divisible by L, so under the threshold it belongs to that lattice span.

Finally the constant-row sequence is annihilated by the monic recurrence (shift−1)^d(shift−η)^d, with integral coefficients. Every subsequent constant row is therefore an integral combination of the first 2d rows, with no bound on the phase needed. All of this concerns a two-mode local tape, not global shtuka gluing.

For instance p=2, primitive order eight, D=2 gives h=1 and e=4. The constant determinant costs 17 digits in total; once v(L)≥9 it is also the exact total raw cost. Every integer L divisible by 8 already has v(L)≥12 in this uniformizer, so six constant reads suffice for that full raw profile even in characteristic two.
