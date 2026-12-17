# Ragged reverse jets need a third register: the prime-to-p phase of the shell

The [Teichmüller limit for ragged shells](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7d62d812069342a2632231be26301e858aefe5d/research/project03-ragged-prime-power-shell-teichmuller-limit.md) extends from I=p^b to positive I with v_p(I)→∞. Unlike the [one-long equally short two-register law](https://github.com/eliottcassidy2000/math/blob/ae777a91a2daa7bce361cfeb1c4c7aec08422804/research/project03-fixed-short-wild-gap-sharp-ceiling-and-two-registers.md), in a general ragged marked bank the reverse discount need not be a function of the low remainder and v_p(I) alone. A third register, I modulo p−1, can change the answer even with all marks fixed, and changing a named mark can switch the answer for the same three registers.

## Arbitrary deep I

Fix the shorter branch lengths, h≥0, and an infinite family I of high multiples with v_p(I)→∞ and I≡λ mod p−1. For a unit column label j, the product of normalized factors (1−q^(-1)e/j) over e=0,...,I−1 tends to one: at any fixed precision the number of repeated period blocks is divisible by a growing p-power. Now j^I tends to ω(j)^λ instead of ω(j). For p|j the product tends to zero even if λ=0. Thus the same finite short solve applies, with limiting spill obtained by replacing every multiplier ω(j) by ω(j)^λ on units and by zero on nonunits. The proof of the W(I) baseline and eventual finite correction is unchanged, because I is divisible by arbitrarily large p-powers.

## A precise residue test at the first missing grade

Let m be the least short length, r the number of active jets at grade m, c the number of branches, and F(Z)=prod_(i<r)(Z−r_i). For an inactive column index j≥r put P_j(Z)=Z^j−rem_(F)Z^j. At grade zero choose input f_i(0)=r_i^j and other target coefficients zero. Then through grade m−1 the only contributing physical column is j with x_j=[T^(−j)]_(<m); at grade m the active columns remove the remainder at the active marks. The degree-m coefficient polynomial is exactly
```
−binom(−j q,m) P_j(Z).
```
After normalizing by q^m/m!, its leading scalar reduces to −(−j)^m. The leading digit of the limiting spill is therefore this scalar times the following functional on the residue polynomial:
```
L_λ(P) = sum over a≥1 with p∤a of [Z^a]P · (a mod p)^λ · r₀^a.
```
At λ=0 use 1 on the retained unit labels, and continue to give coefficient zero to nonunit labels. Active grade-zero basis inputs contribute zero at this grade, since their corrections can still be made at grade m. Positive-grade inputs cannot restore W(m): a grade j₀>0 input contributes at most W(m−j₀), by the scaled integral triangular solve and superadditivity of W under multiplying short coefficient series. Lower output grades cost strictly less. Hence there is **full reverse cost** on the h=m shell iff some inactive j prime to p has L_λ(P_j) nonzero. If all vanish, at least one p-valuation digit is saved. For λ=1 this includes the earlier derivative test using j=r; for positive λ it is the λ-th Euler derivative Z∂_Z modulo p.

## Explicit switch at identical low remainder and valuation

Take p=5, ρ=1, q=1/20, one long branch and shorts (2,1), with fixed residue marks r₀=1, r₁=3 and any other distinct unit mark for the length-one branch (e.g. 2). These may be lifted as fourth roots of unity, so the common power d=20 is respected. Here m=1, r=2 and the only inactive index is j=2. The deciding value is
```
L_λ((Z−1)(Z−3)) = 2^λ−4 mod 5.
```
At I=5^b, λ=1, it is nonzero; the eventual discount at H=I+1 is zero. At I=2·5^b, λ=2, it is zero; the eventual discount is exactly one digit, since W(1)=1 in this example. For both families the old remainder h is 1 and the valuation v₅(I)=b is identical. Moreover at λ=2 merely changing r₁ from 3 to 2 makes the same leading digit nonzero. The two examples distinguish the prime-to-p shell register from the physically marked unit chart. No cross-prime compatibility follows.

The role of a unit phase rather than only a height is analogous to the [Pell cross-layer comparison](https://github.com/eliottcassidy2000/math/commit/7bffd9ccf97e3856048af66105226d1c437bfc10), the [Witt digit-axis comparison](https://github.com/eliottcassidy2000/math/commit/518f8afb28069f3ecffbf4419556391aa6acd75d) and the [finite clock’s surviving shared alignment](https://github.com/eliottcassidy2000/abstract-structures/blob/510c260f291714c185ed6e010455594b2960ff5b/research/gilbreath-period37-six-frame-shared-rotation.md).
