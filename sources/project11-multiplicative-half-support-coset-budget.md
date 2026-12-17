# Multiplicative half-support makes packet budgets a coset sum

Consider the [split wild primitive chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f122e1d045a6adaf640e588a48fef64a2a191096/sources/project11-hole-flow-antiderivative-and-root-budget.md) with exactly (p−1)/2 holes. The [antipodal census at 23](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c5d460cdb1ee8954ffb3748668171dd4f95d262/sources/project11-antipodal-hole-pair-sum-packet-census.md) also allows other support sizes; antipodal half support is impossible when p≡3 mod4.

Let d≥2 divide (p−1)/2 and make the holes a union of cosets of μ_d. Let Q=μ_((p−1)/d), H⊂Q the quotient holes, and B(z)=product over c in H of (z−c). The primitive G has degree ≤p−1, G(0)=0, population polynomial G', and at each hole G=λ, G'=0. There are p−1 doubled zeros, so exactly
```
G(x)=C(B(x^d)^2−B(0)^2),    C≠0;
m_u=2d C a B(a)B'(a)/u,   a=u^d outside H.
```
Here C is the nonzero marked moment by summing monomials. The spare is always necessary (λ=−C B(0)^2≠0). The [two-digit lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md) realizes the least positive representatives, using p packets at an occupied zero-population residue.

For even d, every noncritical coset consists of opposite pairs each costing p, independently of C. A critical coset B'(a)=0 costs dp rather than dp/2. Hence the exact packet budget is dp/2 times (|Q|/2 plus the number of occupied critical cosets). The sharp minimum over half-support patterns in this sector is **p²(p−1)/4+1 roots**, including the spare: choose a coset of the index-two subgroup of Q as holes, with B(z)=z^(|Q|/2)−η. Its derivative has no nonzero zero. This also gives the exact minimum for antipodal half support at every p≡1 mod4 by taking d=2.

For odd d, the populations on each occupied noncritical coset give a sum of positive representatives of a multiplicative coset. Each such sum is a multiple of p. The budget depends only on C modulo μ_d, and opposite choices of C give budgets summing to p times the occupied count plus p for every occupied zero-population position. The [Paley class-number case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f633d2ce94c5994240b90eba0fb2a49749f6fb34/sources/project11-paley-half-support-class-number-and-paired-budget.md) corresponds to a two-coset quotient. For p=29,d=7 the complete quotient has four sites, and the exact optimum is **174 packets, or 5047 roots**, attained by H={1,12} and C=1:
```js
const p=29,d=7,M=x=>(x%p+p)%p,P=(x,n)=>{let v=1;while(n--)v=v*x%p;return v};
const Q=[1,12,17,28];let best=999;
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let c=1;c<p;c++){
 const a=Q[i],b=Q[j];let w=0;
 for(let u=1;u<p;u++){const z=P(u,d);if(z===a||z===b)continue;
  w+=M(2*d*c*P(u,d-1)*M((z-a)*(z-b))*M(2*z-a-b))||p;}
 if(a===1&&b===12&&c===1&&w!==174)throw Error(w);
 best=Math.min(best,w);
}
if(best!==174)throw Error(best);
```

The support is invariant, not the population. Making the latter invariant loses the reciprocal character u↦1/u and forces g=0. This is a fixed-product sector, not terminal nonvanishing.
