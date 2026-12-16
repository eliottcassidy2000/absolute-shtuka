# Project 03 bad-prime norm: exactly what was lost, and an invertible local ladder

**Source ledger.** Reading edition [#931, HeightConjecture guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/7a058c882bb607496e284be0d185d19b26b66200/Guides/HeightConjecture.md#the-bad-prime-norm-bound) traces the caller back to [original Project 03 P.M34878:11–47](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M34878.lean#L11-L47), w105467. Its input is a positive rational integer n, not an arbitrary algebraic element. It chooses the prime ideal factors of (n), uses their pairwise coprimality to show their squarefree product divides (n), and compares absolute ideal norms. The proposition w748663 appears at [P.M00430:32–34](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M00430.lean#L32-L34). The bound is used as one named ingredient of the slope sharpness assembly w244196 at [P.M67914:61–65](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M67914.lean#L61-L65). The reconstruction below is independent local algebra; it does not assert that these reads appear in the Lean theorem.

Let d=[K:Q], and for each prime ideal P over p write e_P,f_P for its ramification index and residue degree. The exact scalar retained by the source's chosen support, at a single rational prime p, is

    B_K(p)/log p = Σ_(P|p) f_P.

Using d=Σe_P f_P, the gap for a general positive n is exactly

    d log n − B_K(n)
      = d log(n/rad n) + Σ_(p|n) Σ_(P|p) (e_P−1) f_P log p.

Equality holds exactly for squarefree n unramified in K (including n=1). In particular the scalar is blind to the cycle type of an unramified prime: at p=7, Q(√2) splits and Q(√3) is inert, but both have the same scalar 2 log 7. Taking the source inequality as an equality does not repair this loss.

## A finite field and nilpotent length ladder does recover the mixed profile

For positive m,k, tensor A=O_K/pO_K from F_p to F_(p^m). Keep only the local factors whose residue field is the base field F_(p^m). In each such factor B, take dimension of B/Jac(B)^k over that base field. Let L(m,k) be the sum of these dimensions (and L(m,0)=0).

For one P, the original local factor is a truncated DVR of length e_P with residue field F_(p^f_P). Over F_(p^m) its reduced residue algebra splits into gcd(f_P,m) copies of F_(p^lcm(f_P,m)), because finite fields are separable. It contributes rational residue factors iff f_P divides m, in which case there are exactly f_P of them. Base change commutes here with the radical-power filtration: the extended nilpotent ideal is nilpotent and its quotient is a finite product of fields, hence is precisely the radical, whose powers extend. The associated graded has one copy of the residue field at each grade 0,…,e_P−1; after splitting, each rational residue factor has one one-dimensional piece at each such grade. Therefore

    L(m,k) = Σ_(P: f_P|m) f_P min(k,e_P).

The Möbius transform in m first recovers P_f(k)=Σ_(P: f_P=f) min(k,e_P):

    f P_f(k) = Σ_(m|f) μ(f/m) L(m,k).

The first difference P_f(k)−P_f(k−1) then counts primes with (residue degree f, ramification at least k). Successive differences give each exact mixed count N(e,f). Since e f≤d, the full read set {(m,k): mk≤d, m,k≥1} suffices: for a fixed f and k≤floor(d/f), every m dividing f lies in that triangle. The terminal difference at k=floor(d/f) already counts equality at the maximal possible index; no extra ‘one past the end’ read is needed. The number of reads is Σ_(m≤d) floor(d/m)≤d(1+log d).

Examples: at p=7 the split and inert quadratics above have L(1,1)=2 and 0 respectively; L(2,1)=2 for both. Two local products with profiles {(1,1),(3,1)} and {(2,1),(2,1)} have equal total degree, equal radical norm and identical reduced rings. Their L(1,2) values are 3 and 4. These are realizable as products of tame local extensions for p>3. Division and second differences are on reported integers, not an analytic limit.

## What the ladder still forgets

At p=2, Q(√2) and Q(√3) are both ramified with (e,f)=(2,1), hence every ladder entry agrees. Their discriminants are 8 and 12, giving different exponents 3 and 2 in the respective local discriminants. Thus even the entire ladder does not recover the different, wild ramification or a glued Frobenius lift. One must keep more than ranks and lengths. The readout here is analogous to the [original Artin finite Fourier ledger](https://github.com/eliottcassidy2000/absolute-shtuka/commit/98f0e5f6f3c01dff0bf9d0607d9c06bcb7c3dac7) in retaining a named multiplication structure before projection; it is not a construction of global absolute-shtuka descent, or an independent proof of the height conjecture.
