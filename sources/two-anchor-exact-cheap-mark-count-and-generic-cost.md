# Counting cheap unit marks in the fixed two-anchor sector

Use the [shortest modular product formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/863d6377279741aa1b2d1bd0da1e0b079d82cc01/sources/two-anchor-modular-shortest-product-hard-marks.md) for D=p^k and N=p^e dividing D, p odd. A unit mark is indexed by r=−κ⁻¹ mod N. Write J(r) for the smallest determinant among primitive rational frames, allowing all bad primes other than p.

**Exact small-cost law.** For an integer B≥1 with 4B²≤D and B²+1<N, precisely
```
2 sum_{n≤B, p∤n} 2^ω(n)
```
unit marks have J(r)≤BD−1, where ω counts distinct prime factors and ω(1)=0. Each comes from a unique signed reduced fraction ±s/c with cs≤B and p∤cs.

Indeed a minimizing frame has an opposite-sign representative whose shorter diagonal is s=||cr||_N, giving J=s(cD−s)≥cDs/2. Thus J<BD implies cs<2B. If cs≥B+1 then J=csD−s²≥(B+1)D−4B²≥BD, impossible. At a minimum gcd(c,s)=1 (otherwise divide both diagonals and the off-diagonal by their common factor, prime to p). Conversely a reduced fraction r≡±s/c mod N with cs≤B produces an opposite-sign frame with determinant csD−s²≤BD−1. Two fractions give distinct residues: the absolute cross sum |±sc′ ∓ s′c| is bounded by B²+1, since sc′ and s′c are positive integers with product at most B² and hence sum at most B²+1. So congruence forces rational equality. The ordered coprime factorizations of n are counted by 2^ω(n), allocating each prime power whole to one side or the other.

**Upper bound on the cheap tail at any cost.** For uniform r among the φ(N) units and K=floor(2T/D),
```
Pr[J(r)≤T] ≤ 4 (T/D) H_K / φ(N),  H_K=sum_{c=1}^K 1/c,
```
with a zero right-hand side when K=0. Each witness requires c≤K and s_c≤2T/(cD), and multiplication by a unit c permutes the unit marks. Count at most 2 floor(2T/(cD)) residues for that c and take a union bound. In particular, for fixed p and N→∞, a 1−O(1/log N) fraction of marks require more than DN/(log N)². This does not identify the limiting distribution at scale DN/log N.

**Replay.** The exact small-cost law passed 123 (p,N,D,B) checks with p∈{3,5,7,11}, N≤500, and D∈{N,pN}. At D=N=3125, exact modular minimization gives only 138 of 2500 unit marks with cost at most 100,000; the lower median is 721,434. This is a statement about finite local marks with the two anchors fixed, not about unrestricted shtuka gluing.
