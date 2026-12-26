# Prime-power residue degrees: a common product flag and a sharp profile dichotomy

Extends the [prime-degree rank-profile note](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b3fa88bc4ab06d93ee261188338394f77a44ef5e). [Eliahou–Kervaire–Lecouvey, Theorem 1.1 and §7](https://arxiv.org/abs/0802.4186) give the optimal *individual pair* rank and use a tower block construction. The distinction here is simultaneous optimality in a single nested flag, its extension to any number of factors, and the resulting exact realization test for split DVR-order profiles.

## The finite-field flag

Let k=F_q⊂K=F_{q^f}, f=p^s for a prime p (not necessarily the characteristic). There is a nested flag W_0=0⊂W_1⊂…⊂W_f=K with dim W_a=a, such that, for any list of positive ranks a_1,…,a_t,

    span_k(W_{a_1}⋯W_{a_t}) = W_M,
    M = min_{h|f} h [1+ Σ_i (ceil(a_i/h)−1)].

No flags are changed when the ranks, their order, or the arity changes. Construct along the unique chain of intermediate fields. At the last step, let L be the degree-l intermediate field for l=f/p, θ generate K/L, and write a=A l+r with 1≤r≤l. Put W_a=(⊕_{j<A} Lθ^j) ⊕ W'_r θ^A, where W' is the preceding flag. The base f=1 is immediate.

For a list write B=Σ A_i. In the product span every degree j<B occurs with a full coefficient L: choose exponents e_i≤A_i summing to j, then at least one is below its top, and multiplying that full L by any nonzero coefficients from the other selected blocks spans L. The top coefficient space at degree B is exactly the span of the products of the W'_{r_i}. If B≥p the first p full blocks already give all of K. Otherwise all blocks involved are in the L-basis, so the result is exactly W_{B l+M'}, where M' is the lower-list rank. For each h|l, ceil(a_i/h)=A_i l/h+ceil(r_i/h), and the only additional term of the minimum is f, from h=f. This proves the formula including its saturation.

For pairs this flag realizes the cited optimal lower bound. It also realizes the minimum for any number of factors: alternatively compute the displayed M by recursively applying the pair operation, since equality of actual *subspaces* holds at every step and the pair minimum is monotone in each variable. For the multiplier stabilizer of W_a (a>0) the field degree is p^{v_p(a)}: W_a is a union of whole prefix blocks over that degree's subfield, and a larger stabilizer degree would have to divide a. This multiplier ring is intrinsic to the marked subspace, unlike the chosen power-basis coordinates.

## Exact dichotomy for split orders

For a DVR order with finite residue fields, the usual eventual-full, identity, and e-step monotonicity conditions are necessary on its leading ranks, as are the optimal pair lower bounds of Eliahou–Kervaire–Lecouvey. If f is a prime power or 1, those tests are sufficient in the split chart k[[π^e]]⊂K[[π]]: use W_{a_i} as the coefficient space at depth i. No classification of all orders with those ranks is implied, and necessity in a general DVR chart does not assert the split construction lifts there.

If f has two distinct prime divisors p<r, sufficiency fails even with e=1. Use the sequence

    1, p, p, r, r, r, r, f, f, … .

For the pairs still landing below degree 7, the degree-p and degree-r subfields witness minimum p for (p,p), r for (p,r), and r for (r,r), by placing the smaller dimension in the larger field in the mixed pair. These values are optimal by the maximum-dimension bound. However V_1=V_2 would be a subfield of degree p, and V_3=V_6 a subfield of degree r, since the plateaus contain 1, are nested, and multiplication makes them closed. The forced containment V_1⊂V_3 contradicts p∤r. Consequently a simultaneously optimal full flag cannot exist for mixed f either: normalize its first line to k and use the two diagonal minima to force incompatible fields. This is exactly the difference between pair optimization and gluing.

## Replay

584 triple tests in the binary residue extensions of degrees 2, 4, 8 compare both rank and product subspace, using F_256 modulo x^8+x^4+x^3+x+1.

```js
function check(){
const mul=(a,b)=>{let out=0;for(;b;b>>=1){if(b&1)out^=a;a<<=1;if(a&256)a^=283}return out};
const pw=(a,n)=>{let b=1;for(;n;n>>=1,a=mul(a,a))if(n&1)b=mul(a,b);return b};
function flag(d){if(d===1)return [1];let l=d/2;
 const t=Array.from({length:256},(_,i)=>i).find(i=>pw(i,1<<d)===i&&pw(i,1<<l)!==i);
 const b=flag(l);return [...b,...b.map(x=>mul(x,t))];
}
function rank(v){let b=Array(8).fill(0),r=0;for(let x of v)for(let k=7;x&&k>=0;k--)if(x&(1<<k)){if(b[k])x^=b[k];else{b[k]=x;r++;break;}}return r;}
let n=0;
for(const f of [2,4,8]){
 const W=flag(f);
 if(rank(W)!==f)throw Error("basis");
 for(let a=1;a<=f;a++)for(let b=1;b<=f;b++)for(let c=1;c<=f;c++){
   const v=[];for(let x of W.slice(0,a))for(let y of W.slice(0,b))for(let z of W.slice(0,c))v.push(mul(mul(x,y),z));
   let want=f;for(let h=1;h<=f;h*=2)want=Math.min(want,(Math.ceil(a/h)+Math.ceil(b/h)+Math.ceil(c/h)-2)*h);
   if(rank(v)!==want||rank([...v,...W.slice(0,want)])!==want)throw Error("product flag");n++;
 }
}
return n;
}
if(check()!==584)throw Error("check count");
```

## Research connections
- The [intrinsic centralizer of the Weyl cover](https://github.com/eliottcassidy2000/each-problem/commit/bb18e108738e90519878b494d02cfe994e622758) recovers the coefficient field by fixing marked operators. Here the preserving multiplier ring recovers the intermediate field from a single marked subspace; this is not a Weyl index theorem or an Aut-tower rung.
- The [Bruhat/H-DAG lattice test](https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067) suggests distinguishing a chain of nested lifts from arbitrary lattice structure. A divisor diamond here supplies the incompatible pair of fields.
- The [thirteen-adic reflection seam](https://github.com/eliottcassidy2000/math/commit/f0dfd4be0df7f3fe334963e35799ca71752abc1e) carries one chosen support through all precisions. The power-tower flag likewise fixes one set of named charts before reading all products.
- The [three equal Mondrian projections](https://github.com/eliottcassidy2000/math/commit/32dfc9f3532c2c54ec6e3b0695bc1a4ed684a514) lose the incident cube corner. The mixed-degree profile loses which intermediate field realizes each small product.

Next test: does a named family of additive stabilizer lattices suffice to glue mixed-degree profiles, or are intersections of *marked* leading spaces independently needed? This is a local algebra theorem and does not construct an absolute shtuka.
