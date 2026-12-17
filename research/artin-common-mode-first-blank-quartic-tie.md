# The first blank loses all three cubic ties

This resolves the ties in the [three-phase first-blank analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b8946a7400f6414504e0c3f20f7cf857da3b8e42/research/artin-common-mode-first-blank-critical-quota.md) for the two-site sine model with shared noise. At κ=7,5,6 for B=0,1,2 mod 3 respectively, zero blanks uniquely wins for sufficiently large B. The actual local transition in λ is 3/B+κ/B²+δ/B³+O(B⁻⁴), where δ is respectively 1904/135, 824/135, 12. This is not an arithmetic-grid claim.

The transferable step from [the gluing atlas, A02 and B02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) is to compare the same marked quantities across the choices: in this case keep the exact common-mode denominator and move both competitors' frequency marks before comparing the next coefficient.

## Coefficient and proof

Let h=1/B, let k₁=2B/3+u, k₂=B/3−u−z, and put x=1/2+yh. Set c=Bλ=3+κh and s=3(u+z). From the exact previously established loss,
```
B V = [1/(x²(1−x)²)]/(2/3+uh)
      + [1/(1−x)²]/(1/3−(u+z)h)
      + [1/x²] (3+κh)/(1+zh(3+κh)).
```
Expand all three summands. The h³ coefficient in B V is
```
D(y)=24[−(3u/2)³−12uy²]
     +12[s³+4ys²+12y²s]
     +4[−81z³+27κz²−κ²z−4y(27z²−6κz)+12y²(κ−9z)].
```
The pure cubic y terms from the second and third summands cancel. The h⁰ and h¹ coefficients are independent of y. The h² coefficient has its nondegenerate minimum at y₀=−3(u+2z−κ/9)/20, by the quadratic in the preceding note. The optimized frequency is given locally by the analytic implicit function theorem after dividing the first derivative by h². Replacing y by y₀ in D is exact to order h³ because the derivative of the quadratic vanishes there. The prior strict quota gap excludes all patterns other than the two contenders in each row, uniformly in a fixed small neighborhood of each tie.

| B mod 3 | κ | No-blank u | One-blank u | D(1 blank)−D(0 blanks) | derivative of quadratic-loss gap in κ | δ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 7 | 0 | −1 | 7616/25 | −108/5 | 1904/135 |
| 1 | 5 | 1/3 | −2/3 | 3296/25 | −108/5 | 824/135 |
| 2 | 6 | −1/3 | −1/3 | 1152/5 | −96/5 | 12 |

Here each D is evaluated at its own y₀. All three gaps are positive; so at the nominal tie the blank increases the optimum variance by the displayed positive multiple of B⁻⁴, up to O(B⁻⁵). The local crossing is unique: the two-branch optimized difference divided by h³ in V has a nonzero κ derivative at h=0. Its root is κ+δh+O(h²), with δ the negative ratio of the last two gap coefficients. Below this exact local crossing the zero-blank design wins; above it the one-blank design wins. At the crossing itself the two quota patterns tie.

The shift by a whole further power of B is material: just evaluating a blank/no-blank test at κ from the limiting quadratic would leave every one of the three decisions unresolved.
