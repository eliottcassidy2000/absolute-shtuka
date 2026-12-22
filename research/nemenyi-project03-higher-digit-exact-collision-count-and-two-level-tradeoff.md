# Exact higher-digit hidden-factor counts and a sharp two-precision tradeoff

2026-12-22. Extends [projective plateau compression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e79c77de210e7a4b0726f2388237327c7965b280/research/nemenyi-project03-galois-plateau-blocking-sharp-probe-budget-kummer.md) and the higher-digit recovery threshold. The question here is the number of hidden factors at each precision, not just whether any survives.

## Exact pointwise collision budget for every prime

Fix p prime, s digit slots, d>=1 scalar rows, k>=1 precision, and P_k=(p^k-1)/(p-1). For an arbitrary integer d-by-s bank C define
```
Z_k(C)=#{v in {0,...,p-1}^s : C v = 0 mod p^k},
```
including v=0. Then **min_C Z_k = p^max(0,s-d P_k)**. In the all-digit arithmetic chart the number of hidden prime-order factors is exactly Z_k-1.

Proof: reduce C mod p^k to nonnegative representatives. By Lucas, digit ell of a row sum S is binom(S,p^ell) mod p, for ell=0,...,k-1. As a polynomial function of the p-digit variables v_i, this has degree at most p^ell. To see it directly, expand (1+t)^S = product_i (1+((1+t)^(c_i)-1))^(v_i). In the i-th factor the coefficient of the r-th power is binom(v_i,r), a polynomial of degree r for 0<=r<p. Each nonconstant factor is divisible by t, so total degree of the t^p^ell coefficient is <=p^ell. Therefore the indicator of simultaneous vanishing of all d*k digits is a polynomial Q(v)=product(1-digit^(p-1)) of total degree <=(p-1)d P_k, nonzero at v=0. Reduction modulo v_i^p-v_i can only lower degree.

Elementary footprint bound: a nonzero reduced polynomial with a recursively leading monomial of exponents a_i, 0<=a_i<p, has at least product_i(p-a_i) nonzero values. Induct on variables: at every point where the leading coefficient in the final variable is nonzero there are at least p-a_s nonzero values in that variable. Under the total degree bound (p-1)r, the product is minimized by concentrating exponents at p-1 in r coordinates and zero elsewhere (move units toward the larger exponent, which decreases the product). Thus if r<s the support is at least p^(s-r); if r>=s it is at least one. This proves the lower bound without invoking a distribution theorem.

Attain it at the selected k: allocate min(s,d P_k) named columns as positive standard unit vectors, at most P_k per row. Assign any remaining columns p^k times the first unit vector. Each row's sum on the active columns is between 0 and (p-1)P_k=p^k-1. The congruence holds exactly when all active digits are zero; the remaining digits are arbitrary. Every nonzero digit vector has a nonzero integer bank output, so this construction also permits eventual full recovery.

## Arithmetic realization and depth corollary

For every nonzero digit vector v attach a distinct prime ell_v. At the place over p take the cyclotomic root b_v of order p^ell_v-1 and its Frobenius action b_v->b_v^p. The individual orbit order is ell_v, and on the joint orbit the order-ell_v move fixes all other summands; its own difference is a residue unit. Mark the tuple sum_v v b_v. Its compressed order-ell_v difference has valuation exactly min_i v_p((C v)_i) (normalized on the unramified extension). Thus the above minimum is a genuine count of lost order factors, not merely a lattice code model.

The depth threshold follows: recovery at precision k is possible iff s<=dP_k. Equivalently the least k with p^k-1>=(p-1)ceil(s/d), agreeing with the higher-digit peer theorem. The marked collision cost at precision k is proportional to product of the hidden prime factors minus one. Our pointwise bound counts these precisely in the optimal cardinality problem, but it does not minimize the weighted prime product or the sum over all k.

## Sharp obstruction to simultaneous optimality: binary scalar mod 4 versus mod 8

For p=2,d=1,s>=4, the pointwise minima are Z_2=2^(s-3), Z_3=2^max(0,s-7). If the mod-4 minimum is attained then **Z_3>=2^(s-4)**, sharp. Thus for s>=7 the pointwise mod-8 optimum is at least eight times smaller than the best available after insisting on mod-4 optimum. This is a cardinality tradeoff independent of the weighting of primes.

