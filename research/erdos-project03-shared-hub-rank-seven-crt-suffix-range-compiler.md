# Shared-hub rank seven: a CRT suffix-range compiler for a cyclic p³ channel

[Euclid's overlapping tetrahedron](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md) and [Neményi's shared-hub theta envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ab178219c3e0288c48c45eb90ecb9cd07523962/research/nemenyi-project03-shared-hub-theta-sharp-minor-and-280-root-fixture.md) suggest replacing the disjoint radix chain by path differences. Here an exact rank-one determinant and a CRT lift criterion realize a single p³ channel with less than 36% of the physical root count of the exact disjoint rank-seven optimum.

## 1. The signed suffix criterion at arbitrary rank

Take r+1 even paths between two nonblind first-shore hubs, internally disjoint, with half-lengths l_0,...,l_(r-1),L. Mark third-shore labels 0,...,r, with e_0=0. The first r signed path vectors are a directed chain
    v_i=l_i(e_i-e_(i+1)), i=0,...,r-1.
Let the last path have arbitrary signed vector w. The residual cycle matrix is C=A-1 w^T where A has rows v_i. A is lower bidiagonal (diagonal -l_i), so det A=(-1)^r D with D=product l_i. Solving Ax=1 gives x_j=-sum_(i=0)^(j-1)1/l_i (j=1,...,r). By rank-one determinant expansion,
    (-1)^r det C = D(1+sum_(i=0)^(r-1) s_i/l_i),
    s_i=sum_(j=i+1)^r w_j.
Thus a desired positive determinant magnitude N is achieved if
    sum_i (D/l_i)s_i = N-D.
When the l_i are pairwise coprime this equation forces
    s_i ≡ N (D/l_i)^(-1) mod l_i.
Choose simultaneous lifts of the r residues satisfying the linear equation. Congruences alone only give the equation modulo D; the last integral multiple must be checked.

**Exact metric rule for this path family with freely reorderable chain lengths:** the least possible final half-length, for a given multiset of pairs (l_i,s_i), is
    L_min = max(0,max_i s_i) - min(0,min_i s_i).
Proof: the actual signed digits are consecutive differences w_(i+1)=s_i-s_(i+1), with s_r=0. If the walk visits both endpoints of the interval spanned by the s_i and 0, one of its signed variations is at least the interval length (including the final zero if an endpoint). Sorting the paired suffix values in descending order makes the maximum of the two signed variations exactly that length. Thus the criterion is both necessary and sufficient for this freely reordered chain subclass. In particular, nonnegative residues in [0,L] satisfying the exact equation need only be sorted; no signed digit search is then necessary.

If N=p^E and p does not divide D, A remains invertible modulo p. A rank-one perturbation of an invertible matrix has nullity at most one. The determinant is zero modulo p, so nullity is exactly one, and the integral Smith form has r-1 units and one factor p^E. This proves cyclicity without finding a particular unit (r-1)-minor over the integers. It is not a global shtuka statement.

## 2. Rank-seven concrete witness

Use q=2, h=8, m=1200000071, n=1200000281, p=23040006758400319217=1+16mn. Both m,n are prime by trial division and 3 has order p-1 modulo p, certifying primality of p.

The sorted chain lengths and suffix values are

    l=(149997307,150003851,150005776,150006957,149991979,149999273,150001817)
    s=(144977570,142490671,135142295,131974192,129577416,124725904,114811141).
    w=(2486899,7348376,3168103,2396776,4851512,9914763,114811141).

The lengths are pairwise coprime. Exact product and weighted sum give N=p³. All last path digits are nonnegative; its half-length is exactly L=144977570. The total half-length is B=1194984530, yielding **2,389,969,060 physical nonpivot roots**. The shared-hub graph has B-6 first-shore and B second-shore vertices, both within the nonblind allocations m-1,n-1. For each path, take the two hubs as endpoints and disjoint consecutive nonblind internal first-shore labels, along with disjoint second-shore labels. Realize the signed path vectors by the named positive and negative traversals, padding unused traversals with label zero. The pairwise coprime clock counts (m,n,8) give an injective CRT address to each distinct first/second/third label triple in the q=2 chart. Every edge has a distinct first/second pair: even two paths sharing a hub use different second-shore labels. This is a symbolic realization, not a billion-row materialization.

Because p exceeds every l_i, the rank-one argument shows Smith (1,1,1,1,1,1,p³). Compared with the [exact disjoint optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89d9bac86053c009540f4152c825aa75daa88db5/research/erdos-project03-exact-minimum-prime-and-root-budget-seven-disjoint-cycles.md), the prime is smaller by a factor about 7.9 and roots by a factor about 2.82. This is an upper bound for the shared-hub class, not a minimum.

## 3. Standalone exact certificate

```js
const m=1200000071n,n=1200000281n,p=23040006758400319217n;
const l=[149997307n,150003851n,150005776n,150006957n,149991979n,149999273n,150001817n];
const s=[144977570n,142490671n,135142295n,131974192n,129577416n,124725904n,114811141n];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function pow(a,b,m){let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n;}return z;}
function trial(n){if(n<2n)return false;for(let d=2n;d*d<=n;d++)if(n%d===0n)return false;return true;}
const chk=x=>{if(!x)throw Error("certificate");};
chk(trial(m)&&trial(n)&&p===1n+16n*m*n);
chk(pow(3n,p-1n,p)===1n&&[2n,m,n].every(f=>pow(3n,(p-1n)/f,p)!==1n));
chk(l.every((a,i)=>a<p&&l.slice(i+1).every(b=>gcd(a,b)===1n)));
const D=l.reduce((a,b)=>a*b,1n),N=p**3n;
chk(D+s.reduce((a,b,i)=>a+b*(D/l[i]),0n)===N);
chk(s.every((a,i)=>(N-a*(D/l[i]))%l[i]===0n));
const w=s.map((a,i)=>a-(s[i+1]??0n));
chk(w.every(a=>a>=0n));
const L=w.reduce((a,b)=>a+b,0n),B=l.reduce((a,b)=>a+b,0n)+L;
chk(L===144977570n&&B===1194984530n&&B-6n<=m-1n&&B<=n-1n);
chk(2n*B===2389969060n&&p%2n===1n&&gcd(m,n)===1n&&gcd(m,8n)===1n&&gcd(n,8n)===1n);
```

## Three archived mechanisms

- [June S47 punctured-core CRT linkage](https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f) detects the collapse when modulus constraints are relaxed separately. The exact terminal equation above is the shared multiple of D that independent CRT congruences do not enforce.
- [July S287 exact delta-interval slot test](https://github.com/eliottcassidy2000/math/blob/523fe146375a3537e77ca5b5b4b79ee18715863b/04-computation/lrc14_mod360360_classification_opus_S287.py) enforces intersecting real windows on one simultaneous CRT candidate. The analogue is the common signed suffix interval containing zero, not individual per-digit feasibility.
- [November wave 19 root-change grammar](https://github.com/eliottcassidy2000/math/blob/185396bd5c59d19ac6ac63acb2b4569bba7466d3/05-knowledge/results/chanpak_waves_20261113/README.md#wave-19-a-residue-steered-source-decoder-for-root-change-words-and-what-the-final-equality-needs) distinguishes a residue-steered source decoder from final exact evaluation and uses determinant rank for the corridor. Here the exact suffix equation and rank-one update explicitly close those two tests for the local theta.

Next: optimize the CRT length choices toward the shared-hub envelope, or use a different overlap graph. No claim that every p attains the envelope; no global shtuka construction.
