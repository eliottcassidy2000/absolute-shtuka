# Project 04: exact distance-four label budgets in large binary rank

For r independent binary sign sheets, one unknown common scalar, and distinct character labels with known nonzero coefficients over a known base, let q=r+1. In the [affine evaluation dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c21ff3d3917d881a5c158c4de8383188dd12c69b/sources/project04-binary-projective-sharp-one-error-label-budget.md), distance four corrects one wrong report and one erasure (or three erasures).

Let s be the least integer with N=q+s≤2^(s−1); this is the usual parity-check count for distance four. Assume s≥7, equivalently r≥26. Put Q=2^(s−4) and L=8Q. **The exact budget is N**, except in two cases where it is **N+1**:
 
1. N is even and N=L−2.
2. N is odd and N>5Q−5.

For example, ranks 26 and 27 need 34 and 35 labels respectively; at rank 29 the budget is 38 rather than 37. Rank 54 needs 63 rather than 62. These prices apply to a projective sheet read with its base already known, not to arithmetic heights, calibrated reads, or a global shtuka.

## Why a cap must have zero sum

An s-row parity check must have distinct nonzero columns, no three summing to zero, and total XOR zero. The first conditions say its column set S is sum-free; the last says that the all-ones word belongs to the code and is the unknown common sign. Conversely such a set gives the desired character bank if every linear hyperplane leaves at least four of the columns outside. This guarantees full parity-check rank and rules out a dual word of weight two, which would mean duplicated character labels.

