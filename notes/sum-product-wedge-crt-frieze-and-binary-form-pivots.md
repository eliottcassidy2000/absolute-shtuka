# The sum/product wedge: CRT labels, determinant diamonds, and the Project 11 pivot

## What the 1/8 wedge forgets

The [archived tiling wedge](https://github.com/eliottcassidy2000/math/blob/ef1a7a2c8c22b34715b4223cd6557103ca95cae8/05-knowledge/results/tiling_modular_atoms_20261003.md) reconstructs a modular multiplication table from sign and transpose marks. The [signed Fourier carrier](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/modular_fourier_zeckendorf_routes_20261003.md) distinguishes addition of inputs (multiplication of phases) from multiplication of inputs (substitution of frequencies). Now retain a specific sum S as well as the modular product P. For odd N the coordinates H=(x+y)/2 and W=(x−y)/2 obey W²=H²−P; at fixed H, global exchange sends W to −W. This is one marked slice, not a claim that the full sign/swap group fixes S and P.

Given one solution (a,b) mod N with a−b a unit, every solution with S=a+b, P=ab is
```
 x=b+(a−b)e,   y=S−x,   e²=e mod N.
```
Indeed (x−a)(x−b)=0 and division by the unit (a−b)² gives the equation. On each prime-power factor, e must be 0 or 1, since e and e−1 cannot both be divisible by the prime. CRT gives 2^ω(N) ordered solutions and 2^(ω(N)−1) unordered pairs. A different unordered lift gives a proper coprime split of N by gcd(x−a,N); a split gives the lift by prescribing opposite rails on its two sides. For example at N=15, sum 1/product 0 has pairs {0,1} and {6,10}; the second splits 15. Direct enumeration verified 76,926 unit-gap starting pairs at odd N≤103.

Thus **finding** another lift for the fixed case sum 1/product 0 is factoring-equivalent under polynomial-time Turing reductions on odd inputs: repeatedly split, stopping at primes and peeling exact perfect powers (an exact p^e block has no such nontrivial split). Conversely a factorization gives every CRT rail and a nontrivial one if available. This is not a hardness statement about deciding *whether* a nontrivial idempotent exists: primality and perfect-power tests handle that promise. No efficiency improvement over the [archive's separate verified rectangle-counting adapter](https://github.com/eliottcassidy2000/math/blob/32044be577877a567ebac7c2f984752c9dfa4ef7/05-knowledge/results/rectangular_counting_compiler_20261030/README.md) is claimed.

## A determinant-one patch, not a closed positive frieze

Over any ring the two determinant-one tests
```
 det [[x,1],[P−1,y]]=1,
 det [[1,x],[1,S−y+1]]=1
```
are exactly xy=P and x+y=S. Glue the two patches by the named x,y, not by forgetting which entry came from which cut. This is a local signed modular diamond dictionary; it does not construct a closed positive Conway–Coxeter frieze. Compare [the older frieze/chirotope discussion](https://github.com/eliottcassidy2000/math/blob/096df1601dbeb58f09e5453c0204d38eb822a64b/05-knowledge/results/twoanchor_reset2_friezes_20261007.md), which also distinguishes local minors from an honest global frieze.

## Certificates do not remove alternation

For the threshold question “does N have a prime factor ≤B?” the canonical sorted prime-power factorization certifies either answer, and is unique under a fixed encoding. Primality is deterministically checkable in polynomial time ([AKS](https://annals.math.princeton.edu/2004/160-2/p12), [erratum](https://annals.math.princeton.edu/2019/189-1/p06)), so this decision language lies in UP∩coUP and hence NP∩coNP. A polynomial-time decision algorithm for it would give factoring by binary searches and division. Its membership does not put it in P. If it were NP-hard even under polynomial-time Turing reductions, a certificate for the entire oracle transcript would put NP in coNP; this conditional observation is not a collapse proof.

A different operation is to quantify the determinant diamonds. A sum-one/product-zero pair gives a Boolean bit at each prime-power factor. Multiply for AND, subtract from 1 for NOT, and use x+y−xy for OR, all inside the idempotents. A quantified Boolean *circuit* with arithmetic output 1 and the same quantifier prefix, ranging over the idempotents of Z/N, has exactly its usual Boolean truth. Indeed CRT turns its predicate into the conjunction of identical copies on independent factor rails. For either ∃ or ∀ over a Cartesian product, an AND of independent local predicates becomes the AND of the locally quantified predicates; induct on the prefix. Evaluating the deterministic circuit introduces no extra alternation. For each fixed alternation level one can even use N=15 throughout, so this is an encoding of standard bounded alternation, not a reduction of it to factoring. This argument assumes componentwise Boolean negation inside the circuit; global ring inequality ≠0 is not that operation.

## Deobfuscation: the exact unit pivot in Project 11

[Original P.M42316, lines 46–68](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M42316.lean#L46-L68) divides by one nonzero field coefficient a repeatedly. The [reading edition's divide_mod_Y_pow](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/17f89a97999bea4d13365f1dacd4e4cc73d20b79/RationalAbc/Membership/BinaryForms.lean) gives the same pivot and charges the same degrees. Checked by comparing source and the stated recurrence, not by rebuilding Lean. Dehomogenizing X=1, the operation is exactly multiplication by the truncated inverse of h(y)=a+y s(y) modulo y^G. Over a commutative ring this particular step needs a **unit**, not merely a nonzero a: explicitly, h⁻¹=a⁻¹Σ_(j<G)(−y s/a)^j modulo y^G. Homogenize the quotient and divide the exact residual by Y^G; the cap D−δ≥G−1 suffices for a quotient of degree <G, assuming D≥δ,G.

For an auxiliary comparison over squarefree Z/N, let m_i be the lowest nonzero y-degree of h on prime rail i (∞ if h vanishes there). The exact existence test for this capped identity is: the target modulo y^G must vanish through degree min(m_i,G)−1 on every rail. Divide the remaining unit series on each rail and glue its quotient coefficients by CRT before homogenizing. The test follows because the ideal generated by h in the local truncated ring is precisely (y^min(m_i,G)). No such identification is inferred over a nonreduced prime-power coefficient ring. If a prospective nonzero pivot is a nonunit mod N, its gcd can reveal a proper factor; over the original characteristic-p field that prime-splitting issue is absent.

Finally [lines 111–end](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M42316.lean#L110-L144) exchange Y and X+Y by the involution (X,Y)↦(−X,X+Y), fixing Y(X+Y). This is an exact local analogy with changing the wedge frame while keeping a product, not a common marked Witt carrier or an absolute shtuka. The separate questions are which pivots exist, which local quotients match the branch labels, and which fit the released height and degree budgets.
