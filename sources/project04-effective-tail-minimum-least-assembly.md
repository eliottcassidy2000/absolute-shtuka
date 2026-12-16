# Project 04: effective tail minimum and least simultaneous assembly

This combines [the finite cutoff optimization and unit base](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5dab506d7cb6ce99a89a8868eb9cd3652d7a3bb5/sources/project04-optimal-cutoff-window-and-unit-base-level.md) with [the gcd-quotient growth transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c069ab742134ac58e7054c5339e01bd965af872/sources/project04-point-assembly-gcd-quotient-preserves-ack9.md). The source-selected function B need not be assumed monotone. Its lower tail envelope is monotone and can be evaluated by a **finite** search. This produces a whole history that divides every competing history at every stage of this scalar interface, rather than just a least next witness for a frozen history.

## Source lower bound and finite cutoff search

Write C_n(m) for the first branch's bound in [M71097:9–10](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M71097.lean#L9-L10). In ordinary notation it is
```
C_n(m) = [2a_n+2 + (2a_n+2)mn + 1+a_n]^(n+1).
```
In particular it is nondecreasing in m. In [M20565:14–18](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M20565.lean#L14-L18), put t=2(C_n(m)+1)(n+3), and define
```
u(n,m) = max(n,t,(n+1)(t(n+1))^n).
```
Every s≥u satisfies the scalar conditions in that caller; the published choice s₀ is the sum of these three quantities.

To see that the search can extend beyond s₀ but remain finite, follow the actual B selected by [M21013:9–12](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M21013.lean#L9-L12). It preserves the bound of [M85208:w493969](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M85208.lean#L56). The arithmetic output there is the core bound at s₄, and [w992543:12–15](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M85208.lean#L12-L15) gives s₄≥s₃≥s. For a positive input v, [the core function in M95862](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M95862.lean#L105-L116) is 2^N C+1+2e, with e=cG(v) and N=v^v·v²·e·(2v+1). Here C≥1 from [M87566's witness in v042171](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M87566.lean), whose outer form is (f+1)c₂(…)+1. Also e≥v for v≥1: be explicit that [M54768:w868153](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M54768.lean) selects v·c(v)·(2v+1), and [M45815:w361913](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M45815.lean) selects c(v)=v[v(v+1)]^v. Therefore
```
B(s) ≥ 2^s    for s≥1.
```
Given any reference s₀≥u≥1, the global `B↓(u)=min_{s≥u} B(s)` is realized in the finite interval [u, floor(log₂ B(s₀))]. Outside it B(s)>B(s₀). The search does not claim computational practicality. It improves on restricting the search to s≤s₀: it includes every candidate that could actually beat the reference value. B↓ is the greatest nondecreasing minorant of B on positive inputs, by inclusion of the tails.

## Divisibility-minimal at every dimension

Put N_n(m)=max(2C_n(m),B↓(u(n,m))). Then N_n is nondecreasing in m because both C_n and u are, and B↓ is. Write L_j=lcm(1,…,j). Start T_0=T_1=1 using the empty-determinant branch at dimension zero. At positive dimension set
```
T_(n+1) = lcm(T_n, L_(N_n(T_n))).
```
In any competing admissible scalar assembly, write its levels m_n and chosen cutoffs s_n≥u(n,m_n); each step must carry m_n forward and cover the full new level interval. If T_n|m_n, then T_n≤m_n, and
```
N_n(T_n) ≤ N_n(m_n) ≤ max(2C_n(m_n),B(s_n)).
```
Both inputs to the defining lcm of T_(n+1) divide the competing next level. Thus T_j|m_j for **every j**, including when later obligations are allowed to depend on history. In particular no deliberately larger earlier multiplier or later cutoff can improve any later level in this universal scalar model. Minimality still concerns the source's dense level interface, not the actual set of geometric levels realized by the theorem.

Since the optimal B↓ is no larger than B(s₀) pointwise, the previous gcd-quotient argument retains the old Ackermann bound unchanged. The result is a source-level analysis of the numerical glue; it is not a new Lean compilation or an absolute shtuka.
