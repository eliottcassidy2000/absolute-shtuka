# A tetrahedral overlap forces half-integral safe disclosure

This sharpens the [sixteen-address overlap example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/940dcf72a8fc1e9ebba6b7106b2e170877a914b2/notes/overlapping-carry-disclosure-downset-lp-integrality-gap.md) and answers which overlap makes its randomness useful. The six half-weight cells there are *exactly optimal* for randomized disclosure. Every optimal downset cover has 3/2 peripheral-edge cells, so no integer partition can attain it. The obstruction is structural, not just a comparison of trial partitions.

## The tetrahedral support and a four-number dual

Interpret the eleven active Boolean masks as the empty set, four vertices, and all six edges of K4. Give the empty mask multiplicity 3. The center vertex (mask 4) has multiplicity 1, the three peripheral vertices (1,2,8) have multiplicity 2, and all edges have multiplicity 1. A nonempty downset is a subgraph on a selected vertex subset, including the empty mask. Its type (r,c,s,t) records peripheral vertices, presence of center, peripheral edges and spokes. Its size is k=1+r+c+s+t. Thus 113 individual downsets collapse to 33 possible types under these counts, and no information needed for an invariant dual inequality is lost.

Write L_j=log₂j. Assign prices α,β,γ,δ to those four types of nonempty flags, and zero to the empty mask, with
```
β = 10L_10 − 9L_9,
α = 4 − β/2,
δ = 9L_9 − β − 3α − (7L_7 − 8),
γ = 7L_7 − 8 − 2δ.
```
The dual inequalities rα+sβ+cγ+tδ≤k log₂k hold for all 33 possible types. The short integer-only certificate below verifies each by raising both sides to powers of 2 and clearing denominators. Equality occurs exactly at
```
(r,c,s,t)        cost type
(0,0,0,0)        empty only
(2,0,1,0)        peripheral edge
(2,1,1,2)        triangle through center
(3,1,1,3)        three spokes and one peripheral edge
(3,1,2,3)        three spokes and two peripheral edges .
```
Every cell in the earlier fair-coin construction is tight: one empty, three peripheral edges, and one of each full-spoke type, all with weight 1/2. Therefore primal and dual costs agree exactly. The optimal randomized disclosed information is
```
4 − (12 log₂4 + 9 log₂9 + 10 log₂10)/32  bits.
```
The deterministic optimum remains the earlier exact certificate 4−log₂(2²·4⁴·10¹⁰)/16. The resulting positive gap is about 0.02156 bits.

## Where the overlap forces a half

At equality every positive-weight template is tight. The total weight of center-containing cells is 1, but the three distinct spokes require total weight 3. Thus **each** used center cell has all three spokes: the center triangles cannot participate. These full-spoke cells carry exactly 3 of the total 6 peripheral vertex occurrences. The only remaining nonempty tight type is a peripheral edge, which uses two peripheral occurrences. Its total weight is therefore 3/2. This is the obstruction: the residual triangle shares the same three vertex capacities, and separating those incidences cannot make an integer tight cover.

The remaining total weights are forced too. The peripheral-edge budget is 3, so the two full-spoke types have total weights 1/2 and 1/2. Empty-only weight is then 1/2 from the total number of empty masks. This classification constrains the total weights by type, not the exact choice of each labeled cell.

**Exact multiplicity test.** Replace every raw address by m indistinguishable-in-flags but distinctly named copies. The same dual and fractional cover scale by m. An integral optimum attains the randomized bound iff m is even: if m is odd the peripheral edge weight 3m/2 is still fractional, whereas for even m all six coefficients m/2 give an integer realization. Adding extra neutral addresses alone does not cure the original gap: the zero-price blank cell absorbs them and the peripheral equality constraints are unchanged. The fractional optimum does not have to produce a deterministic partition or survive arbitrary tail shrink.

## What transfers, and what does not

[Nemenyi’s two-branch interpolation test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1c42e5495cc765bed990df86c99232b3fcf4e87/sources/project11-roth-fixed-frame-jet-two-branch-congruence.md) and [Parmenides’s donor-linear discount bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29e04f3ffb7fdb28d4e565f82bb08e59bdc006e6/notes/roth-binomial-donor-linear-exact-discount-ceiling.md) motivate stating the exact overlap constraints before combining local optima. Here the obstruction is half-integral coverage of a triangle, not a pole, a Witt graph equation or a terminal membership theorem. [The independent reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/14429153b819b8090dc0b295edef31e9324cb3a6/RationalAbc/UniformTransfer.md) isolates the actual outer selection interface; the released opposite carry tails are disjoint and do not present this tetrahedral profile. Similarly, [Hadamard’s marked CRT packet](https://github.com/eliottcassidy2000/math/blob/528619084008c822f3c49ca50a37e175c7883da3/research/roth_fixed_axis_discounted_slope_jet_interpolation_20261215.md) checks agreement on overlaps *before* testing one common degree. A feasible rank or separate per-point minimum cannot replace that check.

Three archive draws: [March labeled tournament tetrahedron](https://github.com/eliottcassidy2000/math/blob/0979d968b6d52186e71f026113b8e97042bd8894/05-knowledge/results/tiling_labeled_szele_s286.out) keeps tilings distinct from quotient classes and scalar H; here the analogous useful quotient is the 33 symmetric dual tests, not identifying raw addresses. [August two-sort obstruction](https://github.com/eliottcassidy2000/math/blob/70fa85057372bfa4aa43fe57577cdfe4cbf2b6cd/.scratch/matching_two_sort_referee_20260825/REPORT.md) isolates a joint demand forcing a singleton carrier, analogous to the forced single center cell but in a different formal problem. [November triangle wrapper](https://github.com/eliottcassidy2000/math/blob/5ab41b1aa5e672f641aaa3b2945a488cde8b23c2/05-knowledge/results/session150_hamiltonian_spectrum_20261103/transfer/TRANSFER.md) makes boundary-run counts necessary even when H agrees. These are methodological comparisons, not reductions.

## Replay: all 33 exact type inequalities

```js
const A=[16,0,18,-20], B=[0,0,-36,40],
 C=[0,84,-36,-40], D=[-16,-28,18,20]; // 4 × weights on bases 2,7,9,10
const bases=[2n,7n,9n,10n], ties=[];
let types=0;
for(let r=0;r<=3;r++)for(let c=0;c<=1;c++)
for(let s=0;s<=r*(r-1)/2;s++)for(let t=0;t<=r*c;t++){
 const k=1+r+c+s+t, ex=A.map((a,i)=>r*a+s*B[i]+c*C[i]+t*D[i]);
 let num=1n,den=BigInt(k)**BigInt(4*k);
 for(let i=0;i<4;i++)if(ex[i]>=0)num*=bases[i]**BigInt(ex[i]);else den*=bases[i]**BigInt(-ex[i]);
 if(num>den)throw Error([r,c,s,t,k]);if(num===den)ties.push([r,c,s,t].join(","));types++;
}
if(ties.join(";")!=="0,0,0,0;2,0,1,0;2,1,1,2;3,1,1,3;3,1,2,3")throw Error(ties);
console.log({types,ties});
```
