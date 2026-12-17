# Minimal affine Frobenius menus: one least extension degree and sharp fixed probes

In the [binomial minimal-wing construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4afacfcf886902b8df4f6c4ea5b7b60434d91616/sources/project11-minimal-binomial-packet-local-frobenius-menu.md), fix the local residue prime p and wing size t coprime to p. The normalized Frobenius is f(x)=px+b on Z/t. Exclude the known central bucket from point counts. **The least extension degree Q in which the wing has any point classifies the entire geometric cycle spectrum, and even the affine conjugacy class at this p,t.** It need not be the degree that splits the wing. No information about the absolute Witt witness is supplied.

## Local calculation and the composite clock

For each ell^a exactly dividing t put s=min(a,v_ell(p−1)), r=min(s,v_ell(b)). These clipped r values classify affine conjugacy with multiplier fixed: changing the origin adds a multiple of p−1 to b, and multiplying the labels by a unit multiplies b by a unit. On each prime power the units are transitive on elements with a fixed truncated valuation; CRT glues these affine relabelings.

If r=s, the component is conjugate to pure multiplication and has a fixed point. Write q_ell=1 in this case. Otherwise every local orbit has the same length:
```
q_ell = ell^(a−r)                    unless ell=2 and v_2(p−1)=1;
q_2   = 2^max(1,a−v_2(p+1)+1)      in that exceptional case (necessarily r=0).
```
Indeed f^k(x)=p^k x+bS_k, with S_k=1+p+...+p^(k−1). Solvability of the fixed-point congruence requires v_ell(bS_k)>=min(a,v_ell(p^k−1)). If r<s this is equivalent to v_ell(bS_k)>=a, and then all points are fixed. For odd ell with ell|p−1, or ell=2 with p≡1 mod 4, the usual lifting-the-exponent calculation gives v_ell(S_k)=v_ell(k). In the exceptional binary case odd k has valuation zero and even k has v_2(S_k)=v_2(p+1)+v_2(k)−1. These valuations follow by factoring geometric sums first for prime steps, then multiplying coprime steps. They give the displayed periods. The exponent when r=s is zero; for r<s it is positive and different for each possible r, including the one-option binary exception.

Put Q=product(q_ell). Each pure multiplication component has a fixed point, and each remaining component returns exactly at multiples of q_ell. It follows that for every extension n>=1
```
#Fix(f^n) = 0                  when Q does not divide n;
#Fix(f^n) = gcd(t,p^n−1)       when Q divides n.
```
The nonzero case is the cardinality of the solution coset of a linear congruence. Möbius inversion gives the number of degree-k cycles as (1/k) times the sum over n|k of μ(k/n)#Fix(f^n). Since q_ell recovers r, Q recovers the affine class, though not the literal b in a chosen coordinate frame. For a binomial residue wing, each class occurs: the observed b runs through its residues modulo gcd(t,p−1); changing a generator and root origin acts exactly as above.

## Sharp nonadaptive read budget

A probe at extension n may return the complete point count, but at fixed p,t it carries only the one bit Q|n. For each prime ell|t the exponent v_ell(Q) has s+1 possible values, forming a known ordered list (there may be gaps). All combinations occur. The exact number of fixed, noiseless probes to recover the cycle class is
```
sum_(ell|t) s = sum_(ell|t) min(v_ell(t),v_ell(p−1)).
```
For the upper bound take one threshold per gap in the ordered list for a given prime, holding all other exponents at their largest possible values. For necessity fix all other coordinates at their maxima and compare two adjacent choices at one prime. A distinguishing probe must place its threshold inside that gap, and above or at the maximum on all other primes. Requirements for different gaps and for different primes are disjoint. This proves sharpness even when a probe returns the whole count. Adaptively, ordinary binary search on each coordinate gives the upper bound sum ceil(log2(s+1)); no claim here that this is always the joint adaptive optimum. If arbitrary fixed probe answers may suffer e lies and u erasures, exact recovery requires and suffices to take (2e+u+1) probes for each separating threshold. Distinct extension degrees with the same effective threshold are possible by multiplying by primes outside t. The errors are assumed to affect separate returned reads.

For t=24,p=13 the possible Q are {1,3,4,8,12,24}; the fixed bank needs exactly three probes. At t=24,p=7 the binary exceptional case has local free period two, not eight. The four possible Q are {1,2,3,6}, requiring two fixed probes. A point count over the base field alone does not generally see these distinctions.

## Verification and archive crosswalk

Direct cycle decomposition tested all multipliers 2 through 53 coprime to each t from 2 through 110, and every b mod t: 193,998 affine maps and 6,064 p,t-specific affine-class cells. The least cycle length and the injection from class to Q agreed in all tested cases. The proof above also gives a replay without iterating permutations: factor t, clip valuations, then apply the two cyclotomic-period cases and Möbius inversion.

The [root perspective card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) keeps the transition's local coordinate until deciding whether it can be discarded; this is a positive case where one coarse invariant is complete in a restricted affine family. The [older golden order test](https://github.com/eliottcassidy2000/math/blob/020dcabbc1ec278a8722ebf1c97ee6c49008bfe0/research/first-42-divisor-clock-fibonacci-full-period.md) supplies the warning that a rotation's order can differ from the order of a marked read. The [October Golay audit](https://github.com/eliottcassidy2000/math/blob/f74dea9e0faee5895ae8db9e752c132b052c762d/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/audit/check_leech_independent.py) has genuinely different orbit and enumeration information; it does not justify calling a general permutation reconstructible from first-return degree. Finally the [prime-valuation column budget](https://github.com/eliottcassidy2000/math/blob/8df9805b62ff6143f7b16bbdd4cf23e8b88b5da7/research/zero-wedge-proper-row-general-modulus-prime-power-surcharge.md) gives the same private-adjacent-pair proof move for a different residue family. No such affine family has been forced for actual prime differences.

## Two exact adaptive contrasts

The least-extension classification also agrees with [the independent first-extension proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e5fb55af36f2ac08919f859589e233e202ac9b8/sources/project11-binomial-frobenius-first-extension-sufficient.md). Its next question, adapting the extension probes, has two opposing small examples. Identify the allowed exponents with their ranks. A count query cuts out a coordinatewise lower orthant; ranks need not be consecutive actual exponents.

* For list sizes (3,5), the adaptive optimum is four, below the five probes from separate binary searches. First select an orthant of size 2 by 4, which leaves 8 yes points and 7 no points. The yes branch is a rectangle and takes three more reads. In the no branch, ask for the first three positions on the five-valued coordinate. This selects three of the points, all on the last row, and those take two reads. The remaining four split two-by-two at the second row; in each pair one coordinate comparison resolves the answer. Information alone gives the lower bound four.
* For sizes (3,3,3), the optimum is six, strictly above the information bound five. If five queries worked the first yes branch would need 11 through 16 points. The only such size of a lower orthant is 12, from side lengths (2,2,3) up to order. The 15-point no branch is an L-shaped 5-cell figure times a 3-element coordinate. Its first remaining query would need to split it into sizes 7 and 8. But the orthant meets the L in 0,1,2 or 5 cells; multiplying by 1,2 or 3 never gives 7 or 8. Separate searches use six. The obstruction uses geometry of the allowed probes, not their binary alphabet alone.

Both list-size profiles can occur in binomial Frobenius examples: take t a product of the relevant prime powers (exponents one less than the list lengths), and a prime p≡1 mod t, so no list is clipped.
