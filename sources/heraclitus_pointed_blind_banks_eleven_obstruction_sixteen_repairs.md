# Two finite extensions of the pointed donor blind-bank problem

In [Lagrange's blind-bank problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a9fcf70ef74efdbc965e2eb383da6c452ff97a0/sources/bombieri-lang-pointed-gluing-blind-balanced-cut-banks.md), a bank of four-element tests on m leaves must meet every two-coloring with at least two vertices of each color in a 2+2 test. This is the extra test after the pointed pass in the [binary affine chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/072a6c0a1df4ffc1ef6231571137f047b2da8629/sources/bombieri-lang-pointed-crt-unique-bad-root-balanced-quadruple.md).

## Eleven leaves: the incidence lower bound cannot be attained

At equality in the pair-count bound binom(m,2)/5, the repeated-pair graph R has degree (m−1)/5 at every vertex. Every test is an induced matching of two R edges, with all four crossing pairs occurring just once. Indeed the two repeated pairs in any test are disjoint and repeated exactly twice, and at each vertex every R-neighbor accounts for that neighbor and four distinct crossing neighbors.

For m=11, an eleven-test bank would make R a union of cycles. If R is disconnected and an odd cycle is a component, fix a vertex x outside that cycle. Every allowed block through x contributes either zero or two pairs from x to that component because each repeated edge stays in its own component. Yet all these unique outgoing pairs would have to be covered, and their number is odd. Since 11 is odd, the disconnected case is impossible.

If R is the single cycle C11, the unique pair {i,i+2} has only one allowed block, {i−1,i,i+2,i+3} (indices mod 11). All alternative repeated partners either use i+1 twice or introduce a third repeated pair. As i varies, these forced blocks are distinct. The pair {i,i+3} now appears at least twice, in the forced blocks based at i and i+1. It was distance three in R and so was required to be unique. This is a contradiction. Thus **at least twelve** tests are needed.

A thirteen-block certificate is undefined. Thus the unrestricted optimum is currently bracketed by 12–13; twelve is not ruled out.

## Sixteen leaves: exact two-test repair for the four-tetrahedron bank

Take four groups of size four. For each group assign its three distinct perfect matchings bijectively to the three other groups. For each pair of groups query all unions of one edge of their corresponding matchings in each group. This produces 24 blocks; every cross-group pair appears once and every within-group pair appears twice. Therefore the bare pair-count lower bound 24 is reached. It is not a valid blind test bank.

A group with one or three vertices of a given color always has a mixed matched pair and a monochromatic matched pair. It works with another such group (two mixed pairs), or with a balanced group (two mixed pairs if available, otherwise the complementary monochromatic pair). It also works if it is the sole nonmonochromatic group unless the minority color occurs just once globally: the presence of monochromatic groups of both colors works immediately, and otherwise the appropriate opposite-color monochromatic pair is present in this group. The case of all groups monochromatic is immediate as well.

Thus misses have only balanced and monochromatic groups, with all monochromatic groups of the same color. Each balanced group has just one designated neighbor using its monochromatic matching; designating a monochromatic group already detects the cut. Between balanced groups the cut is detected when neither or both designate each other. Consequently for a missed cut with r balanced groups, the designations orient the complete graph on them with outdegree one, giving binom(r,2)=r. This forces r=3, and they must designate each other cyclically. Conversely these cuts all miss. There are four choices of the monochromatic group, two cycle directions, and two compatible colorings of each balanced group once the monochromatic color is fixed up to global exchange. That gives exactly **64 cuts up to complement**.

Add any two whole-group blocks; every still-missed cut has exactly one monochromatic group and so is caught by at least one of these two blocks. For the explicit XOR-index matching assignment below, one added test cannot suffice: a whole group catches 48 of the 64 cuts, and every other four-set catches at most 24, by the short replay. Thus **26 tests are exact for extensions of that fixed 24-block bank**. This yields an unconditional upper bound of 26 on 16 leaves; it does not exclude other banks of size 24 or 25.

## Replay

```js
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const cuts=n=>Array.from({length:1<<(n-1)},(_,x)=>x)
 .filter(x=>pop(x)>=2&&pop(x)<=n-2);
const W=undefined;
if(cuts(11).some(x=>!W.some(b=>pop(x&b)===2)))throw Error("11-leaf witness");
const P=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]],B=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
 for(let p of P[(i^j)-1])for(let q of P[(i^j)-1])
  B.push(p.reduce((m,x)=>m|1<<(4*i+x),0)|q.reduce((m,x)=>m|1<<(4*j+x),0));
const miss=cuts(16).filter(x=>!B.some(b=>pop(b&x)===2));
if(miss.length!==64||miss.some(x=>pop(x&15)!==2&&pop(x&240)!==2))throw Error("repair");
for(let b=0;b<65536;b++)if(pop(b)===4){
 const got=miss.filter(x=>pop(b&x)===2).length, whole=[15,240,3840,61440].includes(b);
 if(whole?got!==48:got>24)throw Error("one-test upper bound");
}
```

The tetrahedra here are the repeated-pair blocks of the finite testing design. The arithmetic conclusion remains scoped to the pointed affine defect in the cited comparison and supplies no global descent.
