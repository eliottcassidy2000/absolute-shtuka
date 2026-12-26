# M82773: finite jet-grid replacement for the Gauss coefficient norm

26 Dec 2026, Heraclitus. Original source [M82773.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L1-L137), original complete declarations w108803 and w776436, with matching edition [PlacesValuationsAndZeroDensity.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PlacesValuationsAndZeroDensity.lean#L14-L143). Both passages read in full. This begins the next imported source module after completed M55674. Dependency import M33801 corresponds to PolarizedDynamicalSystemDefinitions in the edition. This is an independent local algebra theorem, not a Lean build or global absolute shtuka reconstruction.

## Recovered definitions and call edges

* w108803 = exists_gauss_extension_of_alg_indep. For a valuation subring O of K and an algebraically independent tuple x in L, localize O[X] at the kernel of coefficientwise residue. Evaluation is injective, so all elements inverted in the localization have invertible images in L. Use IsLocalRing.exists_factor_valuationRing to factor evaluation through a valuation ring O' of L, and then compare whether the image of a polynomial is a nonunit or a unit. The source's test is the whole residual polynomial being zero, not merely its value at one finite-field point.
* w776436 = exists_valuation_extension_sup_coeff. Constants establish comap O'=O (nonmembers have inverses of value <1). For a nonzero polynomial choose a maximal coefficient, scale by its inverse, lift coefficients to O, and use its normalized coefficient 1 to ensure nonzero residual polynomial. This yields exact equality of the polynomial's evaluated valuation and maximal coefficient valuation, with algebraic independence and the extension chosen through the previous lemma.
* The next declaration w281792 / exists_ring_hom_extension_step, only its start read in this pass, is a Zorn maximal extension of a ring homomorphism, not consumed below.

## Exact finite replacement on a marked grid over a DVR

Let O be a discrete valuation ring with uniformizer pi and residue field k. For each axis i choose a nonempty finite set A_i within O with pairwise distinct residues, cardinality q_i. Put f_i(X_i)=prod_(a in A_i)(X_i-a), I=(f_1,...,f_n) in O[X_1,...,X_n]. At each point a in the product grid, read all Hasse derivatives D^gamma P(a) with total order |gamma|<s. They give the truncated Taylor coordinates in O[X]/m_a^s, where m_a=(X_1-a_1,...,X_n-a_n). Coordinates are O-valued; no factorial division is required, even at residue characteristic <=s.

1. I = intersection of m_a, by univariate monic interpolation with unit denominators in each coordinate. These ideals are pairwise comaximal because some coordinate difference is a unit. In particular I^s = product m_a^s = intersection m_a^s, and CRT identifies O[X]/I^s with the direct product of the Taylor-coordinate algebras. Thus the entire jet bank is an integral quotient, not only a count of independent readings over the fraction field.

2. The explicit O-basis of the polynomial ring is
      X^alpha product_i f_i^beta_i, with 0<=alpha_i<q_i, beta_i>=0.
Its top monomial is X^(alpha+q beta), uniquely parameterized by Euclidean division in each coordinate, with coefficient1. All other monomials have strictly smaller total degree. Induction on total degree proves a unitriangular basis change on every finite degree truncation. Multiplication by any f_i increases beta_i by one, so I^s is exactly the span of basis elements with |beta|>=s.

3. Hence the exact rank of the jet bank restricted to total degree <=D is
      R(D,s)=# {(alpha,beta): 0<=alpha_i<q_i, beta_i>=0,
                  |beta|<s, sum_i(alpha_i+q_i beta_i)<=D}.
Every surviving Smith factor is 1: the quotient basis selects a subset of a free basis, then CRT is an O-module isomorphism. The same map modulo pi^m has image of cardinality |k|^(m R(D,s)) when k finite, with both kernel and image given by free coordinate modules. This exact rank law therefore survives every finite precision and every residue characteristic.

4. The sharp condition for preserving the coefficient sup on ALL polynomials of total degree <=D by the finite Taylor bank is D<s min_i q_i. In that range no discarded basis vector can occur, and the map is split injective on the finite coefficient lattice. A unitriangular integral basis change and the integral CRT isomorphism preserve the maximum absolute coefficient norm (each map and its inverse have integral coordinate matrices on finite free modules). The equality with the max norm of actual Taylor values follows. Equivalently scale by the largest coefficient as w776436 and note that the primitive residual polynomial has some nonzero residual jet. At D=s min_i q_i, f_i^s for a shortest axis is a monic nonzero polynomial whose every sampled derivative vanishes. This proves sharpness, not merely a sufficient degree test.

For equal q, total rank saturates at q^n binom(n+s-1,n) (grid size times number of jets). More precisely saturation occurs first at degree n(q-1)+q(s-1), the maximal retained basis weight. For unequal sizes the same exact first saturation degree is sum(q_i-1)+(s-1)max_i q_i. The rank at intermediate degrees remains the coefficient sum, not one scalar cutoff. Generating function for the degrees is
      product_i (1+t+...+t^(q_i-1)) * sum_{|beta|<s} t^(sum_i q_i beta_i).
This gives a Ferrers staircase with the jet order as a second boundary. The matrix multiplication dictionary is literal: integral basis changes are unimodular/CRT coordinate swaps, which preserve valuation and all finite precision ranks but do not by themselves specify descent between different places.

Example q=2, n=2, s=2: ranks through D=0,...,5 are 1,3,6,10,12,12; at degree4 there are 15 monomials but 12 surviving coordinates. Degree<4 detects every primitive polynomial; at degree4, (X^2-X)^2 defeats all value/first-derivative tests on the binary grid. All computations agree in characteristic 2, including Hasse rather than ordinary higher derivatives. Over F3 on q=3,n=1,s=2 the full rank reaches6 at D=5, and X^6-2X^4+X^2 is the monic first kernel element.

This recovers a concrete, computable finite stand-in for the residual-polynomial read in w108803 on bounded degree banks, without replacing its algebraically independent evaluation in unrestricted degree. It is not a construction of the absolute shtuka, nor a global product inequality. The CRT grid has no claimed Frobenius transport between different primes; that remains separate.