A nonempty sum-free set and any translate by one of its members are disjoint, proving the usual bound L. Minimality of s also implies N≥4Q+2. We use the [Davydov–Tombak large-cap theorem](https://www.mathnet.ru/eng/ppi669) in the following structural form, also stated in the [opening section of Lev's research article](https://math.haifa.ac.il/seva/Papers/SFF5n.pdf): at sizes at least 2^(s−2)+1 a binary sum-free set is either contained in a nonzero affine hyperplane, or lies inside the inverse image of a maximal cap of size 2^(k−2)+1 in a k-dimensional quotient, k≥4. When k≥5 this inverse image has size at most 4Q+Q/2; when k=4 its size is 5Q.

If N=L−2, the theorem puts S inside a nonzero affine hyperplane. Its entire affine hyperplane sums to zero, so deleting two distinct columns cannot preserve XOR zero. If N is odd, S cannot lie in any nonzero affine hyperplane, since the defining functional of that hyperplane would give XOR bit 1. For odd N>5Q−5 we have N≥5Q−3>4Q+Q/2 since Q≥8. Hence only the lift from k=4 remains. Its five projected points are not contained in an affine hyperplane; because they are sum-free, their only nontrivial dependency is the sum of all five. Indeed any odd dependency has length at least five, and a minimal relation of length five has rank four. The full lifted set sums to zero. To retain odd size and zero XOR, deletions must have odd parity in every one of the five fibers: their parity vector has even or odd total as the number deleted, and must lie in the one-dimensional relation space. Thus at least five deletions are necessary. This proves the exclusions.

## Attainment with the original row count

**Even N≠L−2.** In a nonzero affine hyperplane of size L, delete L−N columns with XOR zero. If the deletion size is divisible by four, use parallel affine 2-planes. Otherwise it is at least six: reserve an affine 4-space inside that hyperplane, and in it use a translated six-point seed obtained as the nonzero parts of two transverse linear 2-spaces. Its XOR is zero, and remaining deletions use parallel affine 2-planes outside the reserve. There is room because L−N≤L/2−2 and L≥64. Every other hyperplane meets the ambient affine hyperplane in only L/2 points. If N=L/2+2 and exactly two selected columns lie outside, those two would have nonzero sum while the entire selected intersection, an affine (s−2)-space, sums to zero. So even in this edge case there are at least four outside. For larger even N the cardinality bound already gives four.

**Odd N≤5Q−5.** Take the full lift of an explicit five-point circuit, e₁,e₂,e₃,e₄,e₁+e₂+e₃+e₄. In its five fibers each inner space has size Q. Delete l=5Q−N, so 5≤l≤Q−1 is odd. When l is 1 mod 4, first delete the five inner origins. When l is 3 mod 4, delete the four origins in four fibers and the three nonzero points of an inner 2-space in the fifth. Each deletion seed has XOR zero. Complete the deletions with disjoint affine 2-planes in a fiber from which just the origin was deleted, avoiding its linear 2-space. Every hyperplane in the full lift misses at least 2Q columns: either it excludes at least two projected labels, or it cuts every fiber in half. So after at most Q−1 deletions every hyperplane still misses at least four.

## One more label suffices in both exceptions

Now use s+1 parity rows and N+1 columns.
 
**Former length N=L−2.** Lift the same five-circuit in the larger dimension, with fiber size Q'=2Q. Delete Q'+1 columns: the five origins and then all inner points outside one 2-space in one fiber, using four-point planes. The remaining length is 4Q'−1=L−1=N+1. Every hyperplane still misses at least Q'−1≥4.

**Former N odd and too large.** The new length n=N+1 is even. In a nonzero affine hyperplane, choose a two-dimensional direction U and work with its four-point cosets. If 4 divides n, take n/4 cosets whose quotient points affinely span the quotient; take a quotient affine basis first. If n is 2 mod 4, reserve one affine 4-space containing those directions, use the same six-point seed inside it, then take (n−6)/4 complete cosets outside the reserve, again starting with a quotient affine basis. The quotient has affine dimension s−2, and outside the two-dimensional image of the reserve it still affinely spans. Both cases have at least s−1 complete cosets to choose: n≥5Q−2 and s≥7, with room to spare at s=7 as well. A hyperplane not containing U bisects every complete coset. A hyperplane containing U but not disjoint from the ambient affine hyperplane is detected on the quotient, so it misses at least one complete selected coset. This proves the required no-duplication condition and realizes n.

The geometric character-bank condition is the same as in the binary one-error result: in the product sign model we may take these labels in the translated degree-three coset. The result requires independent known-base sign lanes and does not identify a rational base missed by the read.

## The remaining sign ranks

The same boxed budget rule in the opening also works for s=4,5,6. Ranks 1 and 2 cannot reach distance four, even with all labels. For ranks 3 through 25 the exact budgets are
```
8, 10, 12, 12, 14, 15, 16, 16, 18, 20, 20, 22, 22, 24, 24, 26, 26, 28, 28, 30, 31, 32, 32
```

At s=4 the only first candidate is N=8 and the full affine hyperplane works. At s=5,6 the odd first candidates cannot work by the cap theorem: at s=5 all odd candidates are larger than 5Q; at s=6 only 19 is below 5Q=20, lies above the k≥5 limit 18, and deletes just one point from the five-circuit lift. The even first candidates use exactly the preceding affine-hyperplane proof. The six-point deletion seed fits with the required disjoint cosets in both dimensions; if N=L/2+2 the same two-omission argument applies.

When the even first candidate is L−2, the five-circuit lift in one extra check dimension still works. For s=5 its fiber size is Q'=4 and the resulting least outside count is at least three; it is even by XOR zero and thus at least four. At s=6 the bound is already at least four. When the odd first candidate is excluded, the quotient-basis construction for the next even length works without changes except at (new check rank, new length)=(6,12),(6,14),(7,22). For those three cases use the explicit syndrome sets below. All are in a nonzero affine hyperplane (hence sum-free), have XOR zero, and every linear hyperplane misses at least four points. This proves the claimed minima, not just existence in large ranks.

```js
const examples=[[6,12,[32,33,35,36,38,41,48,49,54,56,59,61],4],[6,14,[36,39,40,42,45,47,50,51,52,54,57,58,61,62],4],[7,22,[64,67,68,70,71,72,74,75,76,78,83,85,88,90,96,98,103,108,114,118,123,127],6]];
function pc(x){let n=0;while(x){n++;x&=x-1;}return n;}
for(const [s,n,S,wanted] of examples){
 const L=1<<(s-1);
 if(S.length!==n||new Set(S).size!==n||S.some(x=>x<L||x>=2*L))throw Error("columns");
 if(S.reduce((x,u)=>x^u,0))throw Error("xor");
 let d=n;
 for(let a=1;a<2*L;a++)d=Math.min(d,S.filter(x=>pc(a&x)%2).length);
 if(d!==wanted||d<4)throw Error("dual support");
}
```
