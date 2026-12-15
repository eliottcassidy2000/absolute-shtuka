# Unequal split norm budgets glue through the visible power-class layers

The [partial affine margin Smith result](https://github.com/eliottcassidy2000/math/blob/6bf23f41f4cb9df0ec6c9740d1ea8ae1ec53005c/research/witt-split-affine-partial-norm-smith-and-unequal-budgets.md) gives **common-depth unit products** and **unequal additive depths**. Combining them is not a logarithmic argument: truncated units can reveal new power classes at different digits from the underlying additive ring. The following handles the unequal multiplicative case, including shallow digits and ramified coefficient rings.

## Arbitrary abelian filtered groups

Let B_K → ... → B_1 → B_0=0 be a chain of surjective finite abelian groups, written additively for the proof. The inputs are point arrays in B_K on F_p²; a chosen affine direction i reads its p line margins in B_(k_i), with K=max k_i. In multiplicative notation the margins are coset products. Put
```
r_j = #{i:k_i≥j},
V_j = B_j/pB_j,   d_j = dim_Fp V_j − dim_Fp V_(j−1),
c(r) = (r−1)(r−2)/2  (r≥1).
```
Then the necessary shared-total compatibility is that all direction totals agree under reduction to their smaller precision. Beyond this, the exact number of independent F_p obstructions is Σ_j d_j c(r_j). Every live target has precisely
```
|B_K|^(p²−1) · p^(Σ_j d_j c(r_j)) / ∏_i |B_(k_i)|^(p−1)
```
preimages. An explicit test is to choose any F_p basis of V_K adapted to the kernels V_K→V_j. A coordinate that first becomes visible in V_j must satisfy the [homogeneous moment tests](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eca6f344d36394b889953f725020cf0ddaf8ccdb/sources/witt-affine-plane-partial-norm-margins-sharp-helly.md) on just those r_j directions. The choice of splitting is not part of the criterion.

### Why no extra compatibility is hidden in lifting the marks

With a common precision over any B, the equal-total margins have integral coordinates consisting of one total and p−1 bins per direction. The Smith result says the cokernel is killed by p; the exact test therefore factors through B/pB. Over that F_p-space, it is precisely the polynomial moment test separately in each coordinate, not a test of principal units by addition in R.

For unequal levels the deepest target determines a common total T in B_K, and every other total must be its projection. Use T and p−1 freely chosen lifted bins per direction. If a bin is prescribed in B_i and its desired class in V_K is compatible, a simultaneous lift exists: for an arbitrary lift of the actual bin the difference in V_K lies in the image of ker(B_K→B_i). Indeed, if a representative maps into pB_i, subtract p times a lift of a preimage before using this kernel. Lift all chosen bins this way, and set the final bin by the total. Thus the only extension problem is in V_K, where the adapted basis makes coordinates independent. In each coordinate with first visibility j, the prescribed r_j directions glue exactly under the known moment test, with codimension c(r_j), and unobserved directions can be filled by the same point array. This gives the precise obstruction count.

The compatible-total target space has |B_K| ∏_i |B_(k_i)|^(p−1) elements. Each condition family subtracts the displayed power of p, and every live target has equally many preimages by the group homomorphism. Dividing the domain size |B_K|^(p²) gives the formula.

### The dyadic unit filtration has two wild layers

For B_j=(R/π^j)^× with residue size p^f this is an exact shallow as well as deep norm count. For additive quotients of a DVR of ramification e, d_j=f for j≤e and zero later, recovering the ramified additive formula. For unit quotients of an **unramified dyadic** DVR it is different: d_1=0, d_2=f, d_3=1, and all later d_j=0. The residue unit order is odd. At the second digit the first principal-unit layer is untouched by squares; at the third digit squaring 1+2x yields 1+4(x²+x) mod 8. The residue Artin–Schreier image has codimension one over F₂. From the fourth digit onward every deeper layer is reached by squaring a deeper unit, since (1+2^t x)^2≡1+2^(t+1)x mod 2^(t+2) for t≥2. This proves both numbers without a log. In a ramified ring the same theorem uses the actual p-power-class filtration of its truncated units.

For the Klein-four split torus over Z₂, budgets (1,2,3) have no wild condition and each successful target has eight preimages. Budgets (2,2,3) have one condition and still have eight preimages; the ambient compatible target set is larger. At (3,3,3) both layers are visible in all directions, giving two conditions and four preimages. At (2,3,4) only the first wild layer sees all directions, giving one condition and sixteen preimages. These counts are directly exhaustible using the three product margins.

```js
function all(k){
 const K=Math.max(...k),m=2**K,u=Array.from({length:m/2},(_,i)=>2*i+1);
 const s=new Map();
 for(const a of u)for(const b of u)for(const c of u)for(const d of u){
  const key=[[a*b,c*d],[a*c,b*d],[a*d,b*c]].flatMap((A,i)=>A.map(v=>v%2**k[i])).join();
  s.set(key,(s.get(key)||0)+1);
 }
 const f=[...new Set(s.values())];
 return [s.size,f];
}
for(const [k,images,f] of [[[1,2,3],32,8],[[2,2,3],32,8],[[3,3,3],64,4],[[2,3,4],256,16]]){
 const [I,F]=all(k);if(I!==images||F.length!==1||F[0]!==f)throw Error([k,I,F]);console.log(k,I,F[0]);
}
```

The calculation uses split affine-plane products, not a noncyclic unramified field extension or global shtuka descent.
