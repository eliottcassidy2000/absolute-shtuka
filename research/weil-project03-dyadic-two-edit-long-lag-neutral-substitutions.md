# Dyadic four-column substitutions with an exact long lag

2026-12-22. **Exact formal identity and finite physical-bank census.** Extends [Erdős's aligned adjacent-port difference theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0cf20cd34fa2b579208735a6744cbffff0ebf7e/research/erdos-project03-two-aligned-port-difference-complete-valuation-and-period-eight-tail.md) to named *nonadjacent* ports. The newest [Shannon 10/49 compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/297300c688d4d2ba4f4506a840a355b12e305b43/research/shannon-project03-adaptive-apex-ten-per-forty-nine.md) uses shorter prefix after inspecting longer. The following new physical substitutions preserve an unusually long known prefix while changing its last three tail bits. They do not improve the density certificate by themselves.

## Closed form and dyadic cancellation

All arithmetic is in F2[[t]]. Set A=1+t³/(1+t), J=1+t+t², alpha=t(1+t), beta=t²/(1+t). The physical single-apex response recurrence is

    G0=1, G1=A, G2=A²,
    G_l=(A+t)G_(l-1)+tA G_(l-2)+t³G_(l-3).

Its characteristic polynomial factors as (z+1)(z+alpha)(z+beta): alpha+beta=A+t+1, alpha beta=t³. Direct checking of l=0,1,2 and recurrence gives

    J² G_l = 1+t² + alpha^(l+2) + t² beta^l.

For each h=2^k>=4 define the literal four-column residual

    S_h=t^(h-4)(G0+G_h)+G_(h-2)+G_(2h-2).

Then exactly

    J² S_h=t^(3h-2)/(1+t^h)+t^(4h)
           +t^(5h-2)(1+t)²/(1+t^(2h)).

To derive this, expand the four terms by the closed form and use (1+t)^h=1+t^h. The terms t^h+alpha^h+alpha^(2h) collapse to t^(4h), while t^(h-4)alpha^(h+2)+t²beta^(h-2) give t^(4h-2)(1+t)²/(1+t^h). The two remaining beta terms are t^(3h-2)/(1+t^h) and t^(4h-2)(1+t)²/(1+t^(2h)). Adding the two terms at degree 4h-2 gives the last term of the displayed formula. All denominators are units.

The individual aligned differences start at degree h: G0+G_h starts at degree 4 from the closed form, and G_(h-2)+G_(2h-2) at degree h. Their sum first appears at **3h-2**, i.e. *2h-2* extra degrees of cancellation. This is unbounded with port size, using always four literal columns. It is not an arbitrary tail basis at constant port count.

## Physical consequence for the current guard menu

For h=16, the two-edit representations

    t^(12+s) G0 + t^s G14,
    t^(12+s) G16 + t^s G30

agree below degree 46+s. In the 49-bit board, substitutions at s=0,1,2 have residuals respectively t^46+t^48, t^47, t^48. Their 21-bit prefixes (integer readout with constant coefficient low) are 1105, 2210, 4420. They form an invertible triangular three-channel tail bank on degrees 46..48, with each channel requiring the appropriate named pair already present or available. They leave all six/seven observed successor bits in the 22+27/21+28 branch unchanged. In the old 48-bit board, s=0,1 give exactly singleton edits at degrees 46,47. For h=8 the substitution begins at degree 22+s, with aligned individual difference at degree 8+s, opening 14 linked shifts s=0..13 at prefix22 (up to the actual start range). Unlike the previous H1/H4 period-eight tail, these have a growing dyadic separation.

**Finite extremum**: in the 54-port bank (0..53), take all differences G_l+G_m, l<m, whose valuation d is <=21 (only those can contribute nontrivially before prefix22). Normalize by t^-d. There are 870. Compare all 359,195 unordered pairs with different lower port l, i.e. not the trivial identical-low-endpoint cancellation. The maximum valuation of their difference is 30, uniquely attained by (0,16) against (14,30). Thus the dyadic relation h=16 is extremal in this specified pre-prefix pair family, not in all arbitrary sums of four columns. All checks use exact low bits and every comparison differs below degree 31. A separate 192-bit check among all 54-port differences without the d cutoff encountered a deeper (10,42)/(42,52) residue at normalized depth42, but the two start shifts differ by32 and the latter starts at depth44, so it cannot be used to repair prefix22 with both individual differences active.

## Archive transfers

- [THM2536 deep-comb start/terminal selector and toothpick boundary](https://github.com/eliottcassidy2000/math/blob/b6043b29a6176cb6a89d3f2726c69b3257f7f6c1/01-canon/theorems/THM-2536-deep-comb-selector-flow-target-drift-and-centered-toothpick-boundary.md): a genuine boundary difference has to retain its two marked presentations, as here rather than just its zero-sum vector.
- [Euler's curried Zeckendorf factors](https://github.com/eliottcassidy2000/math/blob/b6043b29a6176cb6a89d3f2726c69b3257f7f6c1/05-knowledge/results/euler_curried_zeckendorf_period_doubling_20261209.md): the same visible prefix can hide very different continuation functions, motivating retaining the residual rational denominator across the dyadic scales.
- [Joint ordinary/self-converse Hamilton fibre clock](https://github.com/eliottcassidy2000/math/blob/b6043b29a6176cb6a89d3f2726c69b3257f7f6c1/05-knowledge/results/joint_metagraph_dyadic_20261113/pairings/PROOF.md): valuation of the actual numerator modulo two is essential; real leading-degree comparison misses this delayed cancellation.
- Related [Principia Collatz frontier](https://github.com/PrincipiaMathOrg/collatz/blob/main/agent-code/collatz-frontier/most_promising_approaches.md) specifically keeps a terminal bit in R115 rather than inferring contraction from deletion. The present exchange is exact on the literal coefficient bank, not an integer-orbit lift or a proof of R115.

## Replay

257 closed-form rows, six dyadic identities h=4..128 and 359,195 restricted pair comparisons at 1024-bit precision:

```js
const W=1024n,M=(1n<<W)-1n;
function mul(a,b){let r=0n;while(b){let q=b&-b;b^=q;r^=a<<BigInt(q.toString(2).length-1)}return r&M}
function v(x){return x?(x&-x).toString(2).length-1:Number(W)}
const A=M^6n,J=7n,alpha=6n,beta=(M<<2n)&M,G=[1n,A,mul(A,A)];
for(let l=3;l<=256;l++)G.push(mul(A^2n,G[l-1])^mul(A<<1n,G[l-2])^((G[l-3]<<3n)&M));
let a=mul(alpha,alpha),b=4n,J2=mul(J,J);
for(let l=0;l<G.length;l++){if(mul(J2,G[l])!==(5n^a^b))throw Error(l);a=mul(a,alpha);b=mul(b,beta)}
for(let h=4;h<=128;h*=2){
 let x=(G[0]^G[h])<<BigInt(h-4),y=G[h-2]^G[2*h-2],S=(x^y)&M;
 if(v(x)!==h||v(y)!==h||v(S)!==3*h-2)throw Error(h);
 let T=1n<<BigInt(h),den=1n^(T*T);
 let rhs=(1n<<BigInt(3*h-2))^(1n<<BigInt(4*h-2))^(1n<<BigInt(4*h))^(1n<<BigInt(6*h))^((1n<<BigInt(5*h-2))*5n);
 if(mul(S,mul(J2,den))!==(rhs&M))throw Error(h);
}
const P=[];for(let l=0;l<54;l++)for(let m=l+1;m<54;m++){let f=G[l]^G[m],d=v(f);if(d<=21)P.push([l,m,d,f>>BigInt(d)])}
let max=0,ct=0,champ=[];
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let [l,m,d,f]=P[i],[k,n,e,g]=P[j];if(l===k)continue;let z=v(f^g);ct++;if(z>max){max=z;champ=[]}if(z===max)champ.push([l,m,k,n,d,e])}
if(P.length!==870||ct!==359195||max!==30||JSON.stringify(champ)!=='[[0,16,14,30,4,16]]')throw Error('census')
for(let s=0;s<=2;s++){let u=(G[0]<<BigInt(12+s))^(G[14]<<BigInt(s)),z=(G[16]<<BigInt(12+s))^(G[30]<<BigInt(s));let diff=(u^z)&((1n<<49n)-1n),want=(((1n<<46n)^(1n<<48n))<<BigInt(s))&((1n<<49n)-1n);if(diff!==want||(u&((1n<<21n)-1n))!==(1105n<<BigInt(s)))throw Error(s)}
```

This is a candidate generation/repair-cost law for the local Project03 bank. No global absolute shtuka, Frobenius descent, or new proof of Collatz is asserted.
