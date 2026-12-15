# A common cube parity check needs exactly two or four root addresses

Use the two translated cube banks and trusted Pascal pins of the [endpoint rectangle construction](https://github.com/eliottcassidy2000/abstract-structures/blob/2601cf2d81267bd6976234df2bc4b7f381305731/abstract-concepts/chowla-two-cube-banks-one-error-rectangle.md). Concretely, the dyadic bank is F=(1+T)^(2^s−1), the other is G=∏(1+T^a) with distinct subset sums, all a odd and including 1. Write h=(1+T)^s, and f=F/h, g=G/h, over F₂. Assume the marked interval length N is long enough that the only collisions of single-error syndromes are the first two and last two pairs of reads, and all single-error syndromes are nonzero (the cited bound on overlap length suffices).

For the one added parity read, require it to be a **common observable**: its value is independent of the choice of orientation representative modulo the Pascal ambiguity. Its polynomial R over the N named root addresses is thus a multiple of h, or equivalently a linear combination of noiseless cube reads. The minimum physical support of one such parity that corrects one returned fault is exactly

    2  if N−1 is divisible by the least power of two ≥s;
    4  otherwise.

In the two-address case the parity is unique: XOR the first and last root orientations (their sum does not require knowing the individual gauge). This does not impose the gauge-invariance requirement on the separately trusted pins.

## Endpoint test for any proposed parity

Index x from 0 to N−1. Set z_i=Σ_j h_j x_(i+j), a word of length L=N−s. Both banks now read translated f and g applied to z. The maps are reciprocal and have constant coefficient one. Furthermore f₁=g₁=1+(s mod 2): the coefficient of T in F and G is one and that in h is s mod 2. Write R=hQ. Its value on x is exactly the coefficient pairing of Q with z.

Write e_i for the unit word at index i of z. The response difference between the two possible original error positions at the first origin is realized by z=e₀. At the second origin it is realized by z=e₁+f₁e₀: at origin zero the contributions cancel in both banks and at origin one each bank outputs one. There are no other nonzero entries. The two right-hand cases are the reversals. These four words are admissible regardless of the trusted pin values, since every response class has exactly one representative with prescribed pins.

An added parity must equal one on all four words: otherwise a response difference of weight two stays weight two. Conversely this condition promotes the four old weight-two differences to weight three; all others already have weight at least three. This corrects one error anywhere, including in the extra parity. The conditions are Q₀=Q_(L−1)=1 and Q₁=Q_(L−2)=1+f₁. Multiplying back by h, and using reciprocity at the right, they become exactly

    R₀=R_(N−1)=1,     R₁=R_(N−2)=0.

## Optimize support

Every multiple of h has even support, and the endpoint conditions force the only possible support-two polynomial to be 1+T^(N−1). The multiplicity of 1+T in this polynomial is 2^v₂(N−1): factor out that Frobenius power, after which the remaining odd-exponent factor gives a simple root. This proves the criterion and the support lower bound. Otherwise the existing four-address rectangle 0, 2^s, N−2^s−1, N−1 attains four; its polynomial (1+T^(2^s))(1+T^(N−2^s−1)) automatically contains h and has the required endpoint bits. Thus padding a sufficiently long address window by at most 2^ceil(log₂s)−1 positions always permits the endpoint check. For example at order six the distinction is N≡1 mod 8.

The scope is errors on returned reads, not a single bad input edge propagated through every probe. An extra probe allowed to depend on separately trusted pin values need not be a common observable as defined here. This is finite marked-cube reconstruction, not evidence for an arithmetic Chowla estimate or a released absolute-shtuka comparison.
