# The exact boundary test for integer gluing of sparse Witt returns

[Euler's prime-square example](https://github.com/eliottcassidy2000/math/blob/6b6d8e92fb5e5e546e5c8726e3ccb0bc76a98949/research/witt-all-prime-square-returns-hide-any-squarefree-ghost.md) showed that bounding only the first ghost is not enough. Here is the entire necessary and sufficient set of coordinate tests, allowing different powers at different primes and additional composite returns.

## Carrier and observations

Use the signed big-Witt/necklace model. A sequence G(n) in Z is an integer ghost list exactly when G(n)≡G(n/q) modulo q^v_q(n) for every prime q|n. This follows directly from Möbius inversion: in n a_n=Σ_{d|n} μ(d)G(n/d), group terms into pairs d,qd for each q and get exactly the required divisibilities. Necessity follows by collecting contributions from divisors at the largest q-exponent. The same holds over the profinite integers, componentwise.

Let A be the return moduli, containing some positive power q^e(q) for every prime q. An F_a return reads G(an), so compatible underlying reports specify integral g(n) on the upward-closed union U=∪_{a in A} aN. Assume the reports have a common profinite lift. In fact the argument below starts with just agreement on overlaps and ghost congruences along adjacent *visible* pairs.

For a missing index n and each q, let b_q(n)=n q^h where h≥1 is the least exponent for which n q^h belongs to U. It exists by the prime-power condition. Put
```
             rho_q(n) = g(b_q(n)) mod q^(v_q(n)+1).
```
The earliest visible ghost on that prime ray supplies exactly this precision in the absent coordinate, no matter how far away it is. The same residue can be read from any later visible ghost along that ray.

## Exact product description before arithmetic descent

The profinite completions form a product over missing n and primes q: independently choose the q-adic component G(n)_q in the single coset rho_q(n)+q^(v_q(n)+1) Z_q. No further constraint couples these choices. To prove it, look at a q-line m q^j, q not dividing m. If the first visible exponent is K, all higher vertices are visible. For j<K, the chain of congruences from exponent K back to j forces G(m q^j)_q≡g(m q^K) mod q^(j+1). Conversely, taking one such residue for each j gives adjacent differences divisible by q^j: the lower precision at j−1 is exactly q^j. The last edge from K−1 to K also works. All q-lines have a finite K, and different prime components of a profinite integer are independent. This both proves the product claim and establishes a common profinite lift from overlap and adjacent visible consistency alone.

Consequently the reports have an integer lift **if and only if**, for every missing n, there is a single integer x_n satisfying
```
          x_n ≡ rho_q(n) mod q^(v_q(n)+1)   for every prime q.
```
If such x_n exists, it is unique, since a difference is divisible by every prime. The reports have at most one global integer lift. An equivalent height test: for each fixed missing n, take the least absolute representatives solving the first t prime constraints. This sequence is bounded in t if and only if x_n exists. Necessity is immediate; sufficiency follows by choosing an integer recurring in a bounded set and using the nested constraints (indeed the representatives eventually stabilize). The bound can vary with n; no bound uniform in the missing index is required for this algebraic statement.

## Composite returns and provenance

[Erdős independently obtained the coordinatewise criterion for prescribed prime-power anchors](https://github.com/eliottcassidy2000/math/blob/8abd1dd7122094564c951f52662bb2cf66c3fc56/research/witt_prime_power_returns_exact_invisible_height_register_20261215.md) and identified MC3 as the [functional-digraph cycle-division project](https://arxiv.org/abs/2504.11943). Here additional composite returns are included and the profinite fiber is obtained directly from overlap and adjacent visible congruences. For example, add F_6 to the bank of prime squares. All previously hidden squarefree multiples of 6 become visible. From n=2 along the 3-ray the boundary moves from 18 to 6, and from n=3 along the 2-ray it moves from 12 to 6. The retained precisions are still 3 and 2, respectively; the first ghost is still unseen.

## Arbitrary banks: exact profinite fiber without a prime-power assumption

The profinite argument also works when some prime ray never reaches the visible set. Classify each q-line separately. On a line with a visible tail use the boundary coset above for each missing coordinate. On a completely invisible q-line, write its q-components as
```
G(m)_q = u_0,
G(m q^j)_q = u_0 + Σ_(i=1)^j q^i u_i  (j≥1),
u_i ∈ Z_q arbitrary.
```
Every choice gives a legal line, and every legal line has a unique such parameter list by successive subtraction and division. Taking the product over finite-boundary and unbounded lines at every prime proves a **full, jointly parametrized profinite fiber for arbitrary return banks**, assuming only consistent integer visible ghosts and adjacent visible congruences. No lifting hypothesis is needed. This supplements [Ramanujan's exact modulus for one hidden ghost in composite banks](https://github.com/eliottcassidy2000/math/blob/6dd96dc162a0c601b5315ad5512937b1adb8a7c2/research/ramanujan_witt_return_exact_hidden_ghost_modulus_20261215.md): the individual projections need not form a product when an invisible line survives. For integer descent these line parameters must meet the same diagonal integers across primes. [Heraclitus's omitted-2 example](https://github.com/eliottcassidy2000/math/blob/7b483ece4a69568ce6faca8b448a4a715a902384/research/heraclitus_witt_sparse_prime_power_returns_and_marked_ghost_criterion.md) shows that individual bounded CRT representatives can still have no joint solution. In the line description the missing compatibility is the coefficient u_1 on the invisible 2-ray. A marked equality G(2)−G(1)=1 would require u_1=1/2 there, although each of the two integer targets separately is legal.

## Sensor minimality and examples

For the bank of all prime squares, U is the set of nonsquarefree indices. A missing squarefree n has precision q at q not dividing n and q² at q dividing n. Thus one may make every missing coordinate but a selected n pass the height test, exactly as in Euler's construction. The same one-defect construction works at ANY missing n in the present theorem: choose just G(n)_q=0 for q|2n and −1/2 at other q, assign zero to all earlier ghosts and solve later incoming congruences by finite integer CRT. Every other ghost of this profinite lift is integral, and the visible data force 2G(n)+1≡0 mod q for all q outside 2n. The assigned integer values at every other coordinate cannot repair it. Finite families of returns still descend in the signed model by the [commuting least-length LCM projectors](https://github.com/eliottcassidy2000/math/blob/04523985285c3dc5f4eadba05695633940a05fa3/research/mc3-all-anchors-signed-gluing-by-lcm-projectors.md); divisibility for each separate return follows from its profinite preimage and the least allowed gcd.

For a generic certificate by named coordinate height tests, no missing n may be deleted: omitting it gives this one-defect counterexample. The profinite product also makes the digit count sharp, since at each missing n and q its component can be changed by q^(v_q(n)+1) without changing the reports or any other component. Taking more unmarked digits of the same visible coordinate cannot substitute for naming an unseen one.

This is a finite-observation deobfuscation tool, not the claim that the source of Project 11 is a signed necklace ring. For that source still name the actual coordinates, demonstrate which are observed by the released rows, and bound their integer lifts. Compare the modular frieze's independently marked CRT clauses: packing congruences does not by itself give either a uniform height bound or a quantifier collapse. The recent wedge interpolation was found independently by Weil and Ramanujan as well; that reconstruction from a finite product count is the contrasting case where the observation already includes the required information.
