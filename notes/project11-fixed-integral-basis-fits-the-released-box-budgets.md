# A fixed integral basis fits Project 11's released coordinate-box budgets

Follow-up to the [sharp branch-address test](./project11-witt-splitting-optimal-coordinate-and-staircase-budget.md). Choose a single global basis **before** invoking the uniform rational selector, and retain the published degree and weight allowances. This is a mathematical replacement for the source's preparation, not a modified Lean build.

## One small integral basis, using the source's own input

Let \(d=[K:\mathbb Q]\ge1\), \(D=|\operatorname{disc}K|\), \(L=1+\log D\), and \(h_\infty(x)=\max_\sigma|\sigma(x)|\). The primitive element from [M81874/w161535](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M81874.lean#L50-L57) gives \(H=\max(1,h_\infty(\theta))\) with \(\log H\le2(d+1)L\). Use the power order only as a reference lattice. If its index is \(m\), the coefficient lattice of \(\mathcal O_K\) in the power basis, multiplied by \(m\), is integral and contains \(m\mathbb Z^d\). Its upper triangular column Hermite form has all diagonal entries dividing \(m\): solve the triangular system for \(m e_i\), whose coordinates above the i-th index are zero. Its off-diagonal entries are reduced by the pivot in their row. Dividing its columns by \(m\) gives an integral basis \(\beta\) with absolute power coefficients \(\le1\). Put \(B=dH^{d-1}\); each \(\beta_i\) has house at most \(B\).

The complex embedding matrix \(E_\infty=(\sigma_i(\beta_j))_{ij}\) has determinant of modulus \(\sqrt D\). By adjugates and Hadamard, with \(C=\max(1,d(\sqrt d B)^{d-1}/\sqrt D)\), the coordinate of any \(x\in K\) has absolute value \(\le C h_\infty(x)\). In particular
\[
 \log B\le3(d+1)^2L,\quad
 \log(dB)\le4(d+1)^2L,\quad
 \log C\le4(d+1)^3L.
\]
Use \(\log d\le dL\), \(D\ge1\), and the bound on \(H\).

## Selector preparation, with its numerical gates

For \(P\in\mathcal O_K[Y_\ell]\) of degree at most \(k\), substitute \(Y_\ell=\sum_a\beta_a X_{\ell,a}\) and express each coefficient in the basis \(\beta\). The coordinate polynomials have degree at most \(k\) and coefficient heights at most
\[
 \max_\nu\log\max(1,h_\infty(P_\nu))+\log C+k\log(dB).
\]
A new monomial of block multidegree \(n\) receives a contribution from just the old multi-index \(\nu_\ell=\sum_a n_{\ell,a}\). Its multinomial amplification is at most \(d^k\), and its basis-product amplification at most \(B^k\). If \(P(z)=0\), each coordinate relation vanishes on the tuple of coordinates of \(z\). This is the replacement for the denominator homogenization in [M28220/w968937](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M28220.lean#L161-L216).

The integral polynomial \(N_\beta(X)=\det(m_{\sum X_i\beta_i})\) has degree \(d\) and log coefficient height bounded by \(d\log(dB)\), by the product over embeddings. At the coordinate tuple of \(z\) its value is the actual norm, not \(\Delta^d\) times the norm. The three losses \(\log C\), \(\log C+k\log(dB)\), and \(d\log(dB)\) are bounded respectively by \(w153122(d)L\), \(w269377(d,k)L\), and \(w926116(d)L\) in [M82765](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M82765.lean#L23-L31).

Hence the numerical inequalities in [M13774/w499050](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M13774.lean#L94-L123) suffice in this chart. Use \(MD\) rather than \(M\Delta\) for avoidance: \(\log D\le L\le J\) and \(k+1\le w713114(k)\). The upper norm height bound is the input \(J/5\) instead of the scaled allowance \(J/4\). Its required positive margin already holds for the unscaled norm (M13774:117–118), so the shifted lower bound survives. The selector's lower threshold on \(p\) is unchanged; the earlier example at 2 illustrates a chart defect, not a prime this selector would return.

## Same-prime transport

At the selected \(p\nmid D\) the integral algebra is finite étale. Its \(d\) maps into \(W(\overline{\mathbb F}_p)\) give the matrix \(E_{ja}=\sigma_j(\beta_a)\). The support lemma [M51803/w989494](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M51803.lean#L26-L37) accepts arbitrary coefficient matrices because each one mixes only within a variable block with shared weights. Apply it to \(E\). The relation-generator identity in w911264 keeps the same shape: the original relation in embedding \(j\) is the combination of the new coordinate relations with coefficients \(\sigma_j(\beta_a)\), now without \(\Delta^{-(k+1)}\). The norm-factor identity is the product of these same linear forms, so the scalar in the w946512 norm-lift comparison now comes from the sign alone. Point evaluation composes by the definition of the basis coordinates. These are the three interfaces of the weighted transport; changing the chart does not grant the ideal identities for free.

Thus the mathematical variant owes no exceptional primes to the chosen power order or Bézout constant. This does not show the selector returns a smaller prime or identify witnesses across primes, and a Lean refactor still has to replace the package indexed by \((\theta,f,\Delta)\) with a structure for the integral basis. Compare the archive's [denominator versus saturation distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/2fa731dd0e45474239f9fb50e4ee05cfedea1c1d/abstract-concepts/localization-denominator-vs-torsion-and-shear-marks.md): here both degree and height are bounded because the coordinate change, the relation identities, and the norm itself are controlled separately.
