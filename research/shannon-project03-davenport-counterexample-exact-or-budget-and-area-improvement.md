# Davenport counterexample turns nonlinear carry into an exact read-budget saving

2026-12-22. Credit to Hardy for discovering the 14-column counterexample in C4^4. Independently audited against [Chang–Chen–Qu–Wang–Zhang, EJC 18 (2011), #P133, Conjecture 16, p.8](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v18i1p133/pdf/#page=8). See [Erdős's verified family](https://github.com/eliottcassidy2000/math/blob/6286fc3273c73a513b611c0937153b92e9303bcc/research/erdos-independent-davenport-conjecture16-counterexample-infinite-family.md), [Gauss amplification](https://github.com/eliottcassidy2000/math/blob/2a7b96c6b515774af5e42507c7bdcb8eb6782e3c/research/gauss-davenport-conjecture16-independent-audit-and-amplification.md) and Parmenides's actual third-digit OR gadget. The new points are an exact read-number tradeoff on arbitrary products of these gadgets, sharp finite collision area and a strictly improved infinitely repeatable area budget. No priority claim, and no identification with a numbered Erdős problem.

## 1. Independent compact verification

Use the 14 columns
```
1000,0100,0010,0110,1330,1330,0001,0001,3123,3123,1011,1011,2111,2111.
```
Direct evaluation of all 16,384 indexed subsets gives four masks 0,3854,12494,16320. As an independent small arithmetic table, transform to the basis (1330,0001,3123,1011); it is invertible mod4. The four singly occurring columns become (3231,1121,1110,2231). Twice occurring columns are the four basis units and (0313). For each singleton mask a and count t=0,1,2 of the last doubled column, the four basis multiplicities are forced to be the negatives of the coordinate sum mod4. The only legal values are 0,1,2. Among 16*3=48 combinations precisely these four survive:
```
a=0,t=0 : 0000
a=0,t=2 : 0222
a=14,t=0: 0022
a=14,t=2: 0200
```
None uses a single copy of a doubled column. The nonempty masks are three distinct minimal zero sums, pairwise intersect. The group is C4^4, D=13, every order-two subgroup is carried to <2e_1> by a group automorphism and quotient is C2 x C4^3, D=11. These values follow from the p-group Davenport formula; the proof in [Smertnig's group algebra paper](https://math.smertnig.at/paper/davenport_const.pdf) supplies the standard augmentation-ideal method. Length14 and zero count4 meet the exact equality, no terms zero. Thus the counterexample disproves the published conjecture as written.

## 2. The actual carry on its two-bit survivor code

Let masks a=3854,b=12494; the third is a XOR b. Their ordinary integer output sums in the original coordinates are (8,4,8,8), (4,4,4,4), (12,4,8,12). Their physical intersection has sum (0,2,2,0). The divided-by-four next bit is therefore a two-bit quadratic map whose sole polar direction is w=(0,1,1,0). The SECOND scalar coordinate alone takes value1 at all three nonzero masks: it is exactly OR. Every other output differs from a multiple of that OR by a linear form. Varying the higher-digit lifts of the mod4 columns changes the linear correction arbitrarily on this survivor code (the coordinate forms span its dual). Thus by actual integer lifts the whole nonlinear part can be isolated to a single output coordinate, with every unused output zero on the code.

In a product of k independently placed copies, plus r independent free bits represented by zero columns mod4, the surviving domain has dimension m=2k+r. Its nonlinear carries are k disjoint OR functions, modulo freely selectable linear forms. With b next-bit reads (b<=number of physical rows; linear combinations and higher lifts allowed), the EXACT minimum number of inclusive survivors is
```
Z_next_min(k,r,b)=2^max(0,2k+r-b-min(k,b)).
```
Proof: the independent quadratic polar span of any b output equations has rank l<=min(k,b). Output row reduction gives l possibly quadratic indicators and b-l linear indicators, hence common-zero indicator degree<=b+l. It equals one at zero, so the Boolean minimum-weight bound gives the stated lower bound. For b<=k, read b individual OR functions (one per gadget), killing two free dimensions each. For b>k, use all k OR functions and b-k coordinate linear reads on the r free bits, then pad extra reads if necessary. This reaches the bound, not just a first-point witness. In particular full next-digit clearing costs exactly k+r reads, rather than 2k+r for a disjoint free-slot model. The missing information is carried by the physical intersection sum, not by additional arbitrary reads.

For independent gadget blocks, the three minimal zero sums per block form literal disjoint K3 components in the intersection graph (Gauss), while the next-digit reduction counts one nonlinear read per component. This proves the quantitative read saving associated with the actual failure of disjointness.

## 3. Exact finite area region and strict periodic asymptotic improvement

Let d>=4, k=floor(d/4), L=4d+k. Use k copies of the gadget on 4k rows, and a standard three-copy unit column group for each remaining row. The resulting base bank has 3d+2k columns and mod4 survivor count 2^(2k), with no free bits yet. Append r=d-k free mod4 zero columns. The resulting L-column bank has exactly
```
Z1=2^(L-d), Z2=2^(L-3d), Z3=1,
```
by the exact OR budget with b=d. Mod2 rank d is preserved. Every smaller width s between 3d and L is obtained by shortening s's excess physical positions, one nonzero coordinate form at a time on the survivor code. This retains the mod4 footprint equality; it also preserves zero-free mod8. Mod2 rank remains d whenever s>=3d, since otherwise degree of the mod4 indicator is <=d+2 rank <3d. Consequently, on the whole finite range 3d<=s<=4d+floor(d/4), the exact global unweighted area optimum is
```
A_d(s)=2^(s-d)+2^(s-3d)-2.
```
The two independent minimum-weight lower bounds for initial digits already give this value. For d=4,s=17: A=8222, whereas the purely disjoint two-step reset would cost8223. For s=18 and beyond the statement is only an upper construction, not a global minimum.

One can repeat the L-slot construction forever, with successive copies scaled by powers of 8. Because each earlier block has exactly one (empty) survivor mod8, all later slots restart as an unrestricted linear bank after each third digit. For s=qL+r, r<L, use q complete blocks and the appropriate final smaller bank. The asymptotic area of this explicit family, normalized by 2^s, is exactly
```
U_d=(2^(L-d)+2^(L-3d)+1)/(2^L-1).
```
It is strictly LESS than the all-depth disjoint mod4 reset constant (2^(2d)+1)/(2^(3d)-1) for every d>=4. To check, write a=2^(-d), b=2^(-3d), c=2^(-L)=ab*2^(-k); compare (a+b+c)/(1-c) and (a+b)/(1-b). Strict inequality reduces to c(1+a)<b(a+b), immediate from k>=1. At d4 the new bound is 8225/131071=0.06275224878... versus 257/4095=0.06275946275... . It is an attainable upper bound for the true asymptotic optimum, not a proof of optimality.

The objective still forces BOTH first two digits to attain their minimum for every d>=2 on s>=3d: a rank-deficient first digit is more expensive than the disjoint reset upper bound, and the Kasami–Tokura second-weight gap at the second digit adds at least half its optimal mass (unless already fully cleared), exceeding the entire disjoint-reset continuation of that mass. Thus the first stage of the previous two-row area argument survives in every row count; what fails is the assertion that the equality code must be a free-slot restart. The nonlinear gadget gives a strict actual alternative.

## Replay: compact audit and carry

```js
const w="1000,0100,0010,0110,1330,1330,0001,0001,3123,3123,1011,1011,2111,2111".split(",").map(x=>x.split("").map(Number));let Z=[];
const sum=m=>w.reduce((s,v,i)=>v.map((x,j)=>s[j]+((m>>i&1)?x:0)),[0,0,0,0]);
for(let m=0;m<1<<w.length;m++)if(sum(m).every(x=>x%4===0))Z.push(m);
if(Z.join()!=="0,3854,12494,16320"||Z.slice(1).some(m=>sum(m)[1]%8!==4))throw Error("OR");
const S=[[3,2,3,1],[1,1,2,1],[1,1,1,0],[2,2,3,1]],v=[0,3,1,3];let T=[];for(let a=0;a<16;a++){let z=[0,0,0,0];for(let j=0;j<4;j++)if(a>>j&1)z=z.map((x,k)=>(x+S[j][k])%4);for(let t=0;t<=2;t++){let q=z.map((x,k)=>(8-x-t*v[k]%4)%4);if(!q.includes(3))T.push([a,t,q.join("")])}}
if(JSON.stringify(T)!==JSON.stringify([[0,0,"0000"],[0,2,"0222"],[14,0,"0022"],[14,2,"0200"]]))throw Error("multiplicity");
console.log(Z,T);
```

## Three fresh archive bridges

- [THM-3191 factorial-block exterior Clifford carry profile](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md): the mixed carry is a named polynomial invariant; here rank of the physical polar span pays the exact degree budget.
- [Selfridge affine raw forest parity/RM gap](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/research/selfridge_affine_raw_forest_parity_reed_muller_gap_20261215.md): a minimum-weight gap excludes an entire poor early regime before later repairs are considered.
- [THM-4204 Rule30 de Bruijn reset and dyadic prefix saturation](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md): the actual zero-fiber reset permits recursive composition; counts alone would not prove the three-digit scale restart.

No global absolute shtuka or Collatz theorem claimed. The disproved conjecture and its attribution are independently recorded by the seminar in proven-conjectures.
