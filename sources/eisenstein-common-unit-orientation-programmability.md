# Programming Eisenstein orientation switches without a prime search

The [common-unit gluing law](https://github.com/eliottcassidy2000/math/blob/fc40de7c8d418936247bce3a7382716f868ebed7/research/fermat-eisenstein-inert-prime-powers-and-common-unit-gluing.md) identifies the orientation of a split factor as its ratio to its conjugate in a tuple of inert norm-one groups. Here there is a constructive converse: **every norm-one tuple can be realized by one primitive split-supported block**, avoiding any prescribed finite set of rational primes. Reversing the entire block realizes exactly the specified switch. This does not assert the block itself can be chosen prime.

## Local surjectivity and a global primitive lift

For each inert q^k, use the group of units U of O/q^kO and the map z↦z/bar(z). Its kernel is the group of scalar units (write z=a+bω and compare b with −b and a with a−b). The image has size
```
(q²−1) q^(2k−2) / ((q−1) q^(k−1)) = (q+1)q^(k−1).
```
The image lies in the norm-one group, which has that same size by norm lifting; thus it is onto. For an explicit local inverse one can solve z=t·bar(z) modulo q^k and choose any unit solution.

For each prescribed tuple entry t_i, choose one local unit z_i mapping to it. Apply coordinate CRT at the inert marks; at 3 and at all other primes to avoid prescribe z=1 (if an inert mark is also on the avoid list, its unit condition already avoids it). Let Q be the CRT modulus and write the starting coordinates as a,b₀ in [0,Q). Now make the pair primitive by the [gcd lift for shifted norms](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc397cc4329aa40a21a0f88685aed25e180877fc/sources/eisenstein-shifted-norm-explicit-primitive-crt-moduli.md): choose a>0 in its class, strip from a all prime divisors shared with Q by repeated gcd to leave V, and choose k so b=b₀+Qk≡1 mod V. No common prime can divide a,b. The norm is not divisible by 3, so all its prime factors are split; primitivity means exactly one of the two conjugate branches occurs at each rational prime in its support. This needs no factorization of the output. Replacing z by its conjugate changes the ratio by the specified orientation. Repeating with an enlarged avoid modulus constructs any finite list of switches on disjoint split supports.

The correct target is the **simultaneous** tuple. This realizes even a pure disagreement of local correcting units, with no change detectable by the separately quotiented charts.

## Two small prime witnesses

- At marks 5 and 11, z=−4+11ω has prime norm 181. Mod 5 its ratio to its conjugate is ω (the coordinates are equal mod 5); mod 11 its ratio is 1, since the element is scalar there. Thus this one factor generates the missing order-three common-unit direction: both local μ₃-quotients kill it, but the diagonal quotient does not.
- At marks 5 and 11^k, z=27+55ω has prime norm 2269. Its ratio is invisible modulo 5 and modulo 11, while its 11-adic ratio differs from 1 first at depth one. Its exact order modulo 11^k is therefore 11^(k−1), by the prime-power lifting rule. This keeps the relative unit channel and the higher-digit channel separate.

```js
const mod=(a,p)=>(a%p+p)%p,mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const bar=([a,b])=>[a-b,-b],norm=([a,b])=>a*a-a*b+b*b;
const prime=n=>n>=2&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(p=>n%p);
const eq=(x,y,m)=>x.every((a,i)=>mod(a-y[i],m)===0);
const A=[-4,11],B=[27,55];
if(norm(A)!==181||norm(B)!==2269||![181,2269].every(prime))throw Error("prime norm");
if(!eq(A,mul([0,1],bar(A)),5)||!eq(A,bar(A),11))throw Error("relative unit");
if(!eq(B,bar(B),5)||!eq(B,bar(B),11)||eq(B,bar(B),121))throw Error("higher digit");
```

There is also a counting consequence: if independent fair switches act on this pure relative C₃ and each has nonzero translation in C₃, after n switches the total variation distance from uniform is exactly 2/(3·2^n). The nontrivial Fourier multiplier of each switch has modulus 1/2; its phase is a sixth root of unity, so the three cosines are a permutation of (1,−1/2,−1/2) or (−1,1/2,1/2). Exact uniformity cannot occur at a finite n. The switch construction and frequency apply to the finite marked orientation model, not a claim about the least passing fixed-determinant shell.
