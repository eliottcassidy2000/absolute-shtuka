# Averaging the marked aspect ratio makes the radial repair constant sharp

For a radial coloring P:F_q²→F_2², let D(λ) be the minimum number of labels to change to impose both translations (1,0) and (0,λ), with output changes (1,0) and (0,1), respectively. Here λ is uniformly nonzero in F_q, q is a power of two, and repairs need not keep a different marked square or commute with Frobenius. Uniform averaging gives the sharp asymptotic
```
inf_P average_(λ≠0) D(λ) = (15/32 + o(1)) q².
```
The lower bound holds for any radial coloring. The upper also holds within the Frobenius-invariant pinned degree-(q−1) radial family when the binary extension degree is odd and at least five. The result does **not** settle the fixed-aspect λ=1 question in the [all-odd repair bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b546eb8ce9fea37efe9ecb4495119a305d3f1c03/research/erdos-project11-radial-two-translation-repair-all-odd.md).

## An exact missing term in the collision bound

On each translation square, add the binary displacement label to each radial color. Let M be the largest multiplicity of these four corrected labels, E the number of equal-label pairs, and Z the indicator that their xor is zero. On the five partitions of four one checks the identity
```
2M = 3 + E − Z.
```
The xor of the displacement labels is zero, so Z is also the xor test on the four uncorrected radial colors. Across all squares at any λ, the projective pair bijection bounds ΣE≤3+3(q+1)²/8: for each of the three nonzero translate directions, off its one fixed projective line the contributing pairs are opposite-color pairs of distinct lines. Removing a line cannot increase that count. Summing the contributions from the three translations uses each unordered pair of distinct colors once; the fixed line contributes at most one, since its two nonzero points have the same radial value unless the translate pair contains the origin.

## Positive square average

For each of the four characters χ:F_2²→{±1}, put f=χ◦P and G_x(y)=f(x,y) f(x+1,y). For the square rooted at (x,y) the character of its xor is G_x(y)G_x(y+λ). Averaging over all y,λ *including* λ=0 gives
```
q^(-2) Σ_(y,λ) G_x(y)G_x(y+λ) = (q^(-1) Σ_y G_x(y))² ≥ 0.
```
The λ=0 contribution is 1/q, so averaging over λ≠0 gives at least −1/(q−1) for each nontrivial character. Character orthogonality gives an averaged zero-xor fraction at least (1−3/(q−1))/4. Each square is represented by four roots. Hence the averaged ΣZ is at least q²/16−O(q). Inserting the collision and xor bounds in the exact identity gives average D≥15q²/32−O(q).

For the matching upper bound, choose a uniformly random independent color for each projective line. For each aspect all but O(q) squares have distinct nonzero directions (a coincidence forces a point onto one of three fixed direction lines). The expected maximum occupancy on each clean square is 17/8. The same result with an O(mq) error holds when coloring Frobenius orbits rather than single lines: pairs of directions in one Frobenius orbit number O(mq), and each gives at most one translate pair for the given direction. Reserve four orbits to correct the degree parities and keep the binary pins, as in the linked all-odd proof. This leaves the same O(mq) error uniformly in λ. Taking the expectation over colors and over aspect shows that at least one such palette attains the averaged upper bound. This is a finite comparison of point maps, not integral descent or a claim about a single preferred aspect.
