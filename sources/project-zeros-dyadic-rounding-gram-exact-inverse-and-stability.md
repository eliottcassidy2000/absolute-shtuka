# Dyadic rounding is the unique critical integer power ladder

Start with the [exact same-input, shared-shift rounding covariance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md), obtained using the same-object comparison in [M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L54). Take aligned nearest grids with widths h b^j, integer b≥2. Normalize each signed error by its standard deviation δ_j/√12 (and normalize the input law to mass one). The following are exact properties of this Gram matrix.

## Complete dyadic ladder

For n consecutive dyadic widths the matrix C has diagonal one and C_ij=−2^(−|i−j|−1) off diagonal. Let R_ij=2^(−|i−j|); then C=(3I−R)/2. Direct multiplication gives R⁻¹ with diagonal 4/3 at endpoints and 5/3 in the interior, and adjacent entries −2/3 (for n=1 it is simply [1]). Set T=3R⁻¹−I. This is twice the path Laplacian plus one pin at each end; at the one-vertex path count the two pins separately. The identities are

    C⁻¹ = (2/3)(I+T⁻¹),
    (C⁻¹)_ij = 2 δ_ij/3 + (min(i,j)+1)(n+2−max(i,j))/(3(n+3)),
    det C = (n+3)/4 · (3/4)^(n−1).

For the inverse, the two homogeneous recurrence solutions of T are i+1 and n+2−i, with respective left and right boundary conditions. Their discrete Wronskian at the source is 2(n+3); the resulting Green matrix gives the formula. For the determinant, det R=(3/4)^(n−1) by subtracting half the preceding original row in descending order. The tridiagonal recurrence for det T gives 2^(n−2)(n+3): starting the continuant at 1,3, its interior terms are (k+2)2^(k−1), and the final diagonal 3 instead of 4 gives the stated endpoint value. The n=1 case is immediate.

Write τ for the least eigenvalue of T. Then λ_min(C)=3τ/[2(1+τ)]. For the upper bound on τ use the n-vertex Dirichlet chain, whose endpoint penalty is 2 rather than 1. For the lower bound extend a vector by one new row on each end with value half the neighboring endpoint, and impose zero beyond those two new rows. The extended Dirichlet energy equals the old pinned energy, and its squared norm only increases. Hence

    4(1−cos(π/(n+3))) ≤ τ ≤ 4(1−cos(π/(n+1))).

In particular λ_min(C) is asymptotic to 3π²/n². Pairwise discrepancies are meaningful throughout, but on a long dyadic ladder one joint linear direction becomes poorly conditioned.

## Sparse dyadic ladder

For any finite subset of integer dyadic exponents, let ℓ be its longest consecutive run. Extend coefficient vectors by zeros on the missing slots. The full infinite covariance symbol at angle θ is

    (3/2)(1−cos θ)/(5/4−cos θ).

It lies between one third and three times the full path-difference symbol 2(1−cos θ). With zeros in the missing positions the latter is the orthogonal sum of Dirichlet chain forms on the consecutive runs. Therefore the Gram minimum is between

    (2/3)(1−cos(π/(ℓ+1))) and 6(1−cos(π/(ℓ+1))).

For the upper bound take the first Dirichlet mode on a longest run only. This proves a criterion with no regular-spacing assumption: uniform conditioning holds **exactly when the lengths of consecutive dyadic runs are uniformly bounded**. Merely having infinitely many omitted rungs is not enough.

## Other integer bases

Let ρ=1/b. The matrix R_ρ has entries ρ^|i−j| and its spectrum is bounded between (1−ρ)/(1+ρ) and (1+ρ)/(1−ρ), the extrema of its geometric-series Fourier symbol. For odd b the rounding Gram is R_ρ itself, so both bounds are uniform. For even b the normalized Gram is (3I−R_ρ)/2, with eigenvalues between (b−2)/(b−1) and (b+2)/(b+1). Thus base two is genuinely exceptional: larger even bases retain the negative seam signs but not the vanishing spectral gap.

These are correlations of normalized rounding errors on one law; they are not the filtration comparison matrix of distinct primes. Their use in reconstruction is a conditioning test for any candidate chart that actually realizes those shared-source maps.

## Exact inverse replay

```js
let checks=0;
for(let n=1;n<=32;n++){
 const scale=1n<<BigInt(n), den=BigInt(3*(n+3));
 const entry=(i,j)=>i===j?scale:-(1n<<BigInt(n-Math.abs(i-j)-1));
 const inv=(i,j)=>BigInt((i===j?2*(n+3):0)+(Math.min(i,j)+1)*(n+2-Math.max(i,j)));
 for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){
  let z=0n;for(let k=1;k<=n;k++)z+=entry(i,k)*inv(k,j);
  if(z!==(i===j?den*scale:0n))throw Error([n,i,j]);checks++;
 }
}
if(checks!==11440)throw Error("coverage");
```
