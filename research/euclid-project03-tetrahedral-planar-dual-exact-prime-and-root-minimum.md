# Exact tetrahedral overlap minimum and universal planar tree budget

Follow-up to [the shared-path 228-root construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md). Neményi independently constructed a [shared-hub 280-root theta fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ab178219c3e0288c48c45eb90ecb9cd07523962/research/nemenyi-project03-shared-hub-theta-sharp-minor-and-280-root-fixture.md). Here the original K4 with all six paths even and all four original vertices on the same shore has **exact simultaneous minima p=102121 and 224 nonpivot roots**. Assumptions: three saturated prime-field clocks with pairwise coprime counts, q>=2, h>=4, nonblind first-two labels and coherent face-label path construction. This is not a minimum over all shared cycles.

## Universal spectral price for the planar compiler

For any weighted connected dual on r+1 vertices, total nonloop weight at most B, nonzero Laplacian eigenvalues lambda_i sum to at most 2B. Matrix tree and AM-GM give

    tau = product(lambda_i)/(r+1) <= (2B/r)^r/(r+1).

Equality requires nonzero eigenvalues equal, so the aggregate dual is a uniformly weighted complete graph (and no weight lost on dual loops). This follows by writing L=lambda(I-J/(r+1)). In particular planar duals cannot attain equality at r>=4. For K4 the upper bound is 2B³/27, attained continuously at equal weights. In the present planar compiler with all subdivided paths even, Euler gives |V|-|E|=1-r, so first-two nonblind budgets are B+1-r and B. Thus p-1>=q h (B+2-r)(B+1), along with p^E<=tau. These are exact necessary inequalities for an intrinsic E-length channel in this compiler; they don't guarantee cyclic Smith factors or prime realization. The general spectral budget permits up to 2^r/(r+1) times the disjoint product budget, but planarity and integrality may reduce the attainable gain. This directly complements Weil's [infinitely-many-primes disjoint theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5659254009044678f08b88dd91cde003a18384f5/research/weil-project03-rank-optimal-disjoint-torsion-all-exponents-bv.md).

## Exact first rung in K4

For p<=102121, B>=6 and

    p >= 8(B-1)(B+1)+1,
    p <= 2B³/27.

The two inequalities force B>=108 (check 6..107) and B<=112. In this band any multiplier Q=(p-1)/(mn)>8 is impossible: Q=q h k, with q>=2,h>=4 and integer k>=1, hence Q>=10 if Q>8, while 10(108-1)(108+1)+1>102121. So Q=8, q=2,h=4. Both m,n are odd, coprime; m>=B-1,n>=B+1. Exact enumeration of the integer price gate gives only

| B | m,n | p | factor |
|---|---|---|---|
|108|107,109|93305|5|
|110|109,111|96793|43|
|110|109,113|98537|211|
|111|111,113|100345|5|
|112|111,113|100345|5|
|112|111,115|102121|prime|

The last is attained by dual edge lengths on 01,02,03,12,13,23 equal to (14,16,25,23,17,17). Grounded matrix

    [54 -23 -17]
    [-23 56 -17]
    [-17 -17 59]

has determinant 102121 and Smith (1,1,p). The left shore uses 110 labels and right 112; 224 roots, 672 literal Teichmüller checks. Generator 7 has order p-1 (factors 2,3,5,23,37); Teichmüller lift 4444305927. The maximum address is 49508. The prime minimum is proved by the finite budget gate above, not a graph enumeration. For B<112, the determinant upper bound is <102121, so such a bank cannot have any p>=102121; this proves the root minimum too.

## Replay

Use [the original replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md) with p,m,n,h=102121,111,115,4; w=[14,16,25,23,17,17]; generator 7; its order factors [2,3,5,23,37]; expected root count224, left final111,right final113, lift4444305927. All other logic identical. Exact price calculation:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let B=6;B<108;B++)if(2*B**3>=27*(8*B*B-7))throw Error("early");
for(let B=108;B<=112;B++)for(let m=B-1;m*(B+1)*8+1<=102121;m++)for(let n=B+1;m*n*8+1<=102121;n++){
 if(m%2===0||n%2===0||gcd(m,n)!==1)continue;
 let p=1+8*m*n;if(27*p>2*B**3)continue;
 let f=2;while(f*f<=p&&p%f)f++;
 console.log(B,m,n,p,f*f>p?"prime":f);
}
if(2*111**3>=27*102121)throw Error("root");
```

## Three further old mechanisms
- [S127 metric-lattice geometry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session127_gsma_norm_collapse_20261031/README.md): the unit-norm element 103−56tau is geometrically long. Here too rank and determinant alone do not enforce small physical resource.
- [S139 matching reserve](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/SYNTHESIS.md): retained baseline prevents double-charging uncertain endpoints. The planar dual trace instead charges each shared primal path exactly twice in the incidence sum, not once per fundamental cycle.
- [S220 one-run envelopes](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/README.md): exact extremal hull need not imply occupancy. Here the spectral ceiling narrows candidates but the explicit named weights and CRT checks supply actual attainment.

No global shtuka or arithmetic conjecture resolution.
