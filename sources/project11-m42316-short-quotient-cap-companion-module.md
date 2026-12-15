# The exact marked cokernel when a Project 11 pivot has a short quotient cap

The original [M42316.w466492](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M42316.lean#L46-L68) is a field statement with a unit constant pivot. It constructs the first k quotient coefficients by division and takes the unseen tail to be zero, within homogeneous degree N−d. The [nonunit binomial comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c6b81d4ce841aea2d91db82f4648838bd31851a/sources/project11-m42316-nonunit-binomial-pivot-exact-marked-obstructions.md) computes named remainders when the quotient cap permits the entire truncation width. Here is the exact finite test for a **shorter** cap, and a perturbation for which the Smith losses stay fixed while the named acceptable targets change. This comparison does not add a short-cap assumption or a nonunit pivot to the released theorem.

## Strip the cap into a truncated companion image

Over any commutative ring R, let h be monic of degree d, deg F<G, and require deg Q<K≤G in hQ≡F mod y^G. Put A=R[y]/h, C multiplication by y on its named basis 1,y,…,y^(d−1), and A_<t the span of the first t basis elements. Set t=max(0,K+d−G), so t≤d. The exact test is

    deg F<K+d if K+d<G,    and    [F]_h ∈ C^G A_<t.

Indeed write hQ=F+y^G B. The degree restrictions force B=0 if K+d≤G, and otherwise deg B<t. Conversely that companion membership supplies B with sign chosen so F+y^G B is divisible by h. Monic division then gives a unique Q for each such B, of degree <K by construction. Thus the quotient ambiguity is exactly the kernel of C^G on A_<t, not the kernel of the whole truncated multiplication over R[y]/y^G.

In the pure binomial case h=p^a+y^d and R=Z/p^e, this has a simple rail reading. If a rail is unshortened, its condition is evaluation at −p^a modulo p^min(e,aL), as before. If shortened to m<L quotient coefficients in a target rail of length L, then coefficients of F in positions >m must vanish and F_{≤m}(−p^a) must vanish modulo the **full** p^e. When it passes the shortened rail has exactly one quotient: divide by the monic polynomial Z+p^a with no tail wrap. In particular, deleting one available quotient coefficient can strengthen a named residue condition even when the visible target already has zero at that high position.

## A near-binomial family with fixed losses but moving named directions

Take h=y^d+p^a+p^b u(y), deg u<d, b>a≥1, and R=Z/p^e. With G=qd+r, 0≤r<d, put U=−I−p^(b−a)u(C). It is a unit, commutes with C, and C^d=p^a U. Write the allowed columns on A_<t explicitly:
    
    C^G(y^j) = p^(qa) U^q y^(r+j)                      if j<d−r;
               p^((q+1)a) U^(q+1) y^(r+j−d)           otherwise.

The unscaled vectors are jointly independent modulo p, since U reduces to −I and the two index blocks are disjoint. Hence each of the first ℓ=min(t,d−r) columns has Smith depth qa and each remaining column depth (q+1)a, truncated at e. If feasible, the number of quotients is exactly
    
    p^(ℓ min(e,qa)+(t−ℓ)min(e,(q+1)a)).

The **image direction** still contains U^q and the wrapped U-columns; the exponents alone cannot recover it. At full width K=G this dependence disappears after reduction into the companion basis: im(C^G)=p^(qa) A_{≥r}+p^((q+1)a) A, because C^r has image A_{≥r}+p^a A. Here A_{≥r} means the span of y^r,…,y^(d−1). The named input reduction [F]_h can still depend on h.

For a short concrete separation take p=3, e=4, G=3, K=2 and F=3y. With h₀=3+y², Q=y works. With h₁=3+y²+9y there is no such short quotient: the constant equation forces q₀=0 mod 27, the linear equation then forces q₁=1 mod 27, and the quadratic coefficient q₀+9q₁ is 9 mod 27 instead of zero. Both companion tests have a single allowed column of Smith depth one, so the same abstract loss does not determine which target survives. If K=3, the corrected Q=y−3y² works for h₁. This is a direct targeted audit of the difference between local inversion and a joint cap.

The [MC3 ray criterion](https://github.com/eliottcassidy2000/math/blob/ee3aa91fc97a323e88fb06db71dfa9e4d2c7b590/research/nemenyi_mc3_prime_power_returns_exact_ghost_height_marks_20261215.md) is a different carrier. The analogy is that a named image condition carries more information than a list of losses. Here the next source question is whether a named Project 11 carry and its original capped remainder pass the same companion-image condition. The present theorem neither identifies that carry with a necklace coordinate nor derives a cross-prime height bound.

## A joint height certificate when the source inputs really are fixed over the integers

The original unit-pivot case has a concrete bound on **one shared coefficient packet**, under a hypothesis that must be checked rather than inferred from the field theorem. Let h(0)=a be a nonzero integer and assume h,F are the same integer polynomials before choosing p. Put B=max|f_j| and H=max_(i>0)|h_i|. For the source's zero-tail choice write q_j=[y^j](F/h), 0≤j<G. The normalized values
    
    b_j=a^(j+1)q_j
       = Σ_(u=0)^j (−1)^u a^(j−u) [y^j] F(h−a)^u

are integers of absolute value at most B(|a|+H)^j. Indeed there are at most binom(j,u) ways to distribute the exponent among the F term and the u positive-degree factors. Choosing each relevant f_j=B and each h_i=−H for a>0 attains this coefficient bound when enough degrees are available. A single denominator a^G works for the whole packet with each numerator bounded by B(|a|+H)^(G−1). At every characteristic not dividing a, reduction gives the same truncated division, because division by the constant term commutes with that reduction. The [M58801 powered-head substitution](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L14-L54) merely dilates exponents and retains those already fixed scalars.

This certifies simultaneous heights when h and F genuinely have a common integral choice. It cannot be applied by asserting that each prime has *some* admissible h and F, or by bounding them in separate local frames. Establishing a prime-independent numerator and pivot in the released application is separate from the formal truncation.
