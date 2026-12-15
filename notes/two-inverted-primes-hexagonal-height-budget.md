# Two inverted primes: the determinant register has a hexagonal height ball

[Euler's unequal-depth one-register decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1797293070685849) handles nested 3-power marks via intervals. This note changes the independent resource: allow both 2 and 5 to be inverted. For the uniform 3^k lane the intervals become precisely a hexagonal lattice problem, and one gets an unconditional improvement over the linear-in-modulus height wall in the [one-prime determinant test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0cc7e4dd23892dabcc69a7c55af221c86990520c/notes/exact-height-of-one-inverted-prime-determinant-registers.md). The lower and upper bounds below do not match, and they are not estimates for the special marks in the released proofs.

## Exact geometric register

Write N=3^k, D=3^{k−1}, a=log 2, b=log 5. Every (2,5)-unit is ε(−2)^u(−5)^v. Both generators are 1 mod 3, so the sign ε is read separately. Since −2 generates the order-D principal units modulo N, define c mod D by (−2)^c≡−5 mod N. Digit lifting computes c: at each stage try the three next digits, one of which matches because the generator's order triples. The kernel of the exponent reduction is
`Λ = {(u,v)∈Z²: u+cv≡0 mod D}`,
with basis (D,0),(−c,1) and index D.

The exact logarithmic height of ε(−2)^u(−5)^v is
`H(u,v)=max(a|u|, b|v|, |au+bv|)`.
Indeed the numerator and denominator contain the positive and negative prime exponents separately. This is the hexagon cut out by the strips |au|,|bv|,|au+bv|≤B; it is not the square suggested by independently bounding two clocks. For a connected graph with coherent determinant labels of the same depth, integrate the labels to exponent residues x_v mod D, up to common translation. Height ≤B is equivalent to the intersection, over vertices, of translates of the projection of that hexagon's integer points to Z²/Λ. This is exact, though it is not a polynomial-size unequal-depth algorithm like Euler's one-dimensional method.

## Uniform upper bound and one-edge lower bound

For a nonzero λ∈Λ, the numerator P and positive denominator Q of the corresponding unit satisfy P≡Q or P≡−Q mod N. Independence of the primes 2 and 5 ensures the relevant difference or sum is nonzero. It follows that N≤2 exp(H(λ)). Consequently the shortest Euclidean vector of Λ has length ℓ≥log(N/2)/sqrt(a²+b²), using H(u,v)≤a|u|+b|v|.

Choose a shortest vector λ₁; it is primitive as a lattice element and extends to a basis. Subtract multiples of it from the other basis vector λ₂ until its projection on λ₁ has magnitude ≤ℓ/2. Its perpendicular component has length D/ℓ. Since |λ₂|≥ℓ this implies ℓ²≤2D/√3. Rounding coordinates in the basis gives a representative for any residue of Euclidean length at most (ℓ+|λ₂|)/2. Therefore every coherent atlas admits vertex determinants of height
`O(D/log N + sqrt(D)) = O(N/log N)`
for large k, independently of its number of vertices. A sign change does not affect height. The rank-one scalar obstruction is the same one appearing in larger ranks before determinant-one lifting.

Conversely the height-B hexagon has area 3B²/(ab), and its integer point count is at most that plus O(B+1): cover points by centered unit squares and enlarge each strip by a fixed amount. Thus to cover all D residues the worst *edge ratio* height is at least sqrt(abD/3)−O(1). If both endpoint determinants have height ≤B their ratio has height ≤2B. There is therefore already a one-edge instance requiring vertex determinant height at least (1/2)sqrt(abD/3)−O(1). For any given edge, half its optimal ratio height is also achievable up to a constant: split a minimizing exponent vector into the two nearest integer halves, assigning them opposite signs as exponent vectors on the two vertices, and allocate the sign separately. The norm of either rounding error is at most (a+b)/2.

So the marking now costs between order sqrt(N) and order N/log N in the worst case. The geometric location of Λ can sharpen either bound. Calling this a proof of square-root behavior would require controlling lattice shape, not merely counting residues.

## Archive transfers

- [The exact fixed-sextuple LP](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/01-canon/theorems/THM-1130-s4-moment-lp.md): a convex certificate for one configuration does not cover a whole varying family. Here the hexagon is exact for each congruence lattice, but a uniform radius needs a separate shape estimate.
- [The prime clean ruler](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/01-canon/theorems/THM-709-prime-clean-ruler.md): a good residue chart excludes a precise hidden direction. Here the first height savings uses the absence of genuinely short relations between the two unit generators.
- [The free-cycle bridge](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/01-canon/theorems/THM-106-free-cycle-bridge.md): a third vertex can connect orientations that looked separate. Here the third strip |au+bv|≤B couples the two independent unit coordinates exactly.
