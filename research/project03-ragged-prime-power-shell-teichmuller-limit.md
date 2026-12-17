# Ragged wild jets on prime-power shells: a finite Teichmüller spill test

Build on the [one-long finite register](https://github.com/eliottcassidy2000/math/blob/ae777a91a2daa7bce361cfeb1c4c7aec08422804/research/project03-fixed-short-wild-gap-sharp-ceiling-and-two-registers.md) and [Hardy's branch-ordered solve](https://github.com/eliottcassidy2000/math/blob/15e96371b792f223b5d799cde58bd6388f684674/research/hardy-project03-ragged-branch-newton-reverse.md). Fix the wild shift q with v_p(q)=−a<0, distinct unit marks r_i in a fixed complete local frame, and fixed shorter branch lengths with largest M. Let the one long branch have maximum grade H=I+h where I=p^b and h≥0 is fixed. Put W(n)=ρ(an+v_p(n!)), as in the cited notes. This is a local marked inclusion theorem, not Frobenius descent between different primes.

**Result.** As b increases, the reverse cost minus W(I) is eventually constant. The constant is exactly the maximum of zero and the denominators of a finite twisted spill matrix through grade h. In particular at H=p^b+1, with fewer than p branches, the eventual discount is **the full W(1) if every shorter branch has a derivative, and zero if even one shorter branch has only a constant**, for any distinct unit marks. The latter covers the two-short-length profile (2,1) forever, not only the first example at (7,2,1).

## Low bank and the limit

Write T=(1+y)^q. In the branch-ordered solve, for each short target basis input let x_j(y), j≥1, be the already determined bank coefficients at the shorter branches. Their degrees are bounded by their own fixed lengths and their values **do not depend on H**. The high residual in the long branch is the negative of the spill from sum_(j≥1) r₀^j T^j x_j. At n=I+x, normalize the spill by q^I/I!. For t a coefficient grade of x_j this introduces the scalar
```
binom(jq,I+x−t)/(q^I/I!).
```
Set ω(j)=lim_b j^(p^b) for p∤j, and 0 otherwise. For u=x−t≥0 the scalar tends p-adically to ω(j)·binom(jq,u). For u<0 it tends to zero.

To prove this, put C_j(k)=prod_(e=0)^(k−1)(j−q^(-1)e), so binom(jq,k)=q^k C_j(k)/k!. For p∤j, C_j(I)/j^I tends to 1: modulo any fixed p^A the normalized factors repeat at period p^A and are all in 1+p, so a complete product over p^b factors tends to 1 as b grows. Meanwhile j^(p^b) tends to its Teichmüller representative (the unit converging to its residue under iterated p-powering). The remaining u fixed factors converge to C_j(u), and I!/(I+u)! tends to 1/u!. If p|j, every factor in C_j is p-divisible, so its valuation tends to infinity. When u<0, the normalized factorial ratio contains a factor I, while the remaining bounded powers of q and the integral product cannot prevent convergence to zero.

Therefore the limiting matrix takes each short target basis input to the h+1 grades 0,...,h of
```
sum_(j≥1) ω(j) r₀^j (1+y)^(jq) x_j(y).
```
Only finitely many coefficients enter. The reverse cost is eventually W(I) plus the largest negative valuation of those coefficients, clipped below by zero. Indeed all grades n<I are bounded above by W(n)≤W(I), using the integral normalized bank: scaling grade n by q^n/n! leaves integral entries binom(n,j) times products (a′−q^(-1)e) and a unit constant Vandermonde on each diagonal grade. The lower bound W(I) already holds in the two longest branches by the carry-free spill at n=I, since I−1 has all low digits p−1. The direct long-jet target is integral. Convergence preserves all nonzero limiting valuations and puts zero limiting entries above any fixed threshold eventually. Also W(I+h)=W(I)+W(h) for large b. These arguments give the exact eventual local difference.

## Why a constant jet is decisive at h=1

Through grade one, let r be the number of branches of length at least two, including the long branch. If there is no constant-only branch, every coefficient [y^x] T^j x_j for x≤1 is integral: the full constant Vandermonde is active in both grades. Then the limiting spill is integral, leaving reverse cost W(I) and discount W(1).

Otherwise r<c, where c is the total branch count, and choose an integral split target whose constant values are r_i^r and whose first-grade values are zero. At grade zero this gives x_r(0)=1 and the other constants zero. Set
```
G(Z)=sum_j Z^j [y]T^j x_j(y).
```
The inactive columns in grade one give its leading term r q Z^r and no terms above degree r. It vanishes at the r active marks, so G(Z)=r q prod_(i<r)(Z−r_i). Divide the limiting grade-one spill by q and reduce mod p in the residue field. Multiplication by ω(j) becomes multiplication by j, and the column-zero term can safely be included because its multiplier is zero. The result is (r₀/q)G′(r₀)=r r₀ prod_(1≤i<r)(r₀−r_i), nonzero since 1≤r<p and the marks are distinct units. Thus the limiting entry costs W(1), and no discount survives. The argument also works whenever r is p-prime and the column index r is present, even if the total branch count is larger.

The connection to the [Cartier/Witt carry test](https://github.com/eliottcassidy2000/math/commit/518f8afb28069f3ecffbf4419556391aa6acd75d), the [one shared boundary vector in the Pascal graph](https://github.com/eliottcassidy2000/math/blob/55721804f3d5fe490db039f807c880a5b2c943d9/research/gilbreath-prime2-graph-vertex-xor-exact-marked-rank.md), and the [local different versus global height note](https://github.com/eliottcassidy2000/math/blob/29f26f3054a554244bf62fb62f892ceef814b5a4/research/heraclitus_moving_path_cut_different_versus_weil_height_20261212.md) is the distinction between the unbounded marked baseline and the finite correction. The limiting map retains the actual offset marks and ragged branch structure; its agreement across primes has not been proved.

## The first missing grade is the first full-cost shell

More generally let m be the smallest of the fixed shorter branch lengths, and r the number of branches whose lengths exceed m. Assume p does not divide r (automatic when fewer than p branches). For 0≤h<m the eventual reverse cost is W(I), so the entire W(h) is saved. At h=m the reverse cost is already **W(I+m)**. Thus the first missing grade itself gives a sharp discontinuity in the discount, independent of the distinct residue marks.

Below m, every grade has the full constant Vandermonde, so each T^j x_j through grade h is integral as above. At grade m choose constant split input r_i^r, with all positive target grades zero. Full low inversion gives T^j x_j=1[j=r] modulo y^m. Above that, all columns j≥r have length exactly m. Hence G_m(Z)=sum_j Z^j [y^m]T^j x_j has leading term −binom(−rq,m) Z^r, and is zero at all r active marks. Normalizing its leading coefficient by q^m/m! gives residue −(−r)^m, nonzero. The limiting twisted degree-m coefficient maps each monomial Z^j to ω(j)r₀^j; after this normalization and reduction it therefore evaluates r₀ times the derivative of the normalized G_m at r₀. The product over the other active mark differences is nonzero, so this coefficient attains W(m). The forward bound rules out any larger cost. This is the same local mechanism as the constant-jet example, now at any fixed minimal short length.
