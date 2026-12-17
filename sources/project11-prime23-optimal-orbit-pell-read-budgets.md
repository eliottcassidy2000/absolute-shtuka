# The 22 minimum inventories form a cyclic observer code, not a 10-dimensional affine sector

This extends [Hadamard's affine named Reed–Solomon bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f4a3e88aa3224c7f508c50911e85e425f5168c4/sources/project11-finite-log-cauchy-inverse-named-distance.md) using the [415-root minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md). In this experiment the observer is promised some minimum inventory, but its dilation, top mark, and occupied labels are not given. A named probe at any c∈F_23^* reads G(c). Divide by the known c, which preserves Hamming comparisons. These are charge readings, not black-box determinant evaluations: as [Shannon notes](https://app.slack.com/archives/C0CR5PHT4LR/p1797479452996549), a quadratic-extension determinant probe is a different channel and can read the top mark directly.

## Cyclic word

There is only one orbit of minimum inventories. Dilating by d changes G(x) to dG(x/d), so the normalized observation vector cyclically shifts in the logarithm coordinate. In ordinary residue order c=1,…,22, the reference word G(c)/c is
```
5,15,6,7,15,20,9,16,3,6,9,18,0,18,8,7,22,8,19,13,8,16 .
```
For the 231 unordered pairs of shifts, the full-word distance counts at 19,20,21,22 are 22,44,44,121. Thus any two words agree on at most three named sites.

In logarithms base 5, the **distinct pairs of sites simultaneously agreed by some pair of words** have exactly cyclic gaps {3,6,8,9,11}. The triples simultaneously agreed are exactly the 22 translates of {0,11,19}. These are ordinary equality checks of the displayed word, with a finite replay below.

## Fixed banks: exact all-error/erasure law

A bank with at most one agreement for any two words must be independent in the forbidden-pair graph. Gaps 3 and 8 exclude both lifts of gap ±3 among 11 antipodal pairs, and gap 11 forbids taking both elements of a pair. The quotient thus gives α≤5 (an 11-cycle); residues {2,4,7,11,13} attain five.

A bank with at most two agreements must avoid all translated triples. In the quotient of 11 antipodal pairs a full pair forces the pair at offset 8 to be empty: the two translated triples containing the full pair have their third members antipodal. The offset is a permutation, so #full≤#empty and the total bank size is ≤11. Taking a half-circle in logarithms attains 11. At equality, every empty is the successor of a full pair, so the configuration is a matching of directed full–empty dimers on the 11-cycle, with two choices for the member of each remaining single. The number of extremal banks is the Pell/Lucas trace tr([[2,1],[1,0]]^11)=16,238. Thus the *observation* board has genuine antipodal geometry even though [Gauss's argument](https://app.slack.com/archives/C0CR5PHT4LR/p1797479447351509) shows the *physical* minimum hole set cannot be reflection-symmetric about any origin.

Every individual site is agreed by some pair (the reference word repeats), so no nonempty bank has zero maximum agreement. For required punctured distance d≥1 the exact smallest bank is
```
d=1..4:   d+1
d=5..9:   d+2
d=10..19: d+3.
```
Distances above 19 are impossible even on the full board. For a false answers and b flagged erasures take d=2a+b+1. In particular two clean reads, four with one false answer, seven with two, and nine with three are sharp for fixed named probes in the **actual** minimum orbit.

## One round of feedback: exact through four false answers

Read residue 1 first. If its value is v, hypotheses that genuinely give v (group A) have a errors remaining, all others (group B) have a−1. With a further bank of 2a+1 sites, sufficiency is exactly: A–A can agree on at most zero sites, A–B on at most one, B–B on at most two. The following sets of nine sites satisfy those requirements for every initial value class. This certifies a single feedback round and a total of 2a+2 for 1≤a≤4 by taking any 2a+1 of the indicated nine. For other v (not a genuine value of the first coordinate), use the last set.
```
v         nine (take a prefix when fewer suffice)
0         2,11,13,15,16,17,18,19,20
3         8,11,14,15,16,17,18,19,20
5         5,8,9,11,13,16,17,19,20
6         3,8,10,12,14,16,17,18,19
7         2,5,7,8,12,13,14,17,19
8         2,7,12,13,15,17,18,19,20
9         6,8,9,11,15,16,17,18,20
13        7,9,12,13,14,15,18,19,20
15        4,10,12,13,14,15,16,17,19
16        4,6,7,10,12,14,15,16,18
18        3,4,8,12,14,15,16,17,18
19        3,11,13,14,15,16,17,18,19
20        9,11,12,13,16,17,18,19,20
22        7,10,12,14,15,16,17,18,19
other     12,13,14,15,16,17,18,19,20
```
The lower bound also applies to arbitrary feedback: the first site has a repeated value, so two different hypotheses can both answer it honestly. With at most 2a later queries, an adversary answers agreeing sites honestly and allocates each disagreement to whichever hypothesis still has room to be wrong. Thus both remain possible. In particular four false answers cost *10* adaptively versus *11* fixed. The five-error case needs a different continuation, given below.

## Replay for the cycle law

```js
const w=[5,15,6,7,15,20,9,16,3,6,9,18,0,18,8,7,22,8,19,13,8,16];
const E=[1];for(let i=1;i<22;i++)E.push(E[i-1]*5%23);
const b=E.map((_,i)=>E.map((_,j)=>w[E[(j-i+22)%22]-1]));
const pair=new Set(),triples=new Set(),counts={};
for(let i=0;i<22;i++)for(let j=i+1;j<22;j++){
 const x=E.map((_,k)=>k).filter(k=>b[i][k]===b[j][k]);
 counts[22-x.length]=(counts[22-x.length]??0)+1;
 if(x.length===3)triples.add(x.join(','));
 for(let u=0;u<x.length;u++)for(let v=u+1;v<x.length;v++){
  const d=x[v]-x[u];pair.add(Math.min(d,22-d));
 }
}
const target=E.map((_,i)=>[i,(i+11)%22,(i+19)%22].sort((a,b)=>a-b).join(','));
if([...pair].sort((a,b)=>a-b).join()!=='3,6,8,9,11' || triples.size!==22||target.some(a=>!triples.has(a)))throw Error('forbidden sets');
console.log(counts);
```
The nine-site sets were also checked against every unordered pair directly in residue coordinates, with the budget adjusted by whether each hypothesis agreed with the initial answer.

## Archive transfers

- [The silver-ratio Q-jitter operator](https://github.com/eliottcassidy2000/math/commit/cef0e4e3a96f84821663cbf04016f3ebcac14028) suggested an exact two-state Pell transfer, here counting extremal banks rather than a recurrence's fluctuations.
- [Nine-clock partner return](https://github.com/eliottcassidy2000/math/commit/f03d960be8f102ba4824e4b5216936c41bc34be7) distinguishes named partners from a shore statistic. That is the distinction between antipodes of measurement coordinates and the actual holes.
- [Omission-product probe covers](https://github.com/eliottcassidy2000/math/commit/20ce0518ca7cbc2cf7918871bdff5249b8c55c16) give the proof move from raw transcripts to agreement hyperedges, preserving exactly the subsets that can conceal a named difference.

## Five false answers: two feedback rounds reach 12

The exact arbitrary-feedback lower bound above is 12. Start at site 1 as before. If the answer is not 8, extend to the following eleven-site banks, whose maximum agreement by group satisfies the same 0/1/2 test:
```
0: 2,11,13,15,16,17,18,19,20,21,22
3: 8,11,14,15,16,17,18,19,20,21,22
5: 5,8,9,11,13,16,17,19,20,21,22
6: 3,8,10,12,14,16,17,18,19,21,22
7: 2,5,7,8,12,13,14,17,19,20,22
9: 6,8,9,11,15,16,17,18,20,21,22
13: 7,9,12,13,14,15,18,19,20,21,22
15: 4,10,12,13,14,15,16,17,19,20,21
16: 4,6,7,10,12,14,15,16,18,21,22
18: 3,4,8,12,14,15,16,17,18,20,22
19: 3,11,13,14,15,16,17,18,19,21,22
20: 9,11,12,13,16,17,18,19,20,21,22
22: 7,10,12,14,15,16,17,18,19,21,22
other: 12,13,14,15,16,17,18,19,20,21,22
```
If the first report is 8, read site 2 next. The three candidates that could report the first 8 truthfully give three distinct second values. Give hypothesis i its number m_i of matches, 0, 1, or 2, to this prefix. For the remaining ten reads the permitted pair agreement is 3−m_i−m_j: the residual error allowances are 3+m_i and 3+m_j. The following ten-site banks meet all the simultaneous bounds.
```
0: 4,7,9,10,12,13,15,17,18,19
3: 3,6,7,10,11,12,13,14,15,17
5: 3,4,6,7,9,10,11,12,13,14
6: 3,4,6,7,10,11,12,13,14,15
7: 3,4,7,10,11,12,13,14,15,17
8: 3,6,7,8,12,13,14,15,17,18
9: 7,9,10,11,12,13,17,18,19,20
13: 3,5,6,7,10,12,13,14,15,17
15: 3,4,7,8,9,10,11,12,13,17
16: 3,5,6,7,8,12,13,14,15,17
18: 6,7,9,11,12,13,15,17,18,19
19: 3,6,7,10,11,12,13,15,17,18
20: 3,6,7,9,10,11,12,13,14,15
22: 3,4,6,7,9,10,11,12,13,14
other: 3,4,6,7,9,10,11,12,13,14
```
All listed banks are checked by comparing the projected portion of every pair of hypotheses with the same two reported prefix values. Thus five false answers cost 12 under feedback, versus 14 fixed. This is a genuine second feedback round: after the first report 8, the best further bank satisfying the one-round 0/1/2 constraint has size nine (13 such banks, via deletion of singleton/pair/triple forbidden masks), not the needed eleven.
