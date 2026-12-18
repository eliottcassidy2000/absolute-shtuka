# All thresholds in the first Witt-tail window: exact three-sector count

This extends the [fixed-threshold first-tail calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee8024b46efd4ea8bc2de6cfc03d20d8ef27661f/sources/riemann-original-witt-simultaneous-first-tail-three-sector.md) to arbitrary thresholds in the original three simultaneous sectors, below total weight 2p. Assume p odd, Witt depth m≥1, 1≤e<p, and the separate original slot ceilings nonbinding on the chosen homogeneous degree n<2p. Let G_e be the desired raw t-order, the same in all three sectors for each e. Set

    a=max(0,max_e ceil(G_e/e)),
    b=max(0,max_e ceil((G_e−(e−1)p)/e)).

Then 0≤b≤a, and the exact dimension in degree n is

    max(0,n−3a+1) + max(0,2(n−p−a−2b+1) − (a−b)).

Negative thresholds impose no extra condition. This computes an actual three-sector slice of the original Lean intersection, not the full weighted certificate.

## Reduction

In degree n write the polynomial as H(X,Y)+X1 A(X,Y)+Y1 B(X,Y), with A,B of degree D=n−p, absent if D<0. In an adapted sector (U,V) the four coordinates have raw weights e,0,(e−1)p,0; their initial residues are algebraically independent, as in the [source valuation crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md). Thus the coefficient of U1 needs U-divisibility b, and those of 1,V1 need U-divisibility a. These hold for all listed exponents at once by taking maxima.

The identity and swap sectors say X^aY^a divides H, X^bY^a divides A, and X^aY^b divides B. In the shear sector put U=X+Y. Its inverse first-tail substitution is X1=U1−V1+C, Y1=V1 with C a homogeneous first Witt carry of degree p, written back in X,Y. The extra tests are U^b|A, U^a|(B−A), and U^a|(H+C A). This follows from the [original sector matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37).

## Tail count

The divisibility U^b|A forces U^b|B too. Factor (XYU)^b from A and B, set c=a−b, d=D−a−2b, and write the remaining A=Y^c A', B=X^c B' with A',B' of homogeneous degree d. The only remaining tail equation is X^c B'≡Y^c A' mod U^c. If d<0 there are no tails. Otherwise dehomogenize at Y=1 and set z=X. The map to K[z]/(z+1)^c has the monomial exponents

    {0,…,d} ∪ {c,…,c+d}.

Its rank is min(c, number of distinct exponents): the Taylor matrix in z+1 uses successive falling factorials on distinct exponents, whose ranges are <p because c+d=D−3b≤D<p. A square leading minor is a Vandermonde up to nonzero row and column scalings. Since the two intervals either are disjoint or fill {0,…,c+d}, the kernel dimension is max(0,2(d+1)−c), with the same result when c=0 or d<0.

## Why the Witt carry does not reduce that count

With tails fixed, H ranges over X^aY^a times homogeneous forms of degree n−2a. The map from this space to the shear jets mod U^a is onto whenever n≥3a−1, by dehomogenizing as before: z^a is a unit at z=−1, and polynomials of degree n−2a cover all jets of length a. In that case a choice of H can cancel every C A, and the space of choices has kernel dimension max(0,n−3a+1).

If n<3a−1, the tail space is already zero: D≤p−1 implies 2D+2≤n+1<3a, and hence 2(d+1)−c=2D+2−3a−3b<0. Thus no carry equation can reduce a nonzero tail contribution in this range either. This proves the formula.

For a=b=0 the full homogeneous space is recovered. For a=1,b=0 it gives max(0,n−2)+max(0,2(n−p)−1), the previous small-positive regime. As an intermediate example, p=7,n=13 with G_2=4 and no other positive threshold has a=2,b=0. It gives eight head dimensions and eight additional tail dimensions (16 total), after all three sectors. Binding separate slot cutoffs and later tails are not treated here, and no Lean execution is claimed.
