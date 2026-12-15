# The Project 11 filtration associator is an exact triple defect

**Scope.** A proved analysis of the actual binary operation on the finite-dimensional subspace-lattice specialization of the source. It is not a new Lean theorem, a claim that the released proof uses associativity, or a reconstruction of absolute shtuka.

## Exact source edge

The new [filtration-operations reading chapter](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/d9c7d2b9141067d372fb4c5f52c47ebe68e6afc6/RationalAbc/LocalEstimate/FiltrationOperations.lean) explicitly does not use arbitrary associativity. The [original M79233, lines 14–24](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M79233.lean#L14-L24) characterizes the unnamed operation: it is the least filtration whose step at a+b contains the meet of the two input steps. [M99878, lines 19–30](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M99878.lean#L19-L30) identifies this operation with the cone box sum (twice the midpoint). [M68411, lines 36–44](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M68411.lean#L36-L44) is a second check: squared distance is the integral of the squared step-weight difference under the joint measure. These statements are from the MIT [released source archives](https://math.mit.edu/~drew/alpoge-anon-claude/index.html), not deductions from their renamed markdown.

## The three indicators

Let V be finite dimensional over any field, with subspace-lattice valuation dim. Let F_A be the flag assigning grade 1 to A and grade 0 to V/A. For A,B,C, put
\[
S=A+B+C,\quad I=A\cap B\cap C,\quad
D=(A\cap B)+(B\cap C)+(C\cap A).
\]
By the source step characterization, \(F_A\boxplus F_B\) has grade-1 subspace \(A+B\) and grade-2 subspace \(A\cap B\). Iterating, the flag with A added last has superlevel subspaces S at grade 1, \(R_A=(B\cap C)+(A\cap(B+C))\) at grade 2, and I at grade 3. The other two bracketings have \(R_B,R_C\) in the middle. The minimum *direct ternary* flag dominating all three-way meet constraints has S,D,I on those levels, not generally S,\(R_A\),I. This follows by taking the joins of the one-, two-, and three-input intersections.

The exact defect is
\[
\delta=\dim A+\dim B+\dim C-\dim S
  -\dim(A\cap B)-\dim(B\cap C)-\dim(C\cap A)+\dim I.
\]
Each \(R_A/D\), \(R_B/D\), \(R_C/D\) has dimension \(\delta\). For example,
\(\dim R_A=\dim(B\cap C)+\dim(A\cap(B+C))-\dim I\), while \(\dim D=\sum\dim(\text{pair intersection})-2\dim I\): the pair intersections modulo I are independent, since a vector of \(A\cap B\) in the sum of the other two is also in C. Subtract these formulas.

In S/D the images \(\bar A,\bar B,\bar C\) are pairwise disjoint. For example \(A+D=A+(B\cap C)\) and \(B+D=B+(A\cap C)\). A point in both can be written \(a+b_c=b+a_c\); then \(a-a_c=b-b_c\in A\cap B\) proves its membership in D. Since \(D\subseteq B+C\), the image \(R_A/D\) is exactly \(\bar A\cap(\bar B+\bar C)\). These three defect spaces are therefore pairwise disjoint. If \(a=b+c\) with \(a\) in the first defect space, the two terms belong to the second and third defect spaces. Consequently the sum of any two defect spaces is the same space, denoted \(W/D\), of dimension \(2\delta\). Equivalently \(W=R_A+R_B=R_B+R_C=R_C+R_A\).

**Consequences.**
- Associativity on this triple is equivalent to \(\delta=0\).
- The three pairwise squared filtration distances are \(2\delta\). For a pair of flags, choose a basis adapted to I,D, the direct sum of its two defect spaces in W/D, then S and V. On the two defect blocks, grades 1 and 2 are interchanged. Everything else agrees. In this basis the finite joint measure counts one pair of grades per vector, giving the distance from M68411.
- Every pair has the **same midpoint**: use S at level 1, W at level 3/2, D at level 2, and I at level 3. Equal-weight rank on each defect block becomes 3/2, independent of the chosen pair. Its distance from each bracketing is \(\sqrt{\delta/2}\), which is also the sharp enclosing radius by the triangle inequality. By the Hadamard midpoint inequality applied to all three pairs, it is the unique equal-weight squared-distance barycenter. The direct ternary flag instead lies distance \(\sqrt{\delta}\) from each bracketed flag.
- \(0\le\delta\le\lfloor(\dim S-\dim D)/2\rfloor\). Every value through \(\lfloor\dim V/2\rfloor\) occurs, by taking that many disjoint two-dimensional blocks with three distinct lines per block; over \(\mathbb F_2\) these are the three lines in the plane. Even the smallest such example has identical grade dimensions for all three choices but distinct grade-2 carriers and distance \(\sqrt2\).

## Stress test using actual Dujella place reductions

On the [first Connell–Dujella curve](https://web.math.pmf.unizg.hr/~duje/tors/z2z8.html), use the five marked generators in order P1,P2,P3,T2,T8, with T2 and T8 as in the [exact source fixture](https://github.com/eliottcassidy2000/math/blob/ea90333ceea9824d56d591df872ee31248a3bce7/research/heraclitus_abelian_torsion_tournament_sharp_translation_defect_20261215.md). For a good odd place p let K_p be the kernel of the map from the five binary marks to E(F_p)/2E(F_p). Integer mask i denotes the vector of its five bits, least significant first. On the [equal-count 53/59/73 bank](https://github.com/eliottcassidy2000/math/blob/b1b9eb242604259fdbe4357f010639464f41d827/research/dujella-marked-place-bank-higher-power-lift-and-graded-repair.md), direct finite group addition and doubling give:
- bases \(K_{53}=(4,8,16)\), \(K_{59}=(7,10,18)\), \(K_{73}=(6,8,17)\);
- \(D=\langle7,8,16\rangle\);
- the distinct grade-2 carriers \(D+\langle1\rangle\), \(D+\langle2\rangle\), \(D+\langle3\rangle\), respectively, as the last-added place is 53, 59, or 73.

Thus \(\delta=1\), squared distance 2, and midpoint W is \(D+\langle1,2\rangle\). The signed slot basis in the previous repair note swaps T8 and T2; the mask order here is explicitly T2 then T8. This is a nonassociativity test on the **cone sums of indicator filtrations of the individual kernels**. The actual arithmetic bank's common kernel is their intersection, which is associative. This neither changes its graded fault budget nor asserts a common global filtration from the released construction.

[Exact replay](https://github.com/eliottcassidy2000/math/blob/eff4e170a747a70bda4b0a12bb2a6ede5bda5fad/04-computation/heraclitus_project11_filtration_associator_and_dujella_place_replay.js): 304,992 ordered binary subspace triples in dimensions 1–4, using four-corner dimension differences for the joint measure; all formulas pass. The 46 good odd primes below 250 give 15,180 place triples with δ counts (7,692, 7,015, 473) at δ=(0,1,2); a first δ=2 case is 11,13,137. These are finite verified model observations, not prime asymptotics.
