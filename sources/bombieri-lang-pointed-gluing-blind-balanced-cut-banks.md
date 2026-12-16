# A blind bank for repairing fixed-root donor gluing

The [pointed CRT obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb363f171f40343da8416032cbad792160745fe2/sources/bombieri-lang-pointed-mixed-crt-gluing-obstructions.md) has two shores A,Z, each of size at least two, outside the fixed root. The [local defect test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/072a6c0a1df4ffc1ef6231571137f047b2da8629/sources/bombieri-lang-pointed-crt-unique-bad-root-balanced-quadruple.md) detects it on an unrooted four-leaf subset iff that subset has two vertices in each shore. If the tester knows the shores, one such test suffices. Instead require the extra four-leaf tests be fixed before the shores are revealed. Equivalently the chosen 4-sets must bisect every bipartition of the m leaves having at least two vertices on each side. (Pointed five-vertex tests on the corresponding sets plus the root are another implementation.)

There is an incidence lower bound **ceil(binom(m,2)/5)** for m≥5, stronger than the obvious pair-cover bound ceil(binom(m,2)/6). Equality before rounding is possible only when **m≡1 mod 5**. For even m=2k, using the unions of any two of k disjoint pairs gives **binom(k,2)** tests. The exact numbers at m=4,5,6,7,8,10 are **1,3,3,5,6,10**. This counts extra tests after the pointed pass, not the number of scalar lifts.

## Why a pair design is insufficient

Taking one side to be a pair shows that every pair of leaves must lie in at least one chosen four-set. For any chosen block B, take one side to be any triple T⊂B. A different block must contain exactly two vertices of T: B itself contains all three and detects nothing. Hence among B's six pairs at least two different pairs are repeated elsewhere. Summing over b blocks, there are at least 2b incidences of repeated pairs. A pair repeated d≥2 times costs d−1 extra incidences, at least d/2, beyond its first use. Thus at least b of the 6b incidences are excess, proving the lower bound.

At equality every block has exactly two repeated pairs, each repeated exactly twice. The two pairs must be disjoint to hit all four triples in the block. For a fixed leaf v, if r repeated pairs contain v, they occur in exactly 2r blocks, with no double count since the repeated pairs in a block are disjoint. Each such block contributes two unique pairs containing v, so m−1=r+4r. This proves the congruence. It upgrades the ceiling lower bound at m=5 and m=10.

In particular even the 13 lines of PG(2,3) fail, though they cover every pair exactly once. On the 13 leaves they miss precisely 65 cuts up to complement: 52 collinear triples and the 13 whole lines. The exact check is below.

## Pair-bank construction

Partition even m into pairs and query every union of two pairs. If two pairs are mixed, use those two. If at most one is mixed, both colors must occur in monochromatic pairs because each shore has at least two vertices. Take one pair of each color. This gives the requested 2+2 test. For odd m=2k+3 with k≥2, keep a triple aside, start with all pair unions, and for each physical pair add its unions with two of the triple's three pairs. Choose the omissions so every triple pair occurs somewhere. If the pair unions fail, all monochromatic pairs (if any) have the same color and at most one physical pair is mixed. A cut with two vertices of the other color in the reserved triple is caught by one of its pair unions with a monochromatic pair, except potentially when there is exactly one mixed physical pair and all other physical pairs use the majority color. In that case, if the triple is mixed, use a mixed pair in the triple with the mixed physical pair instead. If the triple is monochromatic and has the minority color, any reserved two-set paired with a monochromatic majority pair works. If the triple has just one minority vertex, then the mixed physical pair must exist; the same mixed-pair argument works. This gives binom(k,2)+2k extra tests. Explicit small masks also verify the sharp cases.

```js
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const verify=(m,F)=>{
 const U=(1<<m)-1;
 if(F.some(x=>pop(x)!==4))throw Error("block");
 for(let A=0;A<=U;A++)if(pop(A)>=2&&pop(U^A)>=2&&!F.some(x=>pop(x&A)===2))throw Error([m,A]);
};
for(const [m,F] of [[4,[15]],[5,[15,27,23]],[6,[15,51,60]],[7,[15,23,120,99,108]],[8,[15,51,60,195,204,240]],[10,[15,51,195,771,60,204,780,240,816,960]]])verify(m,F);
const P=[[1,4,7,10],[0,4,5,6],[3,4,9,11],[2,4,8,12],[0,1,2,3],[1,6,9,12],[1,5,8,11],[0,10,11,12],[3,6,8,10],[2,5,9,10],[0,7,8,9],[2,6,7,11],[3,5,7,12]];
const D=P.map(L=>L.reduce((m,i)=>m|(1<<i),0)), H={};
for(let A=0;A<8192;A++)if(pop(A)>=2&&pop(A)<=6&&!D.some(b=>pop(A&b)===2))H[pop(A)]=(H[pop(A)]??0)+1;
if(JSON.stringify(H)!=='{"3":52,"4":13}')throw Error(H);
```

The result is a fixed-menu combinatorial cost in the bounded affine chart, not a proof about global shtuka descent.