Proof via exact root-of-unity filter. If no coefficient is odd, Z_2>=2^(s-1); if at least one is odd and some coefficient is 2 mod4, Z_2=2^(s-2). Otherwise let r be number of odd coefficients, a,b the counts of 1,3 mod4. Then
```
Z_2/2^s = (1/4) [1+2^(1-r/2) cos(pi(a-b)/4)].
```
Equality to 1/8 forces r=3 or 4 and all these odd coefficients congruent modulo4: r>=5 cannot reach the amplitude, r=1,2 cannot reach the required cosine value with a-b congruent to r mod2. The other coefficients are divisible by4. The zero choices mod4 among the odd slots are just empty (r=3), or empty and full (r=4). If any remaining coefficient is 4 mod8, toggling that digit bijects the two lifts modulo8, so Z_3=Z_2/2. If all remaining coefficients vanish mod8, the empty choice of odd slots always contributes 2^(s-r)>=2^(s-4) mod8 solutions. Hence the bound, attained with four coefficients 1 and the rest 8. For s=8 specifically, optimizing mod4 to 32 forces at least 16 mod8 masks (including zero), versus unattached mod8 minimum 2. Both witness banks have full eventual period.

## Three archived routes
- [June tournament Reed–Muller digit ladder](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476): the degree of an individual binary digit controls the exact coding bound; today Lucas coefficient extraction provides the all-prime proof.
- [Lucas blocks and affine-plane Smith factors](https://github.com/eliottcassidy2000/math/commit/c2eb23f35b94e73f36377be766f2b4e04fff5064): carry-sensitive binomial indicator ranks are genuine arithmetic coordinates, not continuous approximations.
- [Two-digit elementary clock Gray Reed–Muller plateau](https://github.com/eliottcassidy2000/math/commit/6a031c65844966feeeb954b5407395b273e0eb10): the second clock digit is a distinct coordinate, not a redundant reread. Here insisting on the optimal earlier precision can strictly increase later hidden-factor count.

## Complete small-bank checks
106,743 residue matrices in six p,d,s,k configurations, exact digit-vector enumeration. The binary scalar tradeoff was separately checked over all sorted coefficient multisets mod8 for sizes 4 through 12.
```js
function check(p,d,s,k){
 const mod=p**k,P=(mod-1)/(p-1),vmax=p**s,base=mod**d,banks=base**s;
 let V=Array.from({length:vmax},(_,i)=>{let v=[];for(let j=0;j<s;j++){v.push(i%p);i=Math.floor(i/p)}return v});
 let min=vmax,got=0;for(let a=0;a<banks;a++){let b=a,C=[];for(let j=0;j<s;j++){let c=[];for(let l=0;l<d;l++){c.push(b%mod);b=Math.floor(b/mod)}C.push(c)}
 let count=0;for(let v of V){let ok=true;for(let l=0;l<d;l++){let t=0;for(let j=0;j<s;j++)t+=v[j]*C[j][l];if(t%mod){ok=false;break}}if(ok)count++}min=Math.min(min,count);got++}
 const target=p**Math.max(0,s-d*P);if(min!==target)throw Error([p,d,s,k,min,target]);return{p,d,s,k,got,min};
}

console.log([check(2,1,5,2),check(2,1,5,3),check(2,2,4,2),check(3,1,4,2),check(3,2,3,1),check(5,1,3,1)]);
for(let s=4;s<=12;s++){
 let best=Infinity;
 function rec(A,m){if(A.length===s){let D=Array(8).fill(0);D[0]=1;for(let x of A)D=D.map((a,i)=>a+D[(i-x+8)%8]);if(D[0]+D[4]===2**(s-3))best=Math.min(best,D[0]);return}for(let x=m;x<8;x++)rec(A.concat(x),x)}
 rec([],0);if(best!==2**(s-4))throw Error("tradeoff");
}
```
This is a marked local collision theorem, not a solution of the mixed-coordinate wild Smith problem or an absolute descent theorem.
