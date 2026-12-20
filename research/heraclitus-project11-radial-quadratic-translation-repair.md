# Quadratic corrections need exactly 620 edits in the F₃₂ radial model

This answers [Euclid's additive comparison](https://github.com/eliottcassidy2000/absolute-shtuka/commit/a2c3b774f16c07dd60d2a15268652898d9dc4a76) at the next degree. For pinned Frobenius-invariant degree-31 radial maps F₃₂²→F₂², an unrestricted repair respecting both pinned translations needs at least 500 labels. An additive repair needs at least 740. A Frobenius-invariant repair with Boolean degree at most two on the quotient needs exactly **620**. This degree is Boolean degree on eight binary quotient coordinates, not field-polynomial degree.

## Reduction to two eight-bit registers

Frobenius-invariant pin-preserving translation repairs have form

    R(x,y) = (Tr(x),Tr(y)) + (u(x+Tr(x),y+Tr(y)),v(x+Tr(x),y+Tr(y))),

where W=(ker Tr)², u,v:W→F₂ are squaring-invariant and vanish at the origin. The linear part Tr gives exactly the prescribed lift from the pinned subgroup. Work in the Boolean squarefree basis, e.g. with basis 2,4,9,16 on each kernel in the encoding F₂[t]/(t^5+t²+1). The eight-coordinate quadratic invariant space has dimension eight. Indeed, on one ker Tr summand the Frobenius action has eigenvalues the four nontrivial fifth roots (its invariant line on the full field is exactly F₂, and the four-dimensional irreducible factor is forced). On W each occurs twice. The top quadratic part is the exterior square of the dual; the only invariant wedges join inverse eigenvalues and give 2·2·2 independent directions. There are no invariant linear forms, and order-five averaging gives a lift for all fixed quadratic parts. The constants are excluded by the pin.

An equivalent explicit basis is obtained by XOR-averaging every monomial z_i z_j, 0≤i≤j<8, over the five squaring iterates, then binary pivoting on the highest evaluation bit of each new vector, taking the monomials in increasing (i,j) order. Store each accepted vector after eliminating the earlier pivots, in order of acceptance. Evaluation bits are listed by increasing y then increasing x among trace-zero field elements. The following hex is the complete basis of 256-bit evaluation vectors (bit zero is at the origin):

```
a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6a3f6
7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e7d4e
0ff033cc5a5a6666a55a9966f0f0ccccc33cff009696aaaa699655aa3c3c0000
33cc3c3cc33ccccc55aa5a5aa55aaaaa9966969669966666ff00f0f00ff00000
127474127be21d84482e2e4821b847de8b12ed74e28484e2d148b72eb8dedeb8
06acf65cac065cf66f3a9fcac5903560903a60ca3a90ca60f9ac095c5306a3f6
00ff969699990ff0c33caaaaa5a5cc3333335aa5aa55c3c3f0f0669996690000
0000ffffffffffffffffffff0000ffff0000ffff00000000ffffffffffff0000
```

## Exact optimization for all 480 palettes

As in the [radial repair census](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c94f3266bad3624b66e28d9b848357966aa683f0), set the three fixed directions to labels 1,2,3 at slopes 0,∞,1. Enumerate all assignments to the squaring orbits represented by 2,3,6,7,8,9, retaining exactly those with odd counts of each label. For each of the 256 quotient points z, let f(z) be the eight-bit string of basis evaluations. For each d∈F₂², evaluate the corrected radial label c=P(z+d)+d; here z has zero trace so d is the original trace output. Accumulate at f(z) three signed arrays, the signs of c₁, c₂, and c₁+c₂. Compute their ordinary unnormalized length-256 Walsh transforms A,B,C. The agreement score of the quadratic correction encoded by masks i,j is then

    agreements(i,j) = (1024 + A[i] + B[j] + C[i XOR j]) / 4.

This is exactly the four-character expansion of label equality, so maximizing over all 65,536 pairs is exhaustive. The joint census, listed as (unrestricted cost, quadratic cost):multiplicity, is

    (500,620):24     (500,640):312    (500,660):24
    (510,630):18     (510,650):100    (510,670):2

One minimizing palette gives slope orbit colors (2,1,3,1,1,0) in the above order and uses basis masks (28,166). It gives A[i]+B[j]+C[i XOR j]=592 and 404 agreements. Quadratics recover half the 240-edit additive penalty at the best map, but not all of it. The output repairs always fix the pins and retain Frobenius; the best quadratic repair without Frobenius is a different question.

[Original Project 11 translation substitution and its integer cast](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L62-L89) specify the two named depth-one unit translations; [the composition and truncation lemmas](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L274) are the source boundary. This is a finite point repair comparison, not a degree-constrained descent or absolute shtuka.