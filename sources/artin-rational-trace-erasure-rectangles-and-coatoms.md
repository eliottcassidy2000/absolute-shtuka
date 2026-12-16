# Rational Frobenius erasures: exact rectangles and coatom rigidity

Extend the [rational prime-chain theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d89de2c39f4f663a202c66b090b0ee7ca73a10ee/sources/artin-rational-prime-chain-erasure-exact-rank.md) to several primes. These are local rational cyclic factors; the trace at the full order records trusted rank. For m=∏p^J, let V_e denote one rational cyclotomic constituent of order e.

## Rectangular erasures

Erase exactly the traces whose prime-exponent tuple belongs to a Cartesian product ∏E_p, where each E_p is nonempty and the full-order tuple is not erased. For each maximal consecutive run [a,b] of E_p, give it cost
```
2(p−1)p^a   if b<J;
p^a         if b=J.
```
Write μ_p for the cheapest run cost on that axis. Then the **first ambiguous common rank is (∏μ_p)/2**. For example at m=36 erase exponents {0,1} on the 2-axis times {1,2} on the 3-axis: that erases 3,6,9,18. The costs are 2 and 3, so the first ambiguous rank is **3**, realized by V₁+V₃ and V₂+V₆.

### The vector-valued norm argument

The CRT trace matrix is the tensor product of the prime-axis matrices. On one axis the coefficient vector z_i has trace
```
A_t = sum_(i≤t) φ(p^i) z_i − p^t z_(t+1),     z_(J+1)=0.
```
Indeed the trace of V_(p^i) at p^t is φ(p^i) for i≤t, is −p^t for i=t+1, and zero otherwise. The one-axis trace matrix is invertible over Q: in the permutation-cycle basis, related by an integral unitriangular divisor sum, the trace matrix is triangular with diagonal p^i. For an array whose traces vanish off the rectangle, fixing any exponent on a retained row in one axis makes the entire transformed row vanish. Invertibility in the other axes shows the original slices satisfy that same one-axis constraint coefficientwise.

We need the following strengthened one-axis inequality: the z_i may lie in any free abelian group L with a norm, and if the least nonzero norm is λ, then the least nonzero weighted norm ∑φ(p^i)||z_i|| is μ_p λ. The usual scalar lower bound transfers as follows. Let a be the first nonzero trace and t the next retained exponent, if one exists. All coefficients through a are the same vector Z. If no t exists, a nonzero Z already costs p^a λ, and otherwise the nonzero z_(a+1) costs at least that much. If t exists and z_(t+1)≠0, then the sum through t equals p^t z_(t+1), and the triangle inequality plus this next vector costs at least p^(t+1) λ ≥ 2(p−1)p^a λ. If z_(t+1)=0 the sum through t is zero. When Z is nonzero, the contribution p^a Z must be divisible in L by (p−1)p^a, since every later weight is. Thus Z costs at least (p−1)p^a λ in that prefix and the rest must pay at least the same for cancellation. When Z is zero the first nonzero later coordinate already costs at least (p−1)p^a λ and likewise requires cancellation. Moving the first nonzero trace back to the start of its erased run can only lower the bound.

For a terminal run, coefficients one through a and zero thereafter attain p^a λ after multiplying by a shortest vector of L. For a closed run, take p−1 through a, −1 at a+1, and zero thereafter. This attains 2(p−1)p^a λ and its only nonzero trace occurs at a. Apply the vector inequality inductively, taking L to be the integral kernel for the rectangle on the remaining axes and the norm to be its dimension-weighted ℓ¹. The shortest norm multiplies on each axis, and tensoring the displayed witnesses attains it. Trusted rank means the positive and negative parts of the signed cyclotomic array have the same rank, giving the factor 1/2.

## Erasing coatoms: the permutation multiway tie disappears over Q

Now erase the maximal proper divisors m/p for distinct primes p in S, and no other traces. For rational factors, the first ambiguous rank is **m(1−1/p_min)**, where p_min is the smallest prime in S. At that rank exactly one unordered pair collides. This contrasts with the [permutation-factor k+1-way coatom collision](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md).

To prove it, express a signed rational trade integrally in the cycle basis C_e=∑_(d|e)V_d. Divisor inversion confines the nonzero cycle coefficients to these coatoms and m. The trusted rank and CRT force the coefficient at m/p to be divisible by p, so every trade is ∑_(p∈S) a_p(p C_(m/p)−C_m), with integral a_p. Weight each rational divisor e with probability φ(e)/m. Its events B_p=[e|m/p] are independent with probabilities 1/p. In that measure the signed coefficient norm is
```
m E | sum_p a_p (p B_p − 1) |.
```
Each summand has mean zero. Conditioning on any one summand and using convexity gives a lower bound 2m |a_p|(1−1/p). A unit trade at the smallest prime attains it. Every other nonzero prime or larger coefficient forces a strictly greater norm, so there is only one signed trade up to overall sign at the minimum and no common padding. At m=6, erasing 2 and 3 gives V₁+V₃ versus V₂+V₆ at rank 3; the permutation interface gives a three-way tie at rank 6 instead.

I additionally enumerated rational factors through the first ambiguous ranks for the two examples above and the known m=12, E={2,4} example; the first ranks are 3, 3 and 4. Neither result asserts reconstruction for nonrational characters, identifies a global shtuka or proves a global height estimate.
