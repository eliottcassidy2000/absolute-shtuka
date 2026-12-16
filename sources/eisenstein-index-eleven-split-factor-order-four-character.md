# Inert index eleven: square factors can still move the orientation

In the [inert kernel orientation character](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a000f80a001263115abbb874eacc8d8eb4b0ce1d/sources/eisenstein-inert-kernel-norm-shell-orientation-character.md), at index \(q=11\) the obstruction group is \(C_4\) if the mark at 3 is active, and \(C_2\) if that mark is automatic. For a split rational factor \(\ell=\pi\bar\pi\), write \(t=\pi/\bar\pi\bmod 11\) in the norm-one group of order 12. In the active case the obstruction increment is faithfully read by \(t^3\), which has order dividing four. In either case
\[
t^6=\pi^{-60}=(\pi^{12})^{-5}=\ell^{-5}\pmod {11}.
\]
Here \(\bar\pi=\pi^{11}\) in the residue field, and \(\pi^{12}=\ell\). Thus a nonsquare \(\ell\) mod 11 gives order four with the mark at 3, but a square may give either order one or two. The norm alone does not decide which.

Concrete split primes illustrate all three cases:
```
ℓ    π                t³ mod 11    order
7    1+3ω             9+7ω         4
31   1+6ω             −1           2
97   3+11ω             1           1
```
The two last prime norms are squares modulo 11. Nevertheless a single factor 31 can flip the order-two part of the active mark, whereas 97 cannot. If the mark at 3 is removed this distinction disappears: its remaining \(C_2\) is read by \(t^6\) and only sees the Legendre symbol.

For exact counting, an order-four factor of exponent \(e\equiv3\bmod4\) gives each of the four classes exactly \((e+1)/4\) orientations. It makes the full shell uniform, regardless of other factors or the starting obstruction. An order-two factor of odd exponent kills both odd Fourier modes but need not kill the even nontrivial mode: it balances only inside each parity coset. More generally for increments \(c_\ell\in C_4\), the factor contributes \(\sum_{j=0}^{e_\ell}\chi(c_\ell)^j\) to Fourier mode \(\chi\). A given mode vanishes exactly if some factor on which it is nontrivial has \(e_\ell+1\) divisible by the order of \(\chi(c_\ell)\). This is a sharp uniformity test on the orientation count and does not assume the bare norm or determinant equation is soluble.

The same method abstracts the [six-head joint wheel moments](https://github.com/eliottcassidy2000/math/blob/ae54d693e3e04ea1c69f46db912645d9d5169ac0/research/gilbreath-flat-tail-exact-variance-screened-slopes.md): forgetting a constraint can project to a smaller character group and make different local contributions appear identical.
