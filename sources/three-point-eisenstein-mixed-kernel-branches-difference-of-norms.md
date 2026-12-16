# Mixed conjugate kernel branches give an exact difference of norms

There is a second effective obstruction after the [common kernel height law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aaaef1534925d54868741a80e74428854a5f737b/sources/three-point-eisenstein-two-sided-jets-height-dichotomy.md): instead of one mismatched quadratic kernel at both primes, give each prime a kernel that is globally cheap *by itself*, but choose opposite branches. With determinant fixed at N=7^n·349^m, one common matrix then has height at least a constant times sqrt(N·max(7^n,349^m)). For balanced depths this is N^(3/4) up to a constant. An exact difference-of-norms equation is the corresponding gluing test.

Let O=Z[ω], Δ=π₇^n π₃₄₉^m as before, θ=1+2ω, and use the same integral frame ψ(x,y)=(2+ω)x+y. Every matrix with the prescribed image lattice and determinant ±N acts, in O-coordinates, as multiplication by Δ after an integral unimodular map U. Write any such map uniquely as

    U(z) = (A z + B conjugate(z))/θ,   A,B ∈ O.

Solving for its two coefficients from the images of 1,ω gives A,B in O because ω−conjugate(ω)=θ. Conversely this map is integral exactly when A+B≡0 modulo θ: modulo θ, ω and its conjugate agree, so it suffices to check the image of 1. Its determinant is (Norm(A)−Norm(B))/3, by the real-linear complex determinant formula.

At each of the two split places, evaluate z and its conjugate in the same chosen residue embedding, obtaining two coordinates (z₁,z₂). Multiplication by Δ kills the first coordinate and is a unit on the second. The second coordinate of U(z) has coefficients (conjugate(B),conjugate(A)) up to the unit conjugate(θ). The natural kernel z₂=0 at 7 therefore forces B divisible by conjugate(π₇)^n. The opposite kernel z₁=0 at 349 forces A divisible by conjugate(π₃₄₉)^m. Since U is unimodular, these containments already give equality with the requested primitive kernel lines. Write A=conjugate(π₃₄₉)^m X and B=conjugate(π₇)^n Y. The resulting exact equation is

    349^m Norm(X) − 7^n Norm(Y) = ±3.

Conversely, any two norm representations satisfying this equation give an integer U after choosing the sign of Y: modulo θ the ring is F₃, and equality of norms mod 3 says A and B have equal squares there. Either they already sum to zero, or replacing B by −B makes them do so. Thus the condition is equivalent to a difference of two represented nonnegative norms; it is not merely a local necessary test.

When n,m>0 neither X nor Y can vanish, since the other term would be a positive multiple of 7 or 349 equal to 3. Thus Norm(A)≥349^m and Norm(B)≥7^n. In the marked complex frame, the two coefficients of the final real-linear map have squared magnitudes N Norm(A)/3 and N Norm(B)/3. Both are bounded above by a universal fixed constant times H², because they are fixed linear combinations of the four matrix entries. This yields the effective mixed-branch bound. If both places instead request the natural kernel, U(z)=z attains O(sqrt(N)); if both request the opposite kernel, U(z)=conjugate(z) does likewise.

For n=m=1, a witness is X=14+12ω, Y=−105−70ω: 349·172−7·8575=3. The corresponding matrix has columns (6948,−3523) and (−1439,730), determinant 2443, and the two requested kernel directions. This is a witness, not its height optimum. The norm difference separates obstruction by incompatible branches from the earlier index-two obstruction in a single common branch.
