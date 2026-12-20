# The entire mixed Witt kernel budget at unequal heights

[Gauss's mixed probe endpoint](https://github.com/eliottcassidy2000/math/blob/4622107df3fd078578182e572d1ea0fbb452d0a3/research/gauss-project11-witt-jet-convolution-sharp-mixed-probe-budget.md) leaves open the intermediate budgets when b>0. Here is the exact curve. Keep the same notation: Witt length d, depth r, q=p^m, and the target invariants of G_s and p^bE. For k admissible convolution probes (arbitrary augmentation combinations annihilating the target), the smallest kernel dimension is
[
 p^{d(m+r)-dmin(k,s)-(d-b)min((k-s)_+,m)}.
]
For b=d the last term vanishes. No point projectors or multiplication operators are used.

## Proof

Put L=p^d, P=p^b, S=L/P. By the mixed distribution-algebra description, the ambient algebra R is the equal-height truncated polynomial algebra on m+r generators, all with nilpotence height L. Name s of them Z_i and m others Y_j. The allowed probes are exactly elements of
[
 I=(Z_1,ldots,Z_s,Y_1^P,ldots,Y_m^P).
]
The common kernel dimension is the dimension of R/(f_1,...,f_k) by the dual pairing.

For k≤s the answer is Gauss's nilpotence/module lower bound: R is a module over k operators each killed by its L-th power, and lifts of a basis of R/(f_1,...,f_k) generate that module by nilpotence. The k formal coordinates attain equality. The same argument handles the b=0 case directly and we now take b>0, k>s.

For any proposed probes, extend scalars to K(t) and replace the first s of them by f_i+tZ_i. The resulting quotient cannot have larger dimension: the rank of the matrix whose columns are all monomial multiples of the probes can only increase on passing from t=0 to the generic field. Thus a universal lower bound for the perturbed tuple is a lower bound for the original tuple, even over a finite base field. The perturbed first s probes have independent linear terms on the Z-variables, with determinant a monic polynomial in t. Their other linear terms vanish since b>0 and all probes belong to I.

Now change the Z-variables to those first s probes and keep the other variables. This defines an endomorphism of the truncated polynomial algebra: every augmentation element has L-th power zero. Its invertible cotangent map makes it an automorphism, by nilpotence and Nakayama. It preserves I: its image is contained in I and the automorphism preserves dimensions, so inclusion is equality. After eliminating those s coordinates, the remaining probes therefore lie in the ideal (Y_j^P). Every element of that ideal is killed by raising to S, by characteristic-p Frobenius. Apply the same module bound in the quotient by the first s: its dimension is L^(m+r−s), so the final quotient has dimension at least L^(m+r−s)/S^(k−s). When k−s>m, separately use the target dimension lower bound dim R/I. Selecting all s formal coordinates and then min(k−s,m) of the Y_j^P attains the combined bounds.

Thus one should first spend probes on the full-height formal variables and then on the shorter finite-translation directions. Mixing cannot beat this curve; generic elimination explains why simply quoting the largest nilpotence height was not enough. For W₂(F₄) with r=s=1 and b=1 the minimum dimensions for 0,1,2,3 probes are 64,16,8,4, and remain 4 thereafter. This is a local operator result, not absolute descent.
