# Two-row jets recover a multiplier invisible to all minor ideals

This extends the [rank-two Fitting-blind example](./localization-multiplier-dvr-exact-global-fitting-blind.md). [Original M90908:195–235](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M90908.lean#L195-L235) clears a supported complement-ring denominator, proves the localized witness was constant in the outer variables by injectivity, then identifies the returned leading coefficient with that numerator scalar. The result is an existence witness, not a valuation report. We give a finite coefficient-block test for an added membership question, not a calculation of the multiplier from the proof’s actual ideal.

## Arbitrary codimension: identical minors, exact hidden complete-intersection box

Over R=K[x,y1,…,yd], let X=x^a, Y=y1^b and J=(Y,y2^b2,…,yd^bd) for positive powers. Put L=span((X,0),(Y,X),(0,J))⊂R² and g=(Y,0). The entries generate (X,J) before and after adjoining g. The 2-minors of L generate (X²,XJ,YJ); appending g only adds XY and YJ, already present. Thus every determinantal ideal is unchanged. Nevertheless
     
    (L:g)=(X,J),       (L+Rg)/L ≅ R/(X,J).

To see this, an expression for c g requires cY=Xs+Yt and Xt∈J. Since x is a free polynomial variable mod J, t∈J. Since X and Y are relatively prime, X divides c−t. Conversely both classes of multipliers are realized by those formulas. This hides arbitrary codimension d+1 from all minors, including all height-one charts, while the column rank stays two. The quotient has length a b∏_{i≥2} b_i and Hilbert series the product (1+z+…+z^(a−1))(1+…+z^(b−1))∏(1+…+z^(b_i−1)), before the harmless output-degree shift by b. A free third row/column can make a monic degree-one witness exactly as in the reference note without altering the quotient.

## Exact jet boundary, independently in each row

Let m=(x,y1,…,yd). Project the first output to R/m^t1 and the second to R/m^t2. The resulting multiplier test accepts exactly the ideal

    (X,J) + m^T,     T=max(0, min(t1−b,t2−a)).

For a homogeneous multiplier c of degree h, the only relevant degree in the first row is h+b and in the second h+a. When both are strictly below their cutoffs, extract those homogeneous pieces of the equation: the required piece of the middle-column coefficient has degree h in both rows. Membership is therefore the exact untruncated test; each of the other coefficients only contributes the appropriate homogeneous piece. If the first row degree is erased, the target is zero. If only the second row degree is erased, using c times the middle column proves apparent membership. Add the individual homogeneous components to get the ideal formula.

Consequently testing a degree-h name faithfully calls for t1≥h+b+1 and t2≥h+a+1 (unless all degree-h names already lie in (X,J)). For a faithful test on *every* name the exact condition is T>S, where S=(a−1)+(b−1)+∑_{i≥2}(b_i−1) is the degree of the last surviving monomial. Necessity below the threshold follows from that top monomial. For one common cutoff the sharp value is S+max(a,b)+1. These are row jets at the origin; a height-one DVR truncation at a generic point or a scalar norm is a different operation. Replayed 13,440 binary linear-span comparisons with d=1, a,b≤4, and independent cutoffs ≤7.

## Archive transfer and the next test

The [weighted-elimination staircase translation](https://github.com/eliottcassidy2000/translations/blob/c88b31a98d24f18a5fdb5234680259f8a0c1acf6/absolute-shtuka/weighted-elimination-marked-staircase.md) explicitly does not invert to canonical coefficient division. Here the shadow of the named colon is a literal staircase with a last cell, which determines full fidelity of the *augmented* coefficient block. The [five-vertex absolute-shtuka card](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) similarly keeps residue injectivity and marked section lift as separate outcomes. An actual application needs the supported complement-ring generators from the call to M90908 and a row filtration whose graded coefficient equations commute with marked augmentation. Minor equality, monic degree, or bare generic rank does not verify that condition.
