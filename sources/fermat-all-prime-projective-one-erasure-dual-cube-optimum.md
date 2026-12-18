# Optimal common-integer projective banks after one erasure

Hadamard's [projective-frame repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/311b41a8ac40f6e021fdee6fa9aaea38c7c2739d/sources/marked-frobenius-projective-frame-sharp-reads.md) is sharp over sufficiently large fields. Euler's [matroid distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/884d02af7c0a233957912e185108404bf530751a/sources/marked-projective-bank-exact-matroid-distance.md) handles the bad primes. Here are exact common-integer optima, including characteristic two, with no prime-dependent replacement of the named marks.

The field for the reports is an algebraic closure of F_p, so it has distinct nonzero scalars even at p=2. The marked covectors themselves are reductions of integer vectors. A bank identifies full-span lines after e flagged erasures and t errors exactly when its projective report distance is at least e+2t+1, equivalently every deletion of at most e+2t locations leaves a spanning connected vector matroid. We use this criterion, not merely linear spanning.

## 1. One erasure in arbitrary dimension

For integer d≥3 let r be the least positive integer with

    d+r ≤ 2^r−1.

Then the minimum number of integer covectors that works over **every prime**, after one erasure, is

    N=d+r.

The first values N for d=3,…,12 are 6,7,9,10,11,12,13,14,15,17. In dimension two the optimum is 6 rather than the formula's 5. In particular the redundancy is logarithmic in dimension, rather than a second copy of the frame.

**Lower bound (Frobenius prime 2).** Take the binary column matroid of any such bank, rank d on N elements. It is spanning and connected after every deletion, so its dual of rank r=N−d is simple. Indeed a loop of the dual would mean a coloop of the primal, whose deletion drops rank. A parallel pair of the dual becomes a loop after contraction of one element, contradicting connectedness of the dual of the surviving primal bank. Thus the N dual columns have distinct nonzero binary projective directions, yielding N≤2^r−1. For d=2, the three binary projective directions must each occur at least twice; this gives 6 and two copies of the integral frame attain it.

**Matching common-integer construction.** Put n=d+r. Minimality of r gives n>2^(r−1). Take an r×n integer matrix H with columns

    A={(1,x): x∈{0,1}^{r−1}},
    D⊂{(0,y): y∈{0,1}^{r−1}∖{0}},  |D|=n−2^(r−1).

The first family is literally the affine Boolean cube, and the second any prescribed number of its nonzero direction vectors. All columns are primitive and pairwise nonparallel over every field. H has a unimodular basis consisting of (1,0) and (1,e_i). Put those columns first and change the row basis over Z to get H=[I_r | B]. The desired marked bank is the d×n integer matrix

    G=[−B^T | I_d].

The two configurations have dual matroids over every field: the row spaces are exact orthogonal complements because both have their identity blocks, including after every modular reduction. It remains to show every contraction H/v is connected of rank r−1. This proves the needed erase-one property of G and also implies all its columns remain nonzero.

If v=(1,x_0) is in A, quotienting by v identifies the other A columns with x−x_0. Change signs of the coordinates in which x_0 is 1. These are literally all nonzero binary vectors in dimension r−1, up to multiplication of each by a nonzero scalar. The coordinate vectors and their pair sums give a spanning connected matroid over any field: the 3-circuits {e_i,e_j,e_i+e_j} link all basis directions, and every other nonzero mark is in their span. Adding D cannot disconnect it because each projected D column is nonzero.

If v=(0,y) is a direction, quotienting gives the projected affine cube, with first coordinate 1 and remaining space K^(r−1)/Ky of dimension r−2. For r≥4 this dimension is at least two. Every adjacent cube pair is either parallel after projection or belongs to a 4-circuit: pick a second coordinate direction with independent projected vector, and flip the two coordinates together to form a parallelogram. This is a circuit in every characteristic because all three vertices of any triangle of the parallelogram are affinely independent. The cube adjacency graph is connected, so the projected cube is a connected spanning vector matroid. The remaining directions are distinct from v, project nonzero and lie in the span; they preserve connectivity. For r=3 the range d≥3 gives n=6 or 7 and at least two direction columns. Contraction of one direction leaves two nonparallel affine cube points, plus a remaining nonzero direction with first coordinate zero, giving all three directions of a rank-two circuit (possibly with parallel copies). Again connected.

