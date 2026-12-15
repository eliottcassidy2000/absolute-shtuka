# Proper norms plus a Frobenius ratio: exact shallow ambiguity

This extends the [deep cyclotomic Smith computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e82c36e4a918cae627045e18eff4de46df00a908/sources/hardy-witt-primitive-norm-kernel-cyclotomic-transport-smith.md) and the [shallow joint norm gluing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90e52d8e5c9121c385f7969db0a84add37fa9751/research/heraclitus_witt_joint_norm_divisor_marginals_exact_fibers_20261215.md). It needs no logarithm, imposes no power constraint, and is valid at every finite uniformizer precision.

Let L/F be unramified cyclic of degree h≥2 with generator σ, fixed intermediate fields F_d of degree d, and fix precision π^k. Measure all maximal-proper norms N_(L/F_(h/ℓ)) for primes ℓ|h, plus the ratio σ^a(u)/u. Put g=gcd(h,a), and let D be the set of primes ℓ|h with v_ℓ(g)<v_ℓ(h). Then the ambiguity group consists exactly of the units v of F_g modulo π^k satisfying
* v^ℓ=1 for ℓ∈D;
* N_(F_g/F_(g/ℓ))(v)=1 for ℓ|h outside D.

In particular if D contains two different primes the values determine the original unit exactly at the measured precision. For a one-step ratio this applies to **every h with at least two prime factors**. It holds at the residue digit and all shallow principal-unit digits, not just in the logarithmic range. Moreover on the common kernel of the proper norms the one-step ratio is then an automorphism, by injectivity on a finite group.

## Proof

Take the ratio of any two solutions. Equality of the Frobenius reads makes their quotient v fixed by σ^a and therefore a unit of F_g; fixed elements after truncation are precisely truncations of the unramified fixed ring. In the norm L→F_d, the conjugates of this v are the F_g/F_gcd(g,d) conjugates, each repeated h/lcm(g,d) times. At d=h/ℓ, if ℓ∈D then g divides d and the norm is v^ℓ. If ℓ∉D then gcd(g,d)=g/ℓ and lcm(g,d)=h, leaving exactly the lower norm written above. These conditions are also sufficient. Two relatively prime power relations kill a unit without division.

## Exact odd-p example at the first ambiguous prime

Suppose the base F is absolutely unramified at an odd residue characteristic p, of residue size q, and D={p}. For k=1 there is one ambiguous quotient (no residue p-torsion). At any k≥2 the condition v^p=1 forces v=1+p^(k−1)z mod p^k, by the elementary principal-unit valuation or logarithm. The lower norms are the residue traces on z∈F_(q^g). Each other maximal-proper prime cut in g imposes its trace kernel; the p-primary CRT factor of dimension p^v_p(g) is left unconstrained. By the integral normal-basis decomposition, the simultaneous kernel therefore has dimension
    p^v_p(g) ∏_(ℓ|g, ℓ≠p) φ(ℓ^v_ℓ(g))
    = φ(h)/φ(p^v_p(h/g))
over F_q. Thus the ambiguity count is exactly q to this power from digit two onward, matching the number of p-valued Smith factors in the deep transport calculation. In degree 30 at characteristic five, a=6 gives two ambiguous residue coordinates after the first digit; a=1 eliminates them at every digit. This does not add a scalar power-return constraint or an arithmetic height estimate.
