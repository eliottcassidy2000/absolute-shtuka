# The sharp support overhead at one digit of every odd prime

The [factor-two construction at 5](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba195bbb832f04cadb2cadb37f1cb68851dbcb02/sources/two-anchor-five-adic-support-overhead-sharp-factor-two.md) leaves open whether the universal centered-lift upper bound is sharp at p>5. It is: at one p-adic digit, with log-prime weights arbitrarily close to equal, the ratio of determinant-optimal support to minimum feasible support can approach **(p−1)/2** for every odd prime p. The ternary case has ratio one in the equal-weight model; the cited construction handles p=5.

## Two slope groups suffice at p≥7

Put L=(p−1)/2, choose t≥2, set m=(L−1)t−1, and impose precisely the affine line
```
x = 1 + k s,    k∈F_p,
s = (1 repeated m times,  1−L repeated t times).
```
Use the quotient by span(s) with target the image of the all-ones vector. The dense solution k=0 has support and centered absolute weight n=m+t=Lt−1. At k=−1, the first block vanishes and the second is the centered coefficient L; this has support t and costs Lt=n+1. The only other way to make a block vanish leaves the first block of size m>t, so t is the exact minimum support.

For optimality let ℓ be centered absolute value on F_p. If k=−2, the first block has coefficient −1, and the other coefficient is 2L−1≡−2, costing m+2t>n. For k not in {0,−1,−2}, the first block has ℓ(1+k)≥2 and already costs at least 2m>n. Hence the dense vector is the *unique* centered-weight optimum, with support ratio L−1/t. Conversely any minimum support solution on b primes uses absolute exponents at most L. Any support h uses total centered weight at least h. With weights in [w,(1+ε)w] this gives h≤(1+ε)Lb, proving sharpness as ε→0.

The [one-digit CRT realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36b9284a49ac5e321431ef601b52c6567fe9358a/sources/two-anchor-prime-reserve-circuits-realization.md) realizes the affine line using literal distinct reserve primes of order dividing p in the specified local slots. For fixed p,t, the [prime number theorem in fixed arithmetic progressions](https://math.mit.edu/classes/18.785/2021fa/LectureNotes18.pdf#page=7) lets all reserve primes lie in (Y,2Y). When Y>2^n, the factor 2^n cannot overcome even the one-exponent margin. This also makes the log weights arbitrarily close to equal. The construction is not a polynomial-time reduction to literal-prime input.

## A checked seven-adic instance

Take p=7, t=2, m=3. Tame slots 29,43,71 use generators 7,4,20 of order seven, and enforce equality within each slope group. The principal slot at modulus 49 uses coefficients (3,0,0,5,0) for target 1. The full modulus is 4,338,313, with anchors 0 and 619,759 and target multiplier 619,760. One literal bank is
```
240382997  227387441  185235877  296332093  174265757 .
```
Trial division through each square root and direct residue checks certify the bank. The first three coordinates are equal, the last two are equal, and all solutions are x=(1+k,1+k,1+k,1−2k,1−2k). The seven centered weights, in order k=0,…,6, are 5,8,15,13,6,7,6. All primes lie within a factor of two, and the smallest exceeds 2^5, so the unique optimum uses each prime to exponent +1. A smallest feasible support uses only the last two, at exponent +3 each.

This is a separation between the number of available reserve primes and the cost of a primitive two-anchor lift. Compare the [two-prime Lee reserve](https://github.com/eliottcassidy2000/absolute-shtuka/blob/058e59e2b7f8739649bd9111eadae2a2c3958956/sources/two-anchor-two-prime-perfect-lee-reserve.md): the centered metric is the relevant cost, while existence and support alone forget it.
