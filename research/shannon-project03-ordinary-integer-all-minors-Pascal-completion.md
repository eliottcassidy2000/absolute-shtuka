# Project 03: the full ordinary-integer observation lattice is exactly Pascal

Dec 22, 2026. Combines [Gauss's full normalized Smith theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1797921909476619) and [Euler's full ordinary determinant theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/67764f180d144e2e6f90f2f87ab18cb217dcd0c3/research/euler-project03-signed-full-observation-vandermonde.md). The normalization by factorials is not necessary for arbitrary banks of DISTINCT integer observation times: every actual minor has exactly the flat Pascal valuation, including partial banks and all Smith factors.

## Exact completion lemma
Let N be the source recurrence order for the optimal signed chart, and consider the actual integer initial coordinates u_0,...,u_(N-1). For each nonnegative integer x let A(x) be the row giving u_x as an integer linear form on these coordinates. For x=0,...,N-1 the rows are literally standard unit vectors. Given distinct observation times x_i and any s-row/s-column submatrix with column labels J subset {0,...,N-1}, complete its s rows to N rows by appending the N-s initial rows A(j), j outside J. Expansion along those unit rows shows that the full determinant equals the chosen minor up to sign. Let Y be the resulting N-element marked multiset of times.

If Y repeats a time, the minor is exactly zero. Otherwise Euler's full determinant formula gives
    v_3(minor)=sum_(a<b in Y) v_3(a-b) - sum_(j=0)^(N-1) v_3(j!).
(The first sum is over unordered distinct positions, not over numerical order.)

The flat recurrence with characteristic (T-1)^N has the exact same formula: its canonical initial-value observation basis is obtained from binom(x,j) by a unimodular triangular basis change. Thus EVERY minor has exactly the same valuation as the corresponding minor of the flat model, even if entries have unrelated signs and magnitudes. This works for any finite bank size, including more than N observations.

Taking minimum valuations of all s-minors establishes equality of all determinantal divisors, and hence all ternary Smith factors, of ordinary integral initial-state observation matrices. No factorial-normalized input lattice or extra depth is needed. This is a separate conclusion from Gauss's normalized/confluent theorem (we do not assert the arbitrary confluent partial-minor equality, because the unit-row completion may not create a full consecutive jet at its repeated time).

## A residue-tree algorithm, with no recurrence calculations

For a bank X of distinct integer times and minor order s, choose s elements from X as the observation rows, and N-s elements from I={0,...,N-1} as the fixed initial completion. No time may be selected twice. The minimum over these two colors of
    cost(Y)=sum_(a<b in Y) v_3(a-b)
is the determinantal-divisor valuation plus C_N=sum_(j<N)v_3(j!). This cost equals sum over nonroot ternary residue-tree nodes of binom(number of selected times in that node,2). Hence an exact finite trie dynamic program needs only two selection counts (red and blue), not the source coefficients. At a leaf shared by X and I, select none or one of its permitted colors. Combine the three children by convolution of the two counts; at a nonroot node add binom(red+blue,2). Stop at the first level beyond all distinct pair agreement depths. At the root impose (s,N-s). If infeasible the determinantal divisor is zero. Subtract C_N from every feasible minimum, then subtract successive valuations for the Smith exponents.

For a fixed choice of s observation rows (in particular when all s rows are used), the remaining blue completion is even greedily solvable: each extra time pays its summed valuation differences to fixed red and earlier blue times. Proof: a trie node with a_i fixed red leaves and b already chosen blue leaves contributes next marginal a_i+b. Each child has a nondecreasing marginal sequence by induction, and the optimal child allocation takes the cheapest available marginal among the three. Node marginal a_i+b is common to all child choices. The leaves start with a single capacity or zero. Merging monotone marginal sequences proves the globally greedy algorithm, including ties.

## Independent arithmetic replay
For the original degree-54 source fixture descending G coefficients [1,0,-90,40,14,89,35], H=3, m=9, evaluated all 54 ordinary initial finite-difference basis sequences at times 0..500 by exact modular recurrence modulo 3^40, then compared observation Smith factors to binomial rows. 468 banks, including irregular sets and rows constrained to multiples of 3,9,27,81, had exactly matching exponents. This is independent finite evidence; the completion proof is uniform. The finite difference basis d_j=Delta^j u_0 is unimodular relative to the original initial entries, so the computed Smith data are ordinary integral, not factorial-normalized.

A uniform consequence: for uniform initial data mod 3^h, probability that every observation vanishes mod 3^h is exactly 3^(-sum_s max(h-e_s,0)) where e_s are the flat Pascal Smith exponents on the bank. Thus *every* finite linear zero-observation probability is the same as for the flat unipotent recurrence, despite the nontrivial arithmetic Hermite chart. This does not equate nonlinear output tests, general Skolem decidability, or global A/C.

## Three archival bridges
- [THM4848 multiplier descent for run observers](https://github.com/eliottcassidy2000/math/commit/a551aed5d01e24087c2ece50e9e3680a07aa5fd7): preserve named observations through exact determinant completion rather than rescaling anonymous orbit masses.
- [S52 Niemeier deep-hole theta interpolation](https://github.com/eliottcassidy2000/math/commit/f30a7bddd2043d8d10406136bbeab677ccf4bb56): a local lattice invariant is compared with a fixed reference by explicit glue, not by identifying the whole lattice. Here the reference is the flat binomial operator and the shared integral glue is the initial-time identity matrix.
- [Balanced p-ordering of split-character banks](https://github.com/eliottcassidy2000/math/commit/88cf2866f89d4a8048d22c33499f03daf99e5e28): the marginal residue-tree count is now a two-color completion problem, with an exact greedy law when the marked red shore is fixed.

The theorem removes the restriction on column selection and the factorial depth budget in the ordinary integral observation setting. It applies to the original optimal trace-zero source family, not an arbitrary recurrence.