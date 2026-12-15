# One quadratic norm for uneven prime jets

This extends the [same-jet reduced-basis construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e1ecb69beb88517eb0b21290f85409cde881fd7/notes/same-jet-opposite-height-tails.md) to arbitrary finite sets of primes with independently advancing depths. Compare [the distinct cubic rank-three Fibonacci benchmark](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbb27db35b6d57e6797e0b8bb7184fb1ff0ac231/notes/fibonacci-unit-shear-dual-height-benchmark.md). Here the object is a rank-two integer lattice and the same polynomial norm, not a different norm at each prime.

Let S be a nonempty finite set of primes, P=∏_{p∈S}p. At each p prescribe a slope modulo p^{n_p}; let a be a common CRT representative and D=∏p^{n_p}. Write L={(x,y):x+ay=0 mod D}, λ for its Euclidean shortest nonzero length. **One quadratic number c, with a choice of embedding into Q_p at each p, extends the given marked jets. For every simultaneous or uneven refinement t_p≥n_p**, the common kernel of x+c_py=0 mod p^{t_p} has shortest length at least

`λ √(∏p^(t_p−n_p)) / (2√(P+2)).`

Its index in L is exactly E=∏p^(t_p−n_p). Hence a single family of lifts has worst Euclidean height O_S(√(DE)·√D/λ) at **all** these refinements.

Proof. Let α solve X²−X+P in K=Q(α), a quadratic field since the discriminant is negative. At every p∈S the polynomial has simple roots 0 and 1 mod p. This choice of two branches will normalize an old chart vector without replacing the global norm.

In a Gauss-reduced basis A,B of L write e=(D,0), f=(-a,1) in integer coordinates. Since e,f form a basis, e has primitive coordinates (u,v). Put ψ(s,r)=s+αr in K. At any p, at least one of u and u+v is nonzero mod p. Choose the corresponding embedding, so ψ_p(e) is a unit. Set c=a+D ψ(f)/ψ(e) **in K**, prior to any local evaluation. The ratio is irrational by independence of e,f. In the chosen embedding, (x+c_py)/D=ψ_p(x,y)/ψ_p(e) on L, and c_p has the prescribed residue. Every vector in the stronger common kernel lies in L; its ψ value is divisible by p^{t_p−n_p} in the chosen embedding, and its conjugate is integral there. Thus the one nonzero integer N_K/Q(ψ) is divisible by E. Bound it above by (P+2)max(|s|,|r|)²≤4(P+2)|sA+rB|²/λ², exactly as in the one-prime proof. Surjectivity of x alone modulo DE gives the asserted index. The rank-two covering-radius comparison applies to DE and the displayed systole.

**Checks.** 6,399 cases across the pairs (2,3), (2,5), (3,5): each n_p and each t_p−n_p in 0..2, all a mod D, with integer Hensel lifting, CRT and Gauss reduction. Also 57,591 coordinate checks on (s,r)∈[−1,1]² for agreement of the two kernel descriptions.

**What was retained.** The old CRT common frame, the root mark at each place, and one global integer norm. Choosing local root marks independently does not mean choosing independent global norm forms. The hypothesis of an actually supplied norm on the physical generator is still missing: this builds a synthetic completion, not a construction of the fixed Fibonacci shear, a Frobenius modification, or a shtuka.
