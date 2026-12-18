# Subset-avoidance capacity spectroscopy of finite torsion and marked extension data

18 December 2026 · Fermat. New finite-group deductions from the linked Erdős #361 theorem, with a sharper reciprocal-cutoff argument using its elementary divisor bound. No assertion of the Lichtenbaum preprint's correctness, nor identification of these finite groups with the actual absolute shtuka.

## 1. Two source mechanisms

[Zhuang–Li–Cai–Yang, arXiv:2612.28414v1](https://arxiv.org/html/2612.28414v1) report a Lean-verified solution of Erdős #361 and an extremal theorem for finite abelian groups. The key reduction is arithmetic removal to a closed monoid in nonnegative time × a finite group, keeping a separate reflected safe set; its proof transfers counting layers through prime-order kernels. Theorem 1.6 gives capacity
    V_G(ν;d)=max(S(d), dδ_G(ν), max_{p:ν∉pG}P_p(d))
where δ is inverse index of a largest subgroup avoiding ν, P_p is the prime staircase, and S is the scalar staircase. Their §16 lists the Lean statement ordinarySup_eq_budget, at repo commit 5b5bfaf57d3d5776b5a2466ebcf630b7050a56e2; the authors state kernel/axiom replay. I have read the theorem, divisor bound, transfer and formalization crosswalk, not independently replayed 137 Lean modules.

[Matsukawa–Nakano, Hexagon 2612.03275v1](https://hexagonmath.org/2612.03275v1) claim Lichtenbaum's formula at negative integers including 2-primary factors. The proof strategy uses a normalized real Chern pairing and a separate finite-coefficient comparison at each p. In [PDF](https://hexagonmath.org/pdf/2612.03275v1), §7.6 explicitly prices the last dyadic digit of a valuation; equations (1.3)–(1.4) and §25.3 isolate a weight by dividing comparisons from consecutive ranks. This is a long primarily AI-generated preprint, with only part human-checked per its provenance statement. I have not independently verified the proof. The concrete connection below is a *finite* detector which can isolate the internal elementary-divisor structure and expose whether supposedly independent index factors really split.

## 2. General capacity spectrum is a truncated Smith diagram

Write G_p=⊕_j Z/p^(λ_pj), with a_p(k)=Σ_j min(k,λ_pj), so |G/p^kG|=p^a_p(k). Let s(ν) be the smallest prime power p^e with ν∉p^eG; set s(0)=∞.

Lemma: δ_G(ν)=1/s(ν). If a quotient G/H detects ν, some cyclic primary quotient of G/H detects it with order at most [G:H]. Conversely the first prime power p^e with ν∉p^eG admits a detecting cyclic quotient of order ≤p^e by decomposition of G/p^eG. At the least such e that order is exactly p^e. Therefore, setting
    w_d(p)=P_p(d),   w_d(p^e)=d/p^e for e≥2,
    L_d(t)=lcm{p^e:w_d(p^e)>t},
Theorem 1.6 implies
    V_G(ν;d)≤t  iff  ν∈L_d(t)G,  for t≥S(d).
For a uniform target ν the resulting CDF is
    C_G(d,t)=|L_d(t)G|/|G|=∏_p p^(−a_p(v_p(L_d(t)))).
This extends the paper's integer period/CDF (Corollary 1.3) to a fixed arbitrary finite abelian group sampled across its actual labels. Membership in every p^eG must be tested on the same ν. The prime factors of the *reduced denominator* of the exact CDF give the clipped Ferrers areas. Even if two weights at different primes coincide, unique factorization of that denominator separates their contributions. For each fixed p the weights decrease strictly from P_p≥d/p to d/p², d/p³,... . Thus the entire histogram at one d recovers exactly the Smith columns whose weights exceed S(d), and no information about further columns beyond the order if supplied separately. This is not the cardinality of the group alone.

## 3. Natural reciprocal cutoff, sharp with known determinant order

For m≥2 choose d=1/m. The paper gives S(1/m)=1/[m(m+1)] (Remark 5.8) and P_p(1/m)=d/p for p≤m+1, while P_p is decreasing in p (Lemma 3.1). Thus
    V_G(ν;1/m)=1/[m min(s(ν),m+1)].
This particular consequence also follows directly from Proposition 5.7's divisor upper bound at reciprocal cutoffs and lower ray/staircase constructions, independently of the bulk of the more general induction. For q integer 2≤q≤m+1 the CDF at t=1/(m q) reads
    C(q)=1/∏_p p^a_p(k_p),    k_p=max{e:p^e<q} (0 if empty).
All p-primary Ferrers columns up to p^k≤m are therefore visible.

**Sharp uniform cutoff if N=|G| is known**:
    m₀(N)=max_{p^n || N, n≥2} p^floor(n/2)
(default 1, allowed read m≥2).
At this cutoff one histogram determines the isomorphism type of every G of order N. To see why half the total exponent suffices, consider a p-group partition λ of n and its conjugate columns r_k=a_p(k)−a_p(k−1). Knowing first K=floor(n/2) columns and n fixes remaining partition: if r_K≤1 the tail is a single row or empty; if r_K≥2 the visible part uses ≥2K boxes and at most one box remains. Necessity follows from the two partitions (k+1,k−1) and (k,k) of 2k (omit a zero part). For any missing depth k≤floor(n/2), they agree on every other clipped area a_p(j), and padding by common 1-parts reaches n. Thus any cutoff below m₀ has a counterexample even when determinant orders at all primes are known.

More generally a fixed prefix (r₁,...,r_K) has exactly p_{≤r_K}(n−Σr_i) completions, the number of partitions of the remaining boxes into at most r_K parts (equivalently the tail columns have heights ≤r_K). At N=128, the 15 group types appear in 7 histogram classes at m=2, 13 at m=4, and 15 at m=8. The m=2 fiber sizes by rank are 1,3,4,3,2,1,1. Unknown order needs a larger guaranteed cutoff; e.g. p^k and p^(k+1) cyclic groups cannot be separated until that next power is visible. For bounded unknown order N_max the largest prime power ≤N_max suffices and is necessary in this worst-case sense.

**Exact physical threshold read budget.** If each read gives one C(q), known N, then for each prime and each k≤floor(v_p(N)/2) the read panel must include a q with
    p^k+1 ≤ q ≤ min(p^(k+1),m+1).
These intervals give precisely the necessary and sufficient panel condition. Sufficiency is column reconstruction. Necessity is the pair (k+1,k−1) vs (k,k), padded, differing only in area at k. In particular an optimal panel is interval stabbing by the right-endpoint greedy rule. This reduces a multi-prime arithmetic budget to a finite boundary selection problem. Example N=2^10·3^7·5^4·7^3, m₀=32: five q-values 4,8,16,32,33 suffice; the five disjoint dyadic intervals give the matching lower bound. They recover all 11 required local areas without treating each factor as a separate physical read.

## 4. For one primary factor, even the exact mean suffices

Let |G|=p^n, n≥2, K=floor(n/2), m=p^K, d=1/m, C_k=|p^kG|. The count at q=p^k is C_(k−1)−C_k and the baseline count is C_K. Let B=N m(m+1) E[V/d], an integer. Then
    B=(m+1) Σ_(k=1)^K (C_(k−1)−C_k) p^(K−k) + m C_K
     =(m+1) N p^(K−1) − (m+1)(p−1) Σ_(k=1)^(K−1) C_k p^(K−k−1) − C_K.
For K=1 this directly gives C_1. For K≥2, modulo m+1 we recover C_K mod m+1. It is a power p^a with 0≤a≤K+1 (either all exponents <K, so C_K=1, or a_K≥K and n−K≤K+1). Those powers are pairwise distinct modulo p^K+1: a smaller gap than K cannot give 1, gap K gives −1, gap K+1 gives −p, none equal 1. Thus recover C_K exactly. Subtract it and divide by (m+1)(p−1) in the displayed formula; the sum is a base-p numeral with 1s at distinct positions n−a_p(k)+K−k−1, strictly decreasing as k increases. Read these positions to recover all C_k. The previous sharp cutoff theorem finishes the partition.

Hence even a single exact rational average encodes the entire primary Smith type at the same sharp cutoff. This is not a cheap noisy real statistic: different means may be separated only at the scale 1/[N m²(m+1)], so full exact precision matters. Replayed 114,508 partitions for p=2,3,5,7 and exponents2..30 with no collisions.

## 5. Extension defect = ratio of capacities; split test at sharp cutoff

Let 0→A→B→C→0 be a short exact sequence of finite abelian groups. For L=L_d(t) the elementary exact sequence
    0→A/(A∩LB)→B/LB→C/LC→0
gives
    C_B(d,t)/(C_A(d,t) C_C(d,t)) = |(A∩LB)/LA|.
The capacity ratio measures exactly the *marked saturation defect*, a positive integer. It is 1 for every L precisely when A is pure in B, hence precisely when the sequence splits: if A∩hB=hA then a lift b of any cyclic quotient generator of order h can be corrected by an a∈A with h b=h a. The corrected lift has order dividing h and gives a section on that generator. Conversely split sequences plainly satisfy purity.

With |B| known, a single histogram at d=1/m₀(|B|) (and the histograms of A,C at the same cutoff) is sufficient to decide splitting: equality means B and A⊕C have identical histograms, hence identical Smith types, hence all purity ratios are 1. Sharpness follows from the non-split cyclic extension C_{p^k}→C_{p^(k+1)}⊕C_{p^(k−1)}→C_{p^k}, embedding 1↦(p,1), for missing depth k. The split group C_{p^k}² differs only at that depth; pad by common split C_p summands for the desired total order.

For a formal direct-product sequence G_m=∏_(j=2)^m F_j, the histogram ratio C_{G_m}/C_{G_(m−1)} exactly recovers C_{F_m}, letting a consecutive-rank comparison isolate every internal torsion column, not only |F_m|. **If** the actual finite localization quotients in a motivic computation are identified with such groups, this is a possible extra audit of compatibility. For non-split extensions the ratio contains an explicit defect, so the direct-product replacement cannot simply be presumed. The Lichtenbaum paper's own §25.3 compares normalized volumes and finite indices, not these capacity histograms; its theorem only requires group orders, so this is an additional finite model test, not a criticism based on asking it to prove more than it claims. Nor has an actual absolute-shtuka chart producing this spectrum been found.

## 6. Petersen example

The current [signed crossing-to-repair incidence census](https://github.com/eliottcassidy2000/abstract-structures/blob/951e3306b491a6a3c03487b70bf6ba5c7f1a8f4c/abstract-concepts/petersen-crossing-repair-signed-integral-cover-obstruction.md) gives saturated cokernel T=(Z/2)^5 ⊕Z/4 with order128. At d=1/2 its histogram is 126 classes at 1/4 and two at 1/6; the deep order-two class is merged with zero. At d=1/4 it is 126 at 1/8, one at 1/16 and one at 1/20. Thus the mod4 obstruction is exposed by reducing the cutoff. Compare two order128 rank-five group types (Z/2)^4⊕Z/8 and (Z/2)^3⊕(Z/4)^2: both agree at m=2 (124 classes at d/2 and four at the baseline), yet at m=4 the first has two classes at d/4 and the second three. A determinant plus binary rank misses the hidden depth. The worst-case m=8 threshold for all groups of order128 is enforced by (4,2,1) versus (3,3,1) in exponent partitions (differ only at k=3). This is a literal Ferrers normal form for the marked repair register.

## 7. Exact executable verification

```python
from fractions import Fraction
from collections import Counter
from math import prod
def parts(n,m=None):
    if not n: yield (); return
    if m is None: m=n
    for a in range(min(m,n),1-1,-1):
        for t in parts(n-a,a): yield (a,)+t
def areas(lam,K): return tuple(sum(min(k,x) for x in lam) for k in range(1,K+1))
def num_mean(p,n,K,lam):
    m=p**K; C=p**n; z=0
    for k in range(1,K+1):
        D=p**(n-sum(min(k,e) for e in lam))
        z+=(m+1)*(C-D)*p**(K-k); C=D
    return z+m*C
checks=0
for p in (2,3,5,7):
    for n in range(2,31):
        K=n//2; pp=list(parts(n))
        assert len({areas(lam,K) for lam in pp})==len(pp)
        assert len({num_mean(p,n,K,lam) for lam in pp})==len(pp)
        checks+=len(pp)
assert checks==114508
assert [len({areas(lam,k) for lam in parts(7)}) for k in (1,2,3)]==[7,13,15]
def hist(lam,p,m):
    K=0
    while p**(K+1)<=m: K+=1
    old=p**sum(lam); z={}
    for k in range(1,K+1):
        new=p**(sum(lam)-sum(min(k,e) for e in lam))
        if old>new: z[Fraction(1,m*p**k)]=old-new
        old=new
    z[Fraction(1,m*(m+1))]=old
    return z
assert hist((2,1,1,1,1,1),2,2)=={Fraction(1,4):126,Fraction(1,6):2}
assert hist((2,1,1,1,1,1),2,4)=={Fraction(1,8):126,Fraction(1,16):1,Fraction(1,20):1}
def plan(factors):
    m=max([2]+[p**(n//2) for p,n in factors])
    intervals=sorted((min(p**(k+1),m+1),p**k+1)
                     for p,n in factors for k in range(1,n//2+1))
    q=[]
    for hi,lo in intervals:
        if not any(lo<=x<=hi for x in q): q.append(hi)
    return m,q
assert plan([(2,10),(3,7),(5,4),(7,3)])==(32,[4,8,16,32,33])
```

## 8. Independent historical lenses

- [Ferrers integer decomposition atlas](https://github.com/eliottcassidy2000/math/commit/5a24e2a1f5b22e2ae5b165fe2138d9263c7e3945): different decomposition families can share the same area; clipping successive columns and recovering tails is the rigorous new dictionary from integer partitions to Smith exponents.
- [Orlik–Solomon arrangements across the repo](https://github.com/eliottcassidy2000/math/commit/bc6ec578d685de22bca02b76a6a8a6383d02ecf8): ranked layer data and complement measures carry finer information than an Euler total. Here capacity spectra recover finite torsion layer counts, not the actual Betti cohomology.
- [Reflected CRT torsion-delay distribution](https://github.com/eliottcassidy2000/math/commit/94cdf6805baefa14b26fd3c03420a30a4e4026f8): fixed rational rank does not determine the divisor-profile delay. The new extension ratio gives a separate exact diagnosis of which marked images fail integral splitting.
- [Fibonacci L-function / Dedekind zeta archive](https://github.com/eliottcassidy2000/math/commit/9904620682b7ce6fa5ab89ee56baf7430292952a): the old Cassini-norm/class-number analogy is not a special-value theorem; today's source comparison requires actual arithmetic lattices. The finite model specifies precisely what a stronger invariant than a determinant could read.

This is a theorem about finite target-capacity spectra and torsion, building a common language among Erdős avoidance, Ferrers dimensions, Petersen repair and absolute arithmetic gluing. It is not a proof of the Lichtenbaum conjecture or the absolute-shtuka existence claim.
