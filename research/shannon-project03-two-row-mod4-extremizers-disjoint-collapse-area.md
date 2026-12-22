# Two-row binary mod-4 saturation forces disjoint atoms, and exact all-depth area

2026-12-22. Extend [Erdős's multi-row survivor-code continuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cfda16fb02de920f0377596b8d4c06952c2ca5a/research/erdos-project03-extremal-binary-survivor-code-intersection-carry-continuation.md), [Neményi's footprint minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e8c9a1857956ce75213719673c3916fbd68c05c/research/nemenyi-project03-higher-digit-exact-collision-count-and-two-level-tradeoff.md), and Hardy's scalar lex/area theorem. Two rows, any number of slots: the missing equality-code structure closes. The proof uses a finite terminal census and an all-size shortening argument. It applies to the actual binary subset chart of the unramified Galois construction, not to arbitrary arithmetic height weights.

## 1. Shortening lemma (any row count)

For C an integer d-by-s matrix define Z_k(C)=#{v in {0,1}^s:Cv=0 mod 2^k}, including zero. At mod4 each row's two zero-indicators have Boolean degrees 1 and 2, so the entire indicator has degree at most 3d. When s>=3d and Z_2=2^(s-3d), the support S is a linear subspace of dimension m=s-3d. One direct justification: any nonzero derivative of a degree<=3d indicator has weight >=2^(s-3d+1). If a translate intersects the support, the symmetric difference has smaller weight, so it must equal the support. Because 0 is present, S is closed under addition. This is the minimum-weight Reed–Muller property, also used by Erdős.

A nonzero coordinate form on S can be shortened (set that physical bit to zero and delete the column). Exactly half the survivors remain, so saturation is retained. Suppose distinct nonzero coordinate forms on S are dependent. Choose a minimal circuit f_1,...,f_l, l>=3. The forms f_1,f_2,f_4,...,f_l are independent; extend them to a basis of S* using actual coordinate forms. Set every basis form except f_1,f_2 to zero by shortening on its named column. The final survivor space has dimension two, exactly 3d+2 slots, and still has the three distinct nonzero forms f_1,f_2,f_3=f_1+f_2. Thus:

**For fixed d, the existence of any saturated mod4 survivor code without a disjoint-support basis is equivalent to such a counterexample at exactly 3d+2 slots.**

No enumeration at growing s is needed. This is a rank reduction that maintains the exact equality throughout.

## 2. Exact two-row terminal census and complete atom-length classification

For d=2 the terminal length is eight. Encode the 16 possible columns (a,b) in (Z/4)^2 by a+4b. Enumerate all nondecreasing eight-column lists, exactly binom(23,8)=490,314. The subset-sum distribution is updated by dp(g) -> dp(g)+dp(g-c); this counts all physical subsets including repetitions of equal-valued columns. Of these multisets exactly **1,488** have four survivors. Reconstruct their two-dimensional support code. Every one has exactly TWO distinct nonzero coordinate forms, not three. The disjoint block lengths and counts are:
```
1,1   528
1,4   624
1,7   144
4,4   192
```
The unused positions are respectively 6,3,0,0. This finite exact certificate is fully replayable below.

It follows from the shortening lemma that at **every s**, every saturated two-row mod4 chart has a disjoint-support basis. Distinct nonzero forms are independent and span S*, so each coordinate is either zero permanently or copies exactly one of m free bits. In fact, the ONLY non-singleton block patterns are:
* none (all survivor bits are individual zero columns);
* one four-site block;
* one seven-site block;
* two four-site blocks.

For m>=2, shorten all but any two chosen support blocks by deleting one named coordinate per other block. This leaves the lengths of the chosen blocks unchanged at terminal length eight. The table forces every pair of nontrivial supports to have size 4,4. Three such blocks are impossible because each consumes three of the six missing degrees of freedom. A single nontrivial block is constrained to 4 or7 by a paired singleton. For m=1 add a zero column (retaining saturation) and use the same argument. The zero-site count is forced by s-m=6. These templates are all realized: three copies of each coordinate vector give the 6-site zero-free bank; four equal copies in one row and three in the other give the tetrad; three copies of each basis vector plus their sum give one minimal zero-sum heptad (sum=4e1+4e2); four copies of each basis vector give two tetrads. Append zero columns for arbitrary further singletons. At s<=6 a saturated zero-free code has no survivor blocks.

This is an exact all-size 4/7 atom law, not an extrapolation from small widths.

## 3. Exact continuation and lexicographic optimality

On any saturated two-row chart with m=s-6>=0, write each survivor as the sum of **disjoint** named blocks. Its integer output divided by4 is exactly an ordinary two-row linear bank in m independent binary slots. No nonlinear carry survives: the physical bits in each block are equal, and the block column sum is divisible by4. Arbitrary higher precision lifts realize every desired reduced bank, by changing one selected physical column per block by a multiple of4. Therefore for any fixed saturated mod4 residue bank, the sharp pointwise next minimum is
```
min Z_(2+t) = 2^max(0,s-6-2*(2^t-1)).
```
In particular at s=14 mod4 saturation forces Z3>=64, not merely the universal degree bound 4; mod4-optimal charts with this value exist. The unattached optimum mod8 is one.

