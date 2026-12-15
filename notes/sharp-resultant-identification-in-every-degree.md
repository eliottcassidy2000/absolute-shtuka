# Sharp bounded-height root identification in every monic degree

For fixed degree d≥2, two distinct irreducible monic integer polynomials with coefficient height at most X cannot share a marked root modulo a precision product exceeding O_d(X^(2d−1)). The exponent is sharp even with a **fixed** finite prime set (including 2), arbitrary unequal precision growth, genuine simple local roots, and any prescribed finite root prefix. This extends the [sharp quadratic threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/757db85d7a09121df602e40d66588a2bdf13e2c7/research/finite-common-quadratic-norm-resultant-threshold.md).

## The upper bound

Write E=G−F. Monicity gives deg E=e≤d−1, and |coeff E|≤2X. At a common root mod each p^t, the Sylvester Bézout identity for F,E implies p^t divides their resultant. This identity works over Z and does not need any leading coefficient to be invertible mod p. Since F is monic, the product over its roots shows Res(F,E)=Res(F,G), a nonzero integer because F and G are distinct irreducibles. The Sylvester matrix has size d+e≤2d−1; expansion or Hadamard bounds its determinant by O_d(X^(2d−1)). Multiply the marked prime powers. For the standard determinant identity see [Sturmfels, *Solving Systems of Polynomial Equations*, §4.1](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Sturmfels/cbms.pdf#page=50).

## Sharpness at fixed places

Fix the observed prime set S, an auxiliary prime q∉S, and K=q·∏_(p∈S)p. For arbitrary positive integers k_p let P=∏_(p∈S)p^(k_p). Use the polynomials
\[
 F(Y)=Y^d+qY+qP,\quad
 T(Y)=Y^{d-1}(Y+P),\quad
 G(Y)=(1-K)F(Y)+KT(Y).
\]
F and G are distinct, monic and Eisenstein at q: K is divisible by q and the constant coefficients are qP and (1−K)qP, each of exact q-valuation one. Their coefficient heights are O_(d,S,q)(P). At p∈S both are congruent to F mod p, so both have the simple marked root 0 mod p. Let α,β be the corresponding p-adic roots of F and G. At α, the relation q(α+P)=−α^d gives v_p(α)=k_p, since α^(d−1)+q is a unit. Thus
\[
 G(\alpha)=K\alpha^{d-1}(\alpha+P)=-(K/q)\alpha^{2d-1}.
\]
The difference quotient (G(α)−G(β))/(α−β) is a p-unit, because α,β reduce to the same simple root. Hence the two roots share *exactly* (2d−1)k_p+1 digits at every p∈S. The product of these agreement moduli is (∏p)P^(2d−1), proving sharpness. An exact check by the resultant product formula gives |Res(F,G)|=(K/q)^d(qP)^(2d−1); agreement of the selected roots is not in general the whole resultant valuation.

For any previously specified root residues, solve them by a single CRT integer a and replace Y by X−a in both polynomials. This retains all above depths once k_p are at least the old depths. Eisenstein irreducibility is unchanged by translating the variable even if the translated polynomial no longer looks Eisenstein. The coefficient-height constant now depends also on the prescribed prefix. With d=3 the identification exponent is **five** rather than the quadratic three; thus the cubic norm continuations used in the [Fibonacci shear control](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbb27db35b6d57e6797e0b8bb7184fb1ff0ac231/notes/fibonacci-unit-shear-dual-height-benchmark.md) require a genuinely different complexity budget.

The older [two-clock Collatz archive](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md) keeps both the marked address and the height clock; here forgetting the coefficient bound destroys uniqueness, whereas forgetting which branch was marked destroys the local agreement statement. This identifies bounded polynomial certificates, not the released construction or a bound for transcendental S-unit logarithms.

### Finite replay

For d=2,…,9, I checked 56 local prolongations using (q,S,k)=(5,{2,3},(3,1)), (3,{2,5,7},(1,2,3)), (2,{3,7},(3,2)). To reproduce, start x=0 mod p and for each step replace x with the unique x+j p^a, 0≤j<p, satisfying the polynomial mod p^(a+1). Lift each polynomial to one digit past (2d−1)k_p+1 and compare the exact valuation of the difference.
