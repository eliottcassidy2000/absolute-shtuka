# A hidden Witt trace has an exact cycle-multiplication cost

## Source edge

The original Project 11 [M44118.lean, lines 242–274](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L274) separates three checks: `w649195` evaluates the translated expression by adding the image of the translation vector to its input; `w150186` composes two translations by adding their parameters; and `w111345` factors the substitution through coordinatewise truncated Witt vectors. The [reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged at this check. The result below is an independent **finite point-action** test of this precision interface, not a theorem asserted by the Lean source or a new recompilation. It adds a fiberwise count to the older [affine return clock](https://github.com/eliottcassidy2000/math/commit/b4b42b4ebfe25d071cccb006427c56be5c241ba0), whose base equation and period interpretation differ.

## Exact refinement above a named old cycle

On lane i let F_i(x)=σ_i(x)+a_i on W(F_(p^m_i)), where σ_i is Witt Frobenius. Keep depths k_i and refine to d_i≥k_i. Put v_i=v_p(Tr(a_i)) in the base Z_p, with v_i=∞ for trace zero. For a *specified* lower cycle C of length L, the number of upper points over C fixed by F^j is
```
 L p^[Σ_i (d_i−k_i) gcd(m_i,j)]
```
if L divides j and v_p(j/gcd(m_i,j))+v_i≥d_i on every lane; it is zero otherwise. The number of length-j upper cycles over C is exactly the Möbius inversion of these fixed-point numbers divided by j. In particular the shortest lift has length
```
 lcm(L,p^A),  A=max({0} ∪ { v_p(m_i)+d_i−v_i : v_i<d_i }).
```
All cycles of a given lower length have identical refinement counts, even at different addresses. The rule is faithful to unequal depths and extension degrees; averaging the trace valuations would not give the right cutoff.

**Proof.** Lift a finite-field normal basis generator to its Teichmüller representative. Its Frobenius conjugates provide an integral basis by reduction, simultaneously at every digit depth. In that basis Frobenius cycles coordinates. For the j-th iterate, the inhomogeneous term is a sum of j shifts of the coordinate vector of a_i. The permutation σ_i^j has g=gcd(m_i,j) cycles, each a residue class modulo g. Summing the inhomogeneous term around any one such cycle gives (j/g) times the sum of all coordinates of a_i, since the j shifts visit each of the g residue classes j/g times. The sum of the coordinates has the same p-adic valuation as the ring trace: the trace of the normal generator is a unit, since its conjugates form a basis modulo p and cannot sum to zero. The cycle sums must vanish modulo p^d_i, and this condition suffices by successively solving the cyclic difference equations. Their homogeneous solutions have one free coordinate on each cycle. These homogeneous solution sets reduce surjectively between precisions; hence if the upper system is solvable, **each** lower solution has p^[(d_i−k_i)g] lifts. Multiplying over lanes and over the L points gives the formula. Converting the vanishing conditions to divisibility and taking the smallest permitted multiple of L gives the asserted shortest length; every point counted at that length has exactly that period since no smaller admissible multiple exists.

At the first visible trace digit, a lower fixed point can jump by more than p. For p=2, m=6 and trace valuation 1, a fixed point modulo 2 has 64 lifts modulo 4. Above it there is one 4-cycle and five 12-cycles, and no 1- or 2-cycle. The factor four remembers the hidden 2 in the extension degree as well as the new trace digit. Direct coordinate-rotation enumeration checked 1,351,266 fixed-point identities over 208,281 specified old cycles for (p,k,m)=(2,1,2..6),(2,2,2..4),(3,1,2..3),(3,2,2),(5,1,2), at d=k+1 and all j dividing m p^d. These checks do not address compatible cross-prime transport or the unpublished global definition.
