# Precommitted erasures have an exact independent sign-flip law

For a fixed-coefficient bank write A C=I_r, P=C A, Q=I−P and h=n−r, where n is the number of named terms. The [precommitted determinant test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md) requires σ(J)=det Q[J,J] in {−1,+1} for every erased set J of size at most f. In particular σ(∅)=+1. This note gives a necessary local law for any integral candidate, including the unresolved rank-eight three-erasure lift.

**Marked extension identity.** For any J with |J|≤k,
```
Σ_(L⊇J, |L|=k) det Q[L,L] = det Q[J,J] binom(h−|J|,k−|J|),
```
where the displayed binomial formula is stated for |J|≤h. Thus the number of negative k-deletion determinants containing a specified J of size j, for k≤f, is exactly
```
[ binom(n−j,k−j) − σ(J) binom(h−j,k−j) ] / 2.
```
This is conditional on the actual sign at J, not merely the total count of negative determinants.

**Independent sign changes.** Start at ∅ and erase successive uniformly chosen distinct names. For k=0,…,f−1, conditional on the *entire past sequence*, precisely r/2 of the remaining names reverse the determinant sign. The reversal indicators are therefore independent Bernoulli variables with respective parameters r/[2(n−k)]. An adversarial order need not resemble this random law. It is a counting constraint on a candidate, not an existence theorem.

## Proof: mark the chosen indices before expanding the projection determinant

Put a diagonal variable t_i at every index i in J and zero elsewhere in a diagonal matrix D. Expanding
```
det(I + zQ + DQ)
```
by principal minors, the coefficient of ∏_(i∈J) t_i is Σ_(L⊇J) det Q[L,L] z^(|L|−|J|). On the other hand Q²=Q gives det(I+zQ)=(1+z)^h and Q(I+zQ)^(-1)=Q/(1+z). Factor off I+zQ and take the same marked coefficient. The result is det Q[J,J](1+z)^(h−|J|), proving all the identities over the integers. This argument makes essential use of the *same* projection for every deletion.

When k=j+1, the sum of the n−j extension signs is σ(J)(h−j). Multiply each extension sign by σ(J). The resulting sum is h−j, so the number of negative products is [(n−j)−(h−j)]/2=r/2, regardless of J. Uniform sampling from the remaining names gives a flip probability depending only on j. This proves independence by conditioning successively, even though the erased names themselves are sampled without replacement.

## Consequences at the current rank-eight frontier

For a putative 15-name rank-eight lift, exactly four single deletions, 42 pairs and 210 triples must have negative determinant. The negative-pair graph has degree 10 at each negative singleton and degree 4 at each positive singleton. The negative-triple hypergraph has codegree 9 at each negative pair and codegree 4 at each positive pair. There must be exactly 4³=64 ordered three-deletion chains on which the sign changes at every step. These tests go beyond checking total counts or one code at a time and can be used to prune an integral-lift search. They do not settle existence at 15 names or any other length.

On the already verified [seven-name integral Paley bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10d309043c1b947924023018ee3cfb6096f108f4/sources/hardy-witt-integral-paley-seven-precommitted-two-erasure-split.md), each single deletion has exactly two second deletions that reverse its sign. The [eight-name dual-code obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/830d71eab85a9cca6d1048deb870c2a6b05b2ea0/abstract-concepts/witt-three-erasure-rank-four-eight-name-obstruction.md) also depends on marked coexistence rather than separate code tests; the later [girth bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77d5fc82d94b7089b89c99f184ff35b746b53b11/sources/witt-three-precommitted-erasures-rank-four-impossible.md) excludes rank four at all lengths. The [Smith precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md) distinguishes tests after residue reduction from integral sign constraints of this kind. None of these supplies the Lean common frame.

```js
const A=[[-1,0,0,0,1,1,0],[0,1,0,0,0,-1,1],[0,0,-1,0,1,1,-1],[0,0,0,1,1,0,-1]];
const C=[[0,1,1,0],[0,0,1,1],[0,0,0,1],[1,0,0,0],[0,1,0,0],[1,0,1,0],[1,1,0,-1]];
const Q=C.map((c,i)=>C.map((_,j)=>+(i===j)-c.reduce((s,x,k)=>s+x*A[k][j],0)));
for(let i=0;i<7;i++){
 let flips=0;
 for(let j=0;j<7;j++)if(i!==j){
  const d=Q[i][i]*Q[j][j]-Q[i][j]*Q[j][i];
  if(d!==1&&d!==-1)throw Error("unit");
  if(d!==Q[i][i])flips++;
 }
 if(flips!==2)throw Error("extension");
}
```
