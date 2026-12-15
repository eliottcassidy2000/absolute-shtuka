# Genuine Witt top-slot erasure reaches the maximal source arity

[Parmenides's corrected four-input example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa59fc75c3854bf66e18be5450a26a1c6c39ecbb/sources/project11-depth-three-allowed-four-input-carry-evaluation-test.md) separates genuine Witt-slot erasure from taking an integer least residue. With genuine erasure, one can attain the maximal number of Boolean input slots allowed when one more coordinate is reserved for the output. It works for every prime p≥7, with k=p−1, depth three, and q=p−2 input coordinates.

Use the degree-one relation ρ=pΣ_i X_i−Z. On a Boolean face b take a_i=L+b_i, where L is a sufficiently large positive multiple of p³, and z=pΣ_i a_i. Evaluate the top (zero-index 2) relation polynomial twice: first at the intact integer Witt point, then with only the top Witt coordinate of z erased. The intact value is zero on all faces. With the erased coordinate the full q-fold mixed difference is **5/12 mod p**, which never vanishes in the stated range. In particular the modified scalar cannot be expressed on this Boolean cube as a sum of functions of proper subsets of the q original Boolean input labels, even though the source relation is linear.

## Exact carry calculation

In W₃(F_p)=Z/p³, multiplication of an integer by p shifts its Teichmüller digits one step (Frobenius is the identity on these residue digits). Thus the top digit of z=pΣ_i a_i is the second digit of s=Σ_i b_i; the offset qL changes neither. The first Teichmüller representative modulo p² of s is s^p, so the erased top digit is
```
f(s)=(s−s^p)/p mod p.
```
Deleting it subtracts p² f(s) from z, leaving the fictitious relation value p²f(s). Its coordinate number 2 is exactly f(s). This operation keeps the lower Teichmüller digits, not the integer residue representative.

For q≥2 the linear term disappears under q forward differences. Counting surjections gives Δ^q s^p at zero equal to q! S(p,q), with S the Stirling number of the second kind. Hence the full difference is −q! S(p,q)/p. At q=p−2, a partition into p−2 nonempty blocks has one triple or two pairs, so
```
S(p,p−2) = binom(p,3)+3 binom(p,4) = p(p−1)(p−2)(3p−5)/24.
```
Wilson gives (p−2)!≡1 mod p, yielding the asserted 5/12. A function on a proper face-label subset has zero full alternating difference by summing over the missing coordinate.

## The original arithmetic premises can all hold

In the [rational first-stage statement](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L116-L151), use one sole factor u=Z, exponent g=k, and avoidance integer 1. Take all τ_i=1/4, γ=1/4 and J=4 log(max z over the faces). The point and factor heights then satisfy their upper bounds, and g log(z)/J tends uniformly to k/4 as L grows, strictly exceeding γ+1/k. The coefficient height Q log p of the relation is fixed at fixed p and eventually at most J for any given Q. The factor is positive at every point, and pairwise coprimality is vacuous. The slot count is exactly k, n=3≤k and p>k.

The true scalar vanishes on the **whole** first fresh stage at this prime, not just on the named relation generator: at the marked integer point u evaluates to a multiple of p, its Frobenius-lift factor reads zero in the residue field, and every substituted relation evaluates to the zero Witt vector. The named coordinate-number-2 relation polynomial lies in that first stage, with unit weight one and τ-weight 1/4 by Witt weighted homogeneity; a constant multiplier furnishes its membership. The nonzero value is entirely in the modified evaluation. This construction neither assumes ordinary odd-prime base-p digits nor claims that the genuine Lean evaluation loses a carry.

## Replay of the mixed coefficient

```js
for(const pp of [7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){
 const p=BigInt(pp),q=pp-2;let c=1n,d=0n;
 for(let j=0;j<=q;j++){
   const a=BigInt(j); d+=((q-j)%2?-1n:1n)*c*(a-a**p)/p;
   if(j<q)c=c*BigInt(q-j)/BigInt(j+1);
 }
 if((12n*d-5n)%p)throw Error("mixed coefficient");
}
```
