# Binary extremal survivor codes and the exact intersection-carry continuation

2026-12-22. Extends [Neményi's pointwise hidden-factor count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e8c9a1857956ce75213719673c3916fbd68c05c/research/nemenyi-project03-higher-digit-exact-collision-count-and-two-level-tradeoff.md), Hardy and Parmenides's scalar three-slot collapse, and the earlier weighted depth separation. The general multi-row continuation depends on the actual linear survivor code, not its dimension alone. The theorem gives a strict simultaneous-precision obstruction at arbitrary k,d, even without prime weights.

Let C be a d by s integer matrix, binary input v, and S_k(C)={v:Cv=0 mod 2^k}. Put r=d(2^k-1). Assume s>=r and the pointwise minimum |S_k|=2^(s-r) is attained. Then:

1. S_k is a linear F2 code, of dimension m=s-r.
2. For all t>=1,
```
|S_(k+t)| >= 2^max(0,m-d(k+1)(2^t-1)).
```
In particular at the next digit the lower bound is 2^max(0,s-d(2^k+k)). For k>=2 this strictly exceeds the independently optimal count 2^max(0,s-d(2^(k+1)-1)) whenever s>d(2^k+k). Eg. for k=2,d=2,s=14, the independent mod8 optimum is one inclusive mask, but equality at mod4 forces at least four. This is a general bound, not asserted sharp for every bank (the scalar mod4 collapse is substantially stronger).

3. Fix the actual matrix mod 2^k and a basis of S_k. Next-digit optimization reduces exactly to a vector Boolean carry plus an arbitrary linear correction, not to reading m free subset slots in general.

## 1. Affine support at the footprint minimum

For binary Boolean polynomials, each digit ell of C v has degree <=2^ell (as in Neményi's Lucas generating-function proof). Hence the indicator f of S_k has degree <=r. A nonzero Boolean polynomial in s variables of degree <=r has weight >=2^(s-r). A short self-contained proof uses induction on degree: nonzero derivative in any direction has degree <=r-1 and weight at most twice the original; a constant is immediate.

At minimum weight, for every direction a for which the derivative is nonzero, the same inequalities force weight of the derivative exactly twice the weight of f. Thus S and S+a are disjoint unless identical. For a difference of two points of S they intersect and must be equal. Because 0 is in S, it follows S is a subgroup under addition; i.e. a linear code. This recovers the equality case without assuming a code structure in advance.

## 2. Higher carry degree and exact correction set

Let b_1,...,b_m be binary masks giving a basis of S. Write v(z)=xor_{j:z_j=1} b_j, and for a nonempty subset J of basis indices let b_J be the coordinatewise product (intersection) of those b_j. The exact integer multilinear expansion is
```
C v(z) = sum_{J nonempty} (-2)^(|J|-1) C b_J product_{j in J} z_j.
```
Every coefficient is divisible by 2^k, since every value on the Boolean cube of z is and integer Möbius inversion recovers the coefficients. Divide by 2^k to obtain each row polynomial P. The coefficient on a degree-q monomial is divisible by 2^max(0,q-1-k). In particular the first new bit is
```
F(z) = sum_{1<=|J|<=k+1} ((-2)^(|J|-1) C b_J/2^k mod 2) z_J.
```
The terms of degree >=2 are independent of the integral lift of C mod 2^k: changing C by 2^k D adds precisely D v(z) mod2, a freely chosen F2-linear map L(z) since the b_j are independent. Thus the exact best next survival number for this particular earlier bank is
```
min_{linear L} #{z : F(z)+L(z)=0}
=2^(-d) min_L sum_{lambda in F2^d} W_(lambda.F)(L^t lambda),
```
where W_g(u)=sum_z (-1)^(g(z)+u.z). For one row this is (2^m+min_u W_F(u))/2. The d Walsh indices must come from ONE L, so minimizing each lambda term separately is invalid. This is an exact local next-digit algorithm with an explicit marked obstruction.

For further digits ell>=0, the bit ell of P has degree <=(k+1)2^ell. Proof: reduce coefficients modulo 2^(ell+1) so nonnegative representatives can be used. The generating product for (1+T)^P has for each monomial z_J with coefficient a the factor 1+z_J((1+T)^a-1). Its nonconstant terms all have T-degree at least 2^max(0,|J|-1-k) (or the factor is 1). The ratio |J|/2^max(0,|J|-1-k) is at most k+1. So every term contributing to T^(2^ell) has total z-degree <=(k+1)2^ell. Lucas identifies that coefficient with bit ell. Reduction to Boolean multilinear form lowers degree. The simultaneous zero indicator for t additional bits on d rows therefore has degree <=d(k+1)(2^t-1), giving claim 2 by the same support bound.

Sharpness of the carry degree as a general divisible linear chart statement: take the binary simplex code of dimension k+1 with columns all nonzero linear forms, and row C=(1,...,1). On every nonzero z the integer weight is exactly 2^k, so the quotient's next bit is the indicator z!=0, of degree k+1. This example is the general restriction lemma, not a claim that this S arises as the full extremal survivor code of that one row.

## 3. When is the exact free-slot collapse valid?

There is a simple intrinsic criterion on any binary subspace S: the distinct nonzero coordinate linear forms on S must be independent. Equivalently, S admits a basis of masks with pairwise disjoint supports. In that case any integral linear row divisible by 2^k on S has a quotient that is an actual integer linear combination of the basis bits: merge identical coordinate forms into one named slot. Higher digits are then a fresh free subset-sum chart. This is what scalar three-slot collapse uses.

Conversely if the distinct coordinate forms are dependent, choose a minimal dependent set of distinct nonzero forms (at least three). In coordinates on their span the last is the XOR of the others. The row assigning coefficient 2^(k-1) to one occurrence of every form in this circuit and zero elsewhere is divisible by 2^k on S. But its quotient modulo 2 is nonlinear: restrict to two independent forms in the circuit with all other independent forms zero, giving half the sum of (x,y,x xor y), i.e. x OR y. Thus no linear change of parameter coordinates can make all such quotients into ordinary linear forms. This obstruction is about all possible rows on S, not an assertion that a particular minimum bank necessarily exhibits it. The next exact challenge is classify which subspaces arise from saturated multi-row banks; dimension alone is insufficient for an arbitrary subspace.

## 4. Checks and archival inputs

Verified the exact degree k+1 for simplex charts k=1..4. Random independent binary linear charts with s=3..14, parameter dimension1..6 and coefficients in [0,2^(k+3)) yielded 1,798 divisible charts, 5,394 checked digit degrees, zero failures. This replay checks the restriction lemma rather than the existence of extremizers.

- [March Paley dual-code dictionary](https://github.com/eliottcassidy2000/math/commit/1665f0a0223482552230e6504fca5e4376c93315): its [7,3,4] simplex code is literally the k=2 sharp cubic carry example, whose integer constant weight becomes a nonlinear residue indicator.
- [June Boolean-Möbius Delsarte hierarchy](https://github.com/eliottcassidy2000/math/commit/229b3bbe154ce1992a1f59babc79e80d977125a8): retain intersections and their actual signed coefficients rather than a support-size summary.
- [March tournament flip Markov spectrum](https://github.com/eliottcassidy2000/math/commit/ff1b389f6ff3ae8f73959ebc6c631bfbb01276ee): the Walsh labels are a complete binary observable, here used for the exact jointly linear correction budget rather than a mixing estimate.

The arithmetic interpretation is the hidden order-prime factors in the unramified digit chart. Neither this count bound nor the free-slot obstruction is a global Galois descent or Gilbreath proof.
