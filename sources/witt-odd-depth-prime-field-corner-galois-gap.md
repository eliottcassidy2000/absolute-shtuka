# A prime-field obstruction to the geometric Witt corner optimum

For N=p^a, a≥2, keep x^(N−p)y^(N−p) nonzero in a quotient of F_p[x,y]/(x^N,y^N). The [geometric optimum](https://github.com/eliottcassidy2000/math/blob/779cd0f1f50f55588a6a4d7b43c513cf5b22ee0d/research/witt-two-coordinate-corner-sharp-syzygy-bound.md) is (N−p+1)²−(p−2)², and the [even-exponent construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b42f9e348f7e1c1a29cb77c823c567723aa294af/sources/witt-corner-exact-first-prime-step-complete-intersection.md) attains it over the prime field. At odd depth there is genuine failure of descent. If p≥3 and gcd(a,lcm(1,…,2p−2))=1, then every quotient over F_p has dimension at least

    (N−p+1)² − (p−3)².

This proves an exact all-depth answer for p=3 and gives an exact infinite odd-depth family at p=5.

## Why small root orbits forbid a linear relation

Use the pinned syzygy calculation: to attain the geometric minimum, the leading form g must have degree e=2p−2, nonzero middle coefficient, and divide U x^N + V y^N for a pair of linear forms U,V. If they are proportional, the polynomial is a product of one line and an Nth power of one line over the algebraic closure. Every degree-e divisor is a power of one line or L^(e−1)M. The middle term is zero in both cases: Lucas gives zero for the degrees p−1 and p−2 in (2p−3)th powers, and zero at p−1 in (2p−2)th powers.

Otherwise the vanishing is the projective relation Frob^a(P)=φ(P), for a projective linear transformation φ over F_p. Its roots are simple: on an affine patch the Frobenius derivative is zero, whereas the Möbius transformation has nonzero derivative, and the same argument applies at infinity. Every root of g has degree at most e, so Frob^D(P)=P for D=lcm(1,…,e). Choose b with ab≡1 mod D. Iterating the relation, using that φ is defined over F_p, gives Frob(P)=φ^b(P). This latter relation has at most p+1 projective roots. If p≥5 there are not enough roots for g. If p=3 there are exactly e=p+1 roots available, but then g is a scalar multiple of the degree-(p+1) graph polynomial, with zero middle coefficient. Thus the first relation costs at least degree 2. The pinned graded count then replaces the loss (p−2)² by at most (p−3)²: in the lower half the kernel at level k is bounded by max(0,k−1), and the upper half mirrors it. If there is no relation in that range the loss is zero. Lower-degree leading forms have larger rank as in the pinned monomial estimate.

## Exact answers at 3 and a 5-adic infinite family

- **p=3.** The optimum equals (N−2)²−1 if 2 or 3 divides a, and (N−2)² otherwise. For even a use the known even-exponent construction. If 3 divides a, take g(t)=t(t³−t−1); its roots belong to F_27, are distinct, and g has a nonzero middle coefficient. It divides t^N−t, giving the degree-one homogeneous relation. Odd a not divisible by 3 is covered by the root-orbit obstruction.
- **p=5, a≡3 mod 8 and gcd(a,840)=1.** The exact dimension is (N−4)²−4. A degree-two relation is provided by the monic octic g(t) with coefficients [3,0,2,3,2,2,2,4,1] in ascending order. With T the class of t, it satisfies T^(5^8)=T and (1+T+4T²)T^(5^3)+3+T=0. Its middle coefficient is 2. These identities certify the relation at every stated exponent; homogenize to degree N+2. In particular a=11 gives five more dimensions than the algebraically closed optimum. The identity T^(5^8)=T is checked by eight fifth powers, not by allocating a box of size N.

Exact replay for the odd-depth witness:
```js
const g=[3,0,2,3,2,2,2,4], d=8;
const mod=x=>((x%5)+5)%5;
const u=i=>Array.from({length:d},(_,j)=>+(i===j));
function mul(A,B){
 const C=Array(2*d-1).fill(0);
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)C[i+j]+=A[i]*B[j];
 for(let k=2*d-2;k>=d;k--)for(let i=0;i<d;i++)C[k-d+i]-=mod(C[k])*g[i];
 return C.slice(0,d).map(mod);
}
function frob(a){return mul(mul(mul(a,a),mul(a,a)),a);}
let r=u(1);
for(let i=1;i<=8;i++){
 r=frob(r);
 if(i===3 && mul(r,[1,1,4,0,0,0,0,0]).some((a,j)=>mod(a+([3,1][j]??0))))throw Error("syzygy");
}
if(String(r)!==String(u(1)))throw Error("Frobenius period");
```

This compares retaining one corner over the prime field with retaining it after extension. It is a separable residue-orbit obstruction, distinct from the [generic inseparable cost of changing a lift](https://github.com/eliottcassidy2000/abstract-structures/blob/8a33fd70f2780c27e4195e0297bac41efaacd43d/abstract-concepts/witt-carry-generic-inseparable-descent-degree.md), and does not settle the original integral source comparison.