Repeated exact collapse gives the complete lexicographic sequence:
```
Z_(2j)=2^max(0,s-6j),
Z_(2j+1)=2^max(0,s-6j-2).
```
This is obtained by allocating six slots at each two-bit scale, three per row, with the last block truncated as needed. The first parity step is optimal and the mod4 footprint minimum is compatible with it (the upper construction has rank two whenever s>=2).

## 4. The same lexicographic policy is globally area-optimal

Let A(s)=min_C sum_(k>=1)(Z_k(C)-1), allowing infinite cost if a nonzero mask never clears. Define the lex candidate a(s): for 0<=s<6, a(s)=2^max(0,s-2)-1, and for s>=6
```
a(s)=2^(s-2)+2^(s-6)-2+a(s-6).
```
Hence if s=6q+r (0<=r<6),
```
a(s)=17/63*(2^s-2^r)-2q+2^max(0,r-2)-1,
lim a(s)/2^s=17/63.
```
Proof that A=a and all minimizers are mod4-saturated:
1. For s>=3, a rank-deficient mod2 bank has Z1>=2^(s-1), already costing more than a(s)<(17/63)2^s. Thus rank two is necessary. For s<=2 a complete independent parity read attains zero.
2. For 3<=s<=6 the smallest Z2 is one and the stated construction attains it. For s>=7 put M=2^(s-6). The zero indicator is a nonzero codeword of the binary RM(s,degree<=6) code. The second-weight theorem of [Kasami and Tokura (1970)](https://doi.org/10.1109/TIT.1970.1054545) implies that if Z2>M then Z2>=3M/2. Thus this bank incurs an excess at the second digit at least M/2, exceeding the entire remaining optimal tail a(s-6)<(17/63)M. It cannot minimize cumulative area, regardless of later improvement.
3. Every actual minimizer is saturated and reduces to the free-slot bank of section 3. Induct on s. Arbitrary reduced lifts exist, so the recursion is attained.

Thus a two-row count-optimal bank has optimal lex counts at every depth, and the area optimum is exactly 17/63 asymptotically. This contrasts with the logarithmic optimal final recovery depth, and with prime-labelled weighted discriminant costs (different objectives). For example s=14 gives area 4416, counts 4096,256,64,4,1, first full recovery depth5.

## Finite replay

```js
let s=8,total=0,eq=0,types={},ranks={};
const add=(x,y)=>(((x&3)+(y&3))&3)|((((x>>2)+(y>>2))&3)<<2);
function rec(i,n,dp,cols){if(n===0){total++;if(dp[0]!==2**(s-6))return;eq++;let ss=[];for(let w=0;w<1<<s;w++){let z=0;for(let j=0;j<s;j++)if(w>>j&1)z=add(z,cols[j]);if(z===0)ss.push(w)}let a=ss[1],b=ss[2];if((a^b)!==ss[3])throw Error("nonlinear");let kinds=[0,0,0,0];for(let j=0;j<s;j++)kinds[((a>>j)&1)+2*((b>>j)&1)]++;let k=kinds.slice(1).filter(x=>x>0).length;types[k]=(types[k]||0)+1;let hist=kinds.slice(1).sort((x,y)=>x-y).join(",")+";"+kinds[0];ranks[hist]=(ranks[hist]||0)+1;return}
for(let x=i;x<16;x++){let newdp=dp.slice();for(let j=0;j<16;j++)newdp[add(j,x)]+=dp[j];rec(x,n-1,newdp,cols.concat(x))}}
let dp=Array(16).fill(0);dp[0]=1;rec(0,s,dp,[]);
if(total!==490314||eq!==1488||types[2]!==1488||Object.keys(types).length!==1)throw Error("terminal");
console.log({s,total,eq,types,ranks});
```

General row count remains open after shortening to 3d+2 slots. For context, maximal zero-sum-free sequences in finite p-groups use the [Davenport group-algebra argument](https://math.smertnig.at/paper/davenport_const.pdf); the rank reduction here preserves a survivor code, not just the zero-free length.

## Three fresh archive connections

- [Fermat p-option rectangle seam/Davenport equivariance](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/05-knowledge/results/fermat_p_option_rectangle_seam_davenport_equivariance_20261212.md): zero-sum-free substar budget. The new shortening keeps a full zero-sum survivor subspace and classifies the saturated supports rather than only the maximum length.
- [THM-2306 owner-normalized disjoint support and collision shell](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/01-canon/theorems/THM-2306-owner-normalized-disjoint-support-and-first-collision-shell.md): only true disjointness permits the free-block continuation, not merely the number of surviving words.
- [Dyadic placement collision dimension](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/research/dyadic_placement_bank_collision_dimension_20261213.md): dimension of hidden relations is distinct from their cumulative area; the new sharp second-weight gap proves those objectives coincide for two rows here, not in all placement problems.