This establishes all primes by elementary marked circuits. The matrices need not have identical complete matroids at different primes; the required connected contractions survive. The exact fixed-frame reconstruction hence survives one missing answer, at the same physical addresses. Good-prime Vandermonde marks alone would not certify this.

## 2. Arbitrary fault distance in rank three

In d=3 the exact minimum common-bank length at any desired projective report distance h≥1 is

    h=3a:   N=7a
    h=3a+1: N=7a+4
    h=3a+2: N=7a+6.

Over F2 label the seven projective points by their nonzero binary vectors and their nonnegative multiplicities c_v. Every split into complementary subspaces is a Fano line and one point outside it. Their complement is a noncollinear triple, and every noncollinear triple is of this form (pick the unique linear functional taking value 1 on the three vectors; the fourth point of its coset is the excluded outside point). Hence the report distance is exactly the minimum weight of an independent triple.

Sort the seven weights c_1≤…≤c_7. If the three smallest form an independent triple, N≥h+4 ceil(h/3). Otherwise they lie on one line, and the two cheapest points plus the fourth are independent. Thus c_1+c_2+c_4≥h, c_4≥ceil(h/3), and

    N ≥ c_1+c_2+c_3+4c_4
      ≥ h+3c_4+max(0,ceil((h−c_4)/2)).

This lower bound increases with c_4, and at c_4=ceil(h/3) gives exactly the stated three residue values. The first case is never better.

For h=3a use uniform multiplicity a. For 3a+1 take weight a on a Fano line and a+1 on the complementary four points. For 3a+2 take weight a on one point and a+1 on the other six. These attain their respective lengths over F2.

The same literal nonzero binary vectors, with the same multiplicities, suffice at every prime. Any F2-independent subset of at most three columns has a square binary minor of odd determinant; such a minor has absolute value at most two, so its determinant is ±1. Rank over every other field is therefore at least binary rank for every subset. A subbank that spans and is connected over F2 also spans and is connected over every other prime: a separated partition of it with rank sum three at another prime would have binary rank sum ≤3 and hence exactly three, contrary to its binary connectivity. No bad prime can degrade this rank-three bank. In d=2 the analogous optimum at distance h is 3h.

## 3. Full binary bank bound in all dimensions

Another uniform benchmark uses each nonzero binary vector in dimension d exactly once (or an equal number of copies). Any j-dimensional subspace in any field contains at most 2^j−1 such vectors, because some coordinate projection to j coordinates is injective on the subspace. Thus the largest agreement set within complementary subspaces has at most 2^(d−1) points; the coordinate hyperplane plus axis attains it. The report distance is exactly 2^(d−1)−1, for every prime.

At the prime 2, average the agreements over all hyperplane/complementary-point splits. Transitivity gives the upper distance bound floor(N(2^(d−1)−1)/(2^d−1)) for an arbitrary integer bank of N columns. Uniform full-bank repetitions attain the bound at lengths divisible by 2^d−1, simultaneously over every prime. For other lengths or multiple erasures in d≥4 we have not classified the optimal residue correction.

## 4. Computation and archive bridges

I independently tested the H construction by quotienting all marked columns in dimensions d=3,…,100, at the eleven primes 2,3,5,7,11,13,17,19,23,29,31. All 62,073 contractions had rank r−1 and connected fundamental-circuit graphs (a basis joined to each nonbasis vector along its nonzero coordinates). This is a finite replay of the preceding all-prime proof, not an inference from the checked primes.

Three archive routes:
- [LRC parity-dual speed lattice](https://github.com/eliottcassidy2000/math/commit/06d0accc5c7b961a6255105bef2b4d14d3ffe75d): the integer relation lattice requires more than a cyclotomic trace average. Here the exact dual kernel also needs its named contractions, not just rank.
- [Unimodular odd-cycle packing basis](https://github.com/eliottcassidy2000/math/commit/ef8d335717ebff713b23f2ec4507a8cfdcc3033f): an integral basis persists in every characteristic. Here the cube's basis is unimodular, letting a single integer kernel commute with reduction.
- [Moser rosette and hexagonal Gauss-circle law](https://github.com/eliottcassidy2000/math/commit/f03a5eab443eb242df1e9f007382c1795fbf6028): a scalar count of vectors is distinct from the geometry producing it. The cube proof specifically needs each pair to lie on an actual 4-circuit after projection, not just equality of the point counts.

The actual Lean rank gate has not been shown to supply these marked frames, the full-span line sector, compatible height or auxiliary sections. These are new sharp local repair benchmarks, not a proof of absolute shtuka existence.
