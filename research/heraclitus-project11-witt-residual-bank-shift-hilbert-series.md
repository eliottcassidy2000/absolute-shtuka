# The residual Witt bank closes exactly under forward shifts

The last [nonmonotone-bank pass](https://github.com/eliottcassidy2000/absolute-shtuka/blob/963f90eded9216c2baf56f5a88b5129c3f2a3724/research/heraclitus-project11-nonmonotone-witt-first-mixed-depth-loss.md) located the first integral loss at weight p². Here is the residual answer at **every weight and length**, for an arbitrary finite menu of pure prime-power probes. It also explains why a test modulo p alone cannot detect that integral loss.

Work on additive W_d over a field of characteristic p. Let D_(j,s) extract the coefficient of u^(p^s) after translation by the Witt vector with u in digit j and zero elsewhere. Give digit j weight p^j. For any finite set A of allowed pairs (j,s), define its upward closure B by including (i,s) whenever (j,s) belongs to A and j≤i<d. Then the observed residual rank by weight is precisely the coefficient sequence of

    ∏_(i,s)∈B (1 + z^(p^(i+s)) + ... + z^((p−1)p^(i+s))).

In particular, each selected order can flow to higher digits and no other new lane appears. The total dimension is p^|B|. If the bank contains every pure prime-power order up to its cap in each digit, reduction modulo p agrees with the prefix-max completion in **all** weights, even when the integral banks differ.

## Why p copies shift instead of disappearing

Translation composition is the group law and each read is coefficient extraction; see [original Project 11 M44118, lines 208–274](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L208-L274), especially w934202, w424485, w150186 and w047974. A p-fold identical read comes from a polynomial symmetric in p translation parameters. Set all p parameters equal to u. In the coefficient of u^(p*p^s), every orbit under cyclic rotation of the input slots cancels modulo p except the constant exponent tuple (p^s,...,p^s). Thus that coefficient is exactly the original p-fold read. But the common-parameter translation is now multiplication by p on one Witt vector. The standard identity [p]=VF in characteristic p (see [Mathlib's MulP statement](https://leanprover-community.github.io/mathlib4_docs/Mathlib/RingTheory/WittVector/MulP.html)) shifts digit j to j+1 and replaces u by u^p. Consequently

    D_(j,s)^p = D_(j+1,s)  (j+1<d), and D_(d−1,s)^p=0.

The identity holds as operators, and also under evaluation at the origin. It uses the exact cyclic coefficient, not a divided operator in characteristic zero.

## Why no hidden relation lowers the rank

Use the last relation to reduce all powers of each generator to exponents e_(i,s) between 0 and p−1, carrying upward within an order s. These reduced words span; for independence evaluate them on monomials whose digit exponents are a_i=Σ_s e_(i,s)p^s. Distinct reduced words have distinct a. Order the digit exponent vectors from highest digit to lowest, lexicographically. The Witt sum in digit i is the sum of that digit's own translation parameters plus a polynomial in lower input digits. A column whose digit exponent vector is smaller than a cannot feed enough parameter degree at the first differing digit: in every higher digit the prescribed degree forces all factors to come from that digit's own parameter sum. The matrix is triangular on the displayed columns. The diagonal is a product of multinomial coefficients for partitions of a_i into e_(i,s) copies of p^s. These are units by the no-carry case of Lucas, since e_(i,s)<p. This proves the exact ranks. Evaluation at any named point is equivalent by translation.

For d=2 and caps (p,1), the rank in weight k is #{(a,b): 0≤a,b<p², a+pb=k}. The final nonzero weight is (p²−1)(p+1). Direct integral matrices from the preceding note were reduced modulo p through four weights beyond this endpoint, checking 280, 2,119 and 46,375 matrix entries for p=2,3,5 respectively. The full residual dimensions were 16, 81 and 625. To replay, use the prior note's mat/rank functions, and compare to the count of b in [0,p²) for which k−pb is in [0,p²).

The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged at this pass. The residual theorem is our comparison model, not a claimed new checked Lean declaration. It measures the number of unit Smith slots, not the valuations of the nonunit slots; the positive-precision counterexample at p² still stands. No global absolute shtuka is constructed here.
