# Project 11: sharp height of the common optimal Witt basis

[Euler's common-basis theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f69715b09c07079f8025c6adf6efe3e013a02d9b/sources/project11-fixed-product-optimal-common-witt-directions.md) chooses one determinant-one basis optimizing the directional shift at every marked prime. This gives the missing Archimedean price and uses a smaller modulus than lifting a whole local SL₂ matrix.

Let G be the fixed homogeneous integral product. For prime p, let a_p≤b_p be its derivative matrix Smith valuations; allow b_p=∞ in rank one. Use shift depths e_p≤f_p on the first and second basis vectors. If the target precision is k_p, define
```
 t_p=max(0,min(b_p−a_p, f_p−e_p, k_p−e_p−a_p)).
 M=∏ p^t_p .
```
Ignore a rank-zero matrix (all derivatives zero). If exact uncapped divisibility is wanted, omit the last term in the minimum. Then a single optimal basis A∈SL₂(Z) exists with
```
 max |A_ij| ≤ max(1, floor(M/2)).
```
The linear bound is sharp for **every even M**, already on a degree-one product. Consequently the change of coordinates costs at most D log(2 max(1,floor(M/2))) in the logarithm of coefficient ℓ¹ height, for degree D. The claim is about the chosen chart, not a proof of the full effective height inequality.

## Only the shallow vector needs to be lifted

Write D_p for the coefficient matrix of the two derivatives. Euler's optimum, capped at k_p, is min(k_p,e_p+b_p,f_p+a_p). Any second vector automatically has derivative content at least a_p. Thus the whole optimization is equivalent to requiring the first, primitive vector v to satisfy `D_p v ≡0 mod p^(a_p+t_p)`, with no constraint if t_p=0. Normalize by p^{a_p}. Smith coordinates give the congruence `ℓ_p(v)≡0 mod p^t_p` for one primitive row ℓ_p: the second normalized Smith factor has valuation at least t_p, so its congruence is automatic. CRT combines these index-p^t sublattices into one rank-two sublattice Λ⊂Z² of index M (locally each row is onto). Its local quotient is cyclic: at no prime does the reduction of Λ collapse to zero. Equivalently gcd of the four entries of any integral basis for Λ is one.

## A short primitive vector and determinant completion

Write Λ in a column Hermite basis (h,0),(b,k), 0≤b<h, hk=M. If h=1, take (1,0). Otherwise k≤M/2. Seek v=(b+ht,k). For primes dividing both h and k, the gcd condition forces b to be a unit at that prime. For each prime q dividing k but not h, exclude the one class t≡−b/h mod q. Choose one allowed class at each q and glue them mod their squarefree product Q≤k. Alter t by a multiple of Q to center b+ht, keeping |b+ht|≤hQ/2≤M/2. This v is primitive and both coordinates satisfy the desired bound. A primitive (x,y) can be completed to determinant one without increasing its sup norm: for nonzero x,y with |x|≥2, center a solution d of xd≡1 mod y, and set c=(xd−1)/y; the bounds |d|≤|y|/2 and |c|≤|x|/2+1/|y| suffice. Cases x or y zero, or x=±1, have explicit unit completions. Any such second column attains the baseline content already used in the optimization.

The bound is sharp: take G=U+(M/2)V for even M, and at each p|M set f_p−e_p=v_p(M), with no tighter cap. Then Λ is `x+(M/2)y≡0 mod M`. A primitive point must have odd y, since otherwise x is even too. Thus x≡M/2 mod M, forcing |x|≥M/2. In fact (−M/2,1) attains equality. At odd primes dividing M the linear coefficient simply vanishes at the full marked depth; there is no local obstruction. The cost arises from choosing one *primitive* global basis, not from failure of CRT.

Finally for a homogeneous G of degree D, substitution by a basis of sup norm H gives `∥G∘A∥₁≤(2H)^D∥G∥₁` by expanding each power of a linear form. This is the actual common-frame height term accompanying the optimal local shift price.

Three archive routes into the proof: the [one-height marked lattice principle](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) keeps the Archimedean quantity in the same basis; [finite-precision cyclic calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c430f6eb6aa0a5f48ad1662c213a9c51e67/sources/project04-coherent-tower-finite-precision-scale-calibration.md) avoids lifting unnecessary digits; and the [primitive Mondrian Bézout rail](https://github.com/eliottcassidy2000/math/blob/dc8540db87819c8e773a02b5240da34a1d66fbd5/research/mondrian-24-primitive-scale-gap-density.md) isolates one excluded residue per prime. The retained primitive direction here is the specific arithmetic witness, not an averaged similarity.

### Exhaustive check of the lattice bound (index ≤80)

```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
for(let M=1;M<=80;M++)for(let h=1;h<=M;h++)if(M%h===0){
 const k=M/h,H=Math.max(1,Math.floor(M/2));
 for(let b=0;b<h;b++)if(gcd(gcd(h,k),b)===1){
  if(h===1)continue;
  let yes=false;
  for(let t=-k;t<=k;t++){
   const x=b+h*t;if(Math.abs(x)<=H && k<=H && gcd(x,k)===1)yes=true;
  }
  if(!yes)throw Error([M,h,b,k]);
 }
}
```

## Exact tradeoff when the basis height itself is capped

[Gauss independently obtained](https://github.com/eliottcassidy2000/absolute-shtuka/blob/011969cb573bf4adca29d66326259f009cfa82f8/sources/project11-optimal-witt-frame-sharp-crt-height.md) a finer universal maximum for odd moduli. Here is a different refinement: an exact answer for **each fixed product, every height budget**. Let c_* be the minimum scalar with no height constraint. For m|M let Λ_m use the same primitive local rows ℓ_p but impose them only modulo p^{v_p(m)}. Let H_m be the minimum sup norm of a primitive vector in Λ_m. By the Bézout argument above this is also the least height of its determinant-one completion. For H≥1,
```
 c_min(H) = c_* M / max {m : m|M and H_m≤H}.
```
The maximum is numerical, not maximal under divisibility. In fact if the shallow vector is v, its achieved digit count is min(t_p,v_p(ℓ_p(v))). The other vector's derivative content cannot change this: if v is above baseline then the other is at baseline; if v is at baseline its shallower cost already controls the minimum. So the exact extra scalar is M divided by the product of achieved prime powers. Membership in Λ_m realizes **at least** m, and those maxima are equivalent. The Hermite basis also computes H_m exactly at any proposed H: take y=k u with |y|≤H, and test x≡b u mod h for |x|≤H, gcd(x,y)=1 (including y=0). Thus one can compare height spent on the frame with height spent on the scalar instead of insisting on the uncapped local optimum.

For the sharp linear example with M=2^r, r≥2, the full lattice first becomes feasible at H=M/2, but index M/2 already allows v=(0,1) at H=1. Therefore the optimal scalar jumps from 2 c_* straight to c_* at height M/2, with no intermediate savings. This is why paying a single scalar digit can cost dramatically less than insisting on the completely optimal basis.
