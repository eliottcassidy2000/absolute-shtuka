# Project 03: exact raw-digit cost of separating normalized wild root groups

The [original grouping declaration](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L69) collects roots with a common L-th power into one polynomial. The [interface](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M75280.lean#L81-L103) and its [consumer](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L25-L36) do not invert this grouping by finite precision. Here is an exact toy test of when such inversion is possible. It complements the [archimedean grouped coefficient bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bad496db15e0048d90a430324b0b941783ac8594/research/heraclitus-project03-sharp-grouped-coefficient-envelope.md). Original archive attribution is recorded by the [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html). The [parallel reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged; it is not verification of this new test.

Work over R=Z_p[zeta] for zeta a primitive p^a-th root, with uniformizer pi=1-zeta and normalized valuation v(pi)=1. Take n consecutive modes alpha_i=alpha_0*zeta^i for i=0,...,n-1, where n<=p^a, alpha_0 is a unit, and p^a divides L. Starting from the actual expression
```
G_r(X) = sum_i alpha_i^r P_i(LX+r),
H_r(Y) = alpha_0^(-r) G_r((Y-r)/L) = sum_i zeta^(ri) P_i(Y),
```
declare the measured tape to be the transported H, not the raw G. It is integral by its last expression when the P_i are integral. For each coefficient slot the first n progression reads H_0,...,H_(n-1) have Smith valuations
```
s_k = sum_(i=1)^k p^v_p(i)
    = k + sum_(b>=1) (p^b-p^(b-1))*floor(k/p^b),   k=0,...,n-1.
```
Consequently the worst-case extra precision to recover all P_i modulo pi^u is exactly s_(n-1) beyond u. **No extra normalized phases can reduce that worst-case cost.** For all eight dyadic modes the profile is (0,1,3,4,8,9,11,12); for all nine triadic modes it is (0,1,2,5,6,7,10,11,12). The result exhibits weighted nested steps, rather than just a rank drop.

## Proof by a Newton staircase

Change the column basis from the power monomials in a variable Z to the monic Newton polynomials F_k(Z)=product_(j=0)^(k-1)(Z-zeta^j). The basis change is unimodular. In the row at r=k, F_k(zeta^k) has valuation s_k because v(1-zeta^i)=p^v_p(i) for 0<i<p^a: the extension from the primitive p^(a-v_p(i)) level has uniformizer scale p^v_p(i). For any other r, either the polynomial is zero at zeta^r, or the same valuation computes from the k consecutive differences r,r-1,...,r-k+1, reduced modulo p^a. For each b the interval contains at least floor(k/p^b) multiples of p^b. Expanding each weight by p^v_p(i)=1+sum_(1<=b<=v_p(i))(p^b-p^(b-1)) shows every entry in column k is divisible by pi^s_k.

The first n rows now factor as a lower-triangular integral matrix with unit diagonal after scaling each column by its own pi^s_k (the diagonal entries can be arbitrary units), times the diagonal Smith matrix. This proves exact recovery at u+s_(n-1). Conversely the monic F_(n-1) supplies a primitive difference of input coefficient vectors whose every phase read is divisible by pi^s_(n-1). Multiplying it by pi^(u-1) gives indistinguishable normalized tapes through u+s_(n-1)-1 while the leading input coefficient differs modulo pi^u. This proves the optimality for any set of normalized phases, even all phases.

## Scope and source dependency

The original proof normalizes only the forward affine substitution and coefficient size; it avoids dividing raw finite-precision data by L. Recovering the normalized slots from a raw G tape of degree at most D can use the safe budget D*v(L) extra digits (apply inverse scaling and then integral translation), but readings across raw slots can carry redundant information, so the normalization tax is not claimed to be sharp for that different shared-data problem. The toy result is local, uses explicitly known consecutive roots, and asserts neither effective global Skolem bounds from finite samples nor a geometric absolute-shtuka descent datum.
