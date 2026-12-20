# The degree-refined multiplicity of nearest radial Witt repairs

[The unrestricted orbit enumerator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e8d36e3bbc1a9fa5616ea42f63ad931d295725d/research/fermat-project11-radial-repair-enumerator.md) counts all nearest repairs. [Euclid's threshold census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c823412194e99f609a1d5ce72a92c2c8c9da8d06/research/euclid-project11-radial-majority-degree-threshold-f32.md) independently matched the existence thresholds while we computed their multiplicities. These distinct questions have sharp, different answers: **exactly one quarter of the unrestricted nearest repairs of every palette have degree at most six**, while the degree-five rung is much smaller.

## Degree-by-degree count on the binary quotient

Write T(x)=Tr(x)+Q([x]) with coordinatewise binary trace on F32² and with Q : F32²/F2² → F2². The trace fixes pinned binary points in odd extension degree; Q is invariant under Frobenius and zero at the pin. Degree is the Boolean polynomial degree of each Q bit on the eight binary quotient coordinates, not reduced polynomial degree over F32. Because the trace commutes with translation, on each orbit of squares a nearest Q picks a corrected majority label. Every majority set is an affine subset of F2²: it has size one, two or four. Thus, after restricting the space of possible Q bits by degree, the nearest choices are a binary affine system. If it is consistent with rank r on 2d_D bit coefficients, their number is 2^(2d_D−r).

The dimensions d_D of the pinned invariant bit space at degrees D=0 through 8 are
```
0, 0, 8, 16, 34, 42, 50, 50, 51.
```
There is a conceptual check on the dimension computation. Frobenius on the quotient has eigencharacters 1,2,3,4 mod 5 with multiplicity two each after extending scalars and omitting the two fixed coordinate directions. Indeed the Frobenius action on each F32 lane is the normal-basis five-cycle. The associated graded of the Boolean degree filtration is the exterior algebra in characteristic two (squares land in lower degree). Taking invariants is exact by averaging five group elements. Count subsets of the eight eigencharacters whose sum is 0 mod 5, subtracting the constant for the pin: the graded dimensions before subtracting the constant are 1,0,8,8,18,8,8,0,1. This also proves no new repairs can appear at degree seven.

## The single missing constraint at degree six

A Boolean function on eight bits has its top squarefree monomial coefficient equal to the XOR of its 256 truth values. For an invariant bit, every orbit has odd size and the pin contributes zero. Thus on the full invariant pinned space the degree-≤6 subspace is exactly the kernel of XOR over the 51 nonpin orbits: we have already seen it equals degree-≤7. For two output bits this is one vector equation. Let a_j+L_j be the local majority set on orbit j. The XOR of unrestricted choices ranges uniformly over the translate of Σ_j L_j. If Σ_j L_j=F2², exactly one quarter of unrestricted nearest repairs pass that equation. The exact census checks this rank-two assertion for every one of the 480 palettes; equivalently it checks the nullity drops by two for every palette at degree six. No relation between that constraint and polynomial degree over F32 is asserted.

## Exact counts

The counts below are **ordered (radial input, repaired endpoint) pairs**, summed only over nearest repairs for each input. They need not count distinct repaired endpoints.
```
nearest edit cost                         500              510
radial input count                        360              120
first reach nearest at degree 5           198               78
first reach nearest at degree 6           162               42
pairs at degree at most 4                   0                0
pairs at degree at most 5              10,752            5,472
pairs at degree at most 6 or 7    397,934,592      305,135,616
pairs at degree at most 8        1,591,738,368    1,220,542,464
```

## Exact replay procedure

Use t^5+t²+1, binary encodings, and nonbinary slope orbit representatives 2,3,6,7,8,9. The fixed slopes 0,∞,1 have labels 1,2,3. Enumerate the 4^6 colorings, keeping all four multiplicities odd. Identify a quotient representative by taking even encodings in the two coordinates. On these encodings the quotient Frobenius squares both entries and clears their least significant bits. The 51 nonpin orbits have size five. For degree D, enumerate the 255 nonconstant squarefree monomials up to D. Evaluate each monomial on the five representatives of each orbit, XOR, and use ordinary row reduction on the resulting 51-bit vectors to obtain independent basis vectors. This projection spans exactly the pinned invariant space.

For each palette and each chosen square representative x, tally S(x+b)+Tr(x+b) for b∈F2². Let A be the set of labels of maximal tally. For each of the three nonzero binary characters u, add the equation u·Q([x])=u·a, a∈A, iff u·a is constant on A. These equations cut out A exactly because A is affine. Substituting the invariant basis means the character picks the first bit's row, the second's, or their XOR. Binary elimination with right sides gives consistency and nullity; accumulate a 2^nullity count if consistent. As a separate replay cross-check compare D=8 with the local majority-count product, and D=6 with one fourth of that product for each palette. No approximate polynomial fitting or enumeration of the billions of endpoint pairs is used.

This is a sharp finite compatibility result for degrees of pinned Boolean orbit functions. It is not an integral lift or an absolute-shtuka descent proof.
