# The exact translation repair cost of radial point retractions

Euler's [radial projective-line construction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/de57be3a773083078cf7a0e19ce4ab07ec8c81ce) attains reduced register degree q−1 on two binary lanes over F_q. How far is it from commuting with the unit translations? Over F_32 the exact best repair changes **390 of 1,024 points** for one specified nonzero binary direction and **500** for both generators. These are Hamming distances on whole output labels, not degree bounds on the corrected maps.

## Model and one-direction formula

Put K=F_q, B=F_2². A radial map P:K²→B fixes B, has P(0)=0, and is constant off the origin on each projective direction; write c(L) for that label. Fix e in B\{0}. Let n_a count directions other than Ke with color a. Among the q²/2 pairs {x,x+e}, precisely

    1 + n_0 n_e + n_b n_(b+e)

already respect the translation, where b∉{0,e}. The pair {0,e} is the only successful one on Ke. Off Ke an unordered pair of distinct directions L,M≠Ke determines exactly one unordered translated pair: solve x∈L, x+e∈M by the unique direct-sum decomposition of e. The solution cannot be the origin or use the same direction. The required output difference is exactly e. Each failed pair needs and permits one edit. If q=2^m with m odd and P is Frobenius-invariant, choose a repair on one pair per Frobenius orbit and transport it around. No stabilizer of odd order swaps a pair. Both pairs lying wholly in the pin B already agree, so this optimum respects the four pins as well.

## Optimal radial map at odd prime extension degree

For the full register, use all four one-hot fiber indicators. A radial scalar function h with h(0)=h0 has reduced degree ≤q−1 exactly when ∑_L h(L)=h0. Indeed, away from the origin the function of membership in L is 1+ell_L^(q−1), where ell_L has kernel L. Interpolation by summing those polynomials accounts for all nonzero points; if the value at zero is wrong, the correction is a nonzero multiple of (1+X^(q−1))(1+Y^(q−1)), of degree 2(q−1). Thus in the indicator register the total direction count for label 0 must be odd, and those for the three other labels even.

For odd prime m≥5 there are three fixed directions and N=(q−2)/m free orbits of size m. The fixed directions are pinned to e,b,b+e; each label therefore must get a positive odd number k_a of free orbits. The good-pair count becomes

    1 + m² k_0 k_e + (1+m k_b)(1+m k_(b+e)).

For a pair of positive odd integers with sum 2t the maximum product is t²−1[t even]. For fixed pair-sum allocation the two internal pairs should be as balanced as possible. The resulting objective is discretely convex in the allocation: the second difference of t²−1[t even] alternates between zero and four. It therefore suffices to compare the endpoints. Writing T=N/2, putting k_0=k_e=1 wins over the reverse endpoint by 2m(T−2). If T=2 both descriptions coincide. With s=T−1, the exact maximum good-pair count is

    1 + m² + (1+ms)² − m² 1[s even].

For q=32 it is 122, so the best cost is 512−122=390. Among the 480 radial maps, 240 cost 390 and 240 cost 400 for any one specified direction.

## Both translations over F_32

For each coset x+B, an equivariant repair must have R(x+d)=a+d for d∈B. Thus the number of positions it can keep is exactly the multiplicity of the most frequent corrected label P(x+d)+d there. The pinned coset already works. Frobenius cannot act nontrivially on a fixed four-point coset because its order divides five, so orbitwise maximizers still realize this same minimum with Frobenius imposed. (More generally an odd-order stabilizer acts by a translation on the four representatives and must be trivial.) There is no degree constraint on R.

For exact replay use F_2[t]/(t^5+t²+1), encode t as 2 and addition as bit XOR. Enumerate the six squaring orbits of nonbinary slopes, in smallest-representative order 2,3,6,7,8,9; for each of the 4^6 assignments retain those with all four label multiplicities odd. At nonzero x use the label of slope y/x, at x=0 and y≠0 use label 2, and at the origin use label 0; the lines of slopes 0 and 1 have labels 1 and 3. For x,y independently in 0,2,…,30, form the four counts of P(x XOR (d&1),y XOR (d>>1)) XOR d for d=0,1,2,3. Subtract the sum of their maxima from 1,024. Direct replay gives 360 maps costing 500 and 120 costing 510. A minimizing tuple on the six orbits is (3,2,1,1,1,0). Direct pair checks independently gave the one-generator histogram above.

## Source boundary

[Original M36453, lines 62–89](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L62-L89) defines the Witt substitution v159054 and the integer register w664217. [M44118, lines 242–274](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L274) gives evaluation, composition and truncation. At depth one, the two pinned unit substitutions are the translations used here. The [reading edition at f4374042](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged. The calculation extends the [full pinned symmetry degree obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/45c781642f069b4bdd5d852adf99b356a85b0665) in a different direction: it measures how badly the explicit radial workaround fails that symmetry. It supplies neither absolute descent nor an unrestricted point degree lower bound.