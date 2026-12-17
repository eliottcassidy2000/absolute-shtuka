# Rationally shifted tangent windows: a denominator gate for long progressions

This extends the [homogeneous tangent-window progression law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2dac8f7bb293080b0fdf90bf389f954eed133829/sources/project03-tangent-window-progression-length-and-bad-approximation.md) in the zero-correction model. It is a result about the rotation model, not a decision for the particular Lean rotation or a global shtuka.

Let α be irrational, let β=a/b in lowest terms (b≥1), and fix a sign σ. Accept n if the principal signed residue x(n) of nα−β has sign σ and 0<|x(n)|<h(n), where n h(n)→τ>0. Then there are arbitrarily long accepted arithmetic progressions arbitrarily far out **iff** there are reduced fractions P/Q on the prescribed side (sign(α−P/Q)=σ) with b|Q and Q²|α−P/Q|→0. In particular the criterion depends on the denominator of β, not its numerator.

**Rigidity.** Choose K>τ and work beyond the cutoff for h(n)<min(K/n,1/4). For an accepted progression n+jd, j=0,…,L−1, its signed residues satisfy x_j=x_0+jε, ε=dα−p, p the nearest integer to dα: differences of two terms lie in (−1/4,1/4) because both are on the fixed side. The determinant
```
D = d x_j − (n+jd)ε = np − d(k+a/b),  k = nα−a/b−x_0 ∈ Z
```
is independent of j and lies in (1/b)Z. Write i=floor((L−1)/2), r=L−1−i. At the last two positions i and L−1, the common sign gives r|ε|<K/(n+id). Therefore |D|<K/i+K/r. In particular L≥4bK+3 suffices to force D=0 (or use the exact condition K/i+K/r≤1/b). Thus n p/d≡a/b mod 1 and all residues are exactly (n+jd)(α−p/d). Reducing p/d=P/Q gives Q|d, b|Q, and sign(α−P/Q)=σ. Also Q²|α−P/Q| < K/(L−1)² by the last term, since n+(L−1)d≥(L−1)Q.

**Construction.** Conversely, if b|Q choose the unique t∈{1,…,b} with tP≡a mod b. The progression n_j=Q(t/b+j) has integral positive times, N/Q bounded at its first term, and signed residues n_j(α−P/Q) whenever these are small. For any 0<k<τ, all L terms are accepted for sufficiently large Q whenever L²Q²|α−P/Q|≤k. Indeed n_j≤LQ and n_0≥Q/b. The nearest representative is the displayed small number, by the tail bound. These two estimates also give the sharp leading square-root coefficient √τ as the restricted approximation error tends to zero: use K↓τ for the upper estimate and k↑τ for the construction.

**A real separation from the homogeneous reading.** Take α=[0;1,2,4,6,8,…]. All convergent denominators are odd: Q_0=Q_1=1 and every later partial quotient is even. The unbounded partial quotients give liminf Q²|α−P/Q|=0 along convergents, yet by Legendre's criterion every reduced fraction with even denominator has Q²|α−P/Q|≥1/2. Thus β=0 has arbitrarily long runs in at least one orientation, while β=1/2 has bounded run lengths in both, for every τ. Adding back a finite initial prefix does not affect boundedness of lengths.

The rational case works because the determinant has a discrete gap at zero, not merely because the phase has a shrinking window. For irrational β the determinant lies in Z−dβ and can approach zero without vanishing. The exact rational proof does not transfer to that case. For the separate low-order positivity context see [Ouaknine–Worrell](https://arxiv.org/abs/1307.2779).
