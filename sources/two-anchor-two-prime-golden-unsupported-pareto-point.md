# A golden-ratio unsupported point with only two reserve primes

The [3,125-mark census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89fda8fe4a2ec69b04e9aa8f05fc94e8d0b84660/sources/two-anchor-3125-linear-cost-and-sign-census.md) found every point of every three-point frontier visible to a positive weighted sum of height and determinant. This is not universal at fixed two-prime reserve. Already at anchors 0,17, modulus 289 and mark 103, the reserve **{2,13}** has exactly
```
(H,Δ) = (1024,13312), (2197,8788), (2704,2704).
```
The middle point is nondominated but no positive linear weighting can select it. There is an infinite family with the same mark and anchors on either side of an asymptotic **golden-ratio** visibility threshold.

## Congruence and exact frontier

Use reserve primes q≡2 and r≡13 mod 289 and signed exponents x,y as in the [fixed-reserve coordinate model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md). The order of 2 up to sign is 68, with 2^54≡13, 2^44≡−103 and 2^68≡−1 mod 289. Thus the exact mark test is x+54y≡44 mod 68.

Assume q²<r<q⁴ and q¹⁰<r³. The signed solutions (−10,1), (2,−3), (4,2) give
```
A = (q^10, q^10 r),
B = (r^3, q² r^3),
C = (q^4 r², q^4 r²).
```
Their heights strictly increase and their determinants strictly decrease. Any frontier point must have height ≤H_C because H_C=Δ_C and all frames have Δ≥H. In the height cap H_C, the absolute exponent coordinates are bounded by |x|≤12 and |y|≤3: r<q⁴ gives H_C<q¹², and r>q² gives r⁴>H_C. The only solutions of the residue test in this box are the three displayed (test y=−3,…,3, using x modulo 68). Consequently the frontier is exact, with no assumption about excluding same-sign frames. The literal pair (2,13) satisfies both inequalities.

## Which side of the chord?

Put ρ=r/q⁴ and e=q⁻². To minimize Δ+λH with λ>0, the middle point must beat A, which requires λ≤(Δ_A−Δ_B)/(H_B−H_A), and beat C, requiring λ≥(Δ_B−Δ_C)/(H_C−H_B). Divide both slopes by q² to obtain
```
S_AB = (ρ−ρ³)/(ρ³−e),      S_BC = (ρ−e)/(1−ρ).
```
Therefore B is unsupported exactly when
```
ρ(ρ²+ρ−1) − e(ρ+ρ³) + e² > 0.
```
At equality it is selected only in a three-way tie. At (2,13) the two unnormalized slopes are 4524/1173 and 12, so the strict gap is explicit.

For fixed ρ₀∈(0,1), take q→∞ and r/q⁴→ρ₀ using the [prime number theorem in fixed arithmetic progressions](https://math.mit.edu/classes/18.785/2021fa/LectureNotes18.pdf#page=7). For each fixed small relative interval about ρ₀q⁴ there is a prime r≡13 for all large q; a diagonal choice makes the relative interval shrink. Away from equality the visibility switches at **(√5−1)/2**. Below that ratio B has a nonempty interval of strict optimal weights; above it no positive linear cost finds B. This differs from the [inverse-generator family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/46187b07c8b5643030b068099271fa6054aca50a/sources/two-anchor-two-prime-reserve-long-pareto-frontier.md), whose long lists have monotone geometric slopes. Thus even the two-prime reserve can produce either outcome, while the exact residue data are held fixed in this example.

This is a fixed two-anchor height–determinant result, not a general shtuka gluing theorem.
