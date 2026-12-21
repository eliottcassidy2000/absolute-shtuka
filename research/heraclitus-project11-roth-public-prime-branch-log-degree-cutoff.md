# The smaller Roth selector reaches the prime branch used in the published bound

The earlier [budget transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90af906ca47abdfd49319ee0e421624aae58305b/research/heraclitus-project11-roth-budget-parametric-source-transport.md) used the generic envelope B(k)=2^((k+2)^80). The published proof does **not** use that envelope. It calls a two-parameter prime selection bound keeping dimension n separate from witness level k. Following that branch gives, at paper level, the following alternative closed upper bound for the same outer Roth statement:
```
           C_new(d,t) = 2^(2^48 A² n³),                  d≥3,
n = 12(floor(log₂ d)+1)(t+1)²+2,    A = ceil(log₂(n+1))+10.
```
Use the smaller of this and the existing public cutoff if desired, and keep the existing bound for d=2. At fixed t, the power in the exponent changes from O((log d)^5) to **O((log d)^3 (log log d)^2)**. No stronger prime-distribution theorem is used. The improvement is a paper-level recombination of the released proof with a smaller numerical selector; this replacement has not been rebuilt in Lean.

## Identify the actual branch before substituting k

In the [published-branch proof P.M00090, 98–125](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L98-L125), w978737 invokes the direct w794403 at fixed a=3 and s=2, not the B(k) envelope. The proof of [w794403 in P.M51623](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M51623.lean) has type w877623: [P.M09223, 38–42](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M09223.lean#L38-L42) universally quantifies over every k with a,n,s≤k. In that type, call the common prime bound B_*(n,k). Hence the smaller k is valid by **reinstantiating** the theorem, not by monotonicity at the older k. Pass the same k into the budget-parametric w160844 substitution described in the transport note, then use the generic outer w730895 exactly as in the published branch.

The [uniform 34nT selector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/217da296b0bb07b427ad3c80c38e6a8548700078/research/heraclitus-project11-roth-uniform-outer-selector-no-degree-square.md) already suffices. The sharper [8729/300 selector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c9e698eec49d1609c739e0325fe681fd3aa2cee/research/heraclitus-project11-roth-sharp-uniform-outer-selector-8729-over-300.md) can only improve the instantiated exact bound, but is not needed in the displayed envelope. Here T=12(t+1)≤n, e=34nT≤34n², d≤2^n. The selector's elimination term is (e+2n+2)^(4n−2)≤2^(8An). Its K and 4n are also bounded by 2^(8An). Therefore h≤3·2^(8An), and k=max((2d)^3,6h+e+8(d+2))≤2^(9An). This is the point that removes direct log d dependence from log k beyond n.

## Reconstruct and bound the exact prime expression

The definitions [P.M09223, 20–22](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M09223.lean#L20-L22), [P.M67108, 6–13](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L13) and [P.M12451, 6](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M12451.lean#L6) give the following exact expressions when a=3,s=2:
```
X = 2(1000k^8)+2,  R=X^(4620n+40),  E=X^20,
S = (2 floor(sqrt(floor(log₂(1260n))+1))+3)^2,
D = 4 · 2^[210(floor(log₂ n)+2)n² S] · (128 n³ S (210n)^4 E^4)^(210n),
m = (R+1) D²,
L_* = [(100 m³)^200 · 3^(100n²)]^[530 · v533259(n)],
B_* = [10^4 k^8 ((L_*+1)R+1)]².
```
The exponent 210n is from (4s+2)(2s+3)a n, not from the outer degree. In particular, treating this coefficient as multiplying log d would be an erroneous substitution. The original [P.M00090, 63–70](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L63-L70) already proves 530·v533259(n)≤2^17 n. We only sharpen the log estimates around its input.

All logarithms below are base two. Since n≥26 and A≥15, we have
```
log X ≤ 73An,    log R ≤ 337406 An²,    log E ≤1460An,
S ≤ 12A,        log S ≤ A,              log(210n) ≤ A+8.
```
For S use floor(log(1260n))+1≤A+2 and (2 sqrt(A+2)+3)^2≤9(A+2)≤12A. Then
```
log D ≤ 2 +2520 A²n² +210n(39+8A+5840An) < 2^17 A²n²;
log m ≤ 1+337406 An² +2^18 A²n² < 2^19 A²n²;
log[(100m³)^200 ·3^(100n²)] < 2^29 A²n²;
log L_* < 2^46 A²n³.
```
Substitution into B_* yields
```
log B_* ≤ 2^47 A²n³ +674812 An²+144An+32.
```
Finally the two explicit source wrappers have cutoffs
```
C_bin = [((2B_*+1)(k+1)^2)+1](d+2)^2,
C_outer = (d+4)[C_bin+8(d+2)(t+1)].
```
For n≥26, d≤2^n, t+1≤n, k≤2^(9An), B_*≥1, the aggregate overhead in log C_outer over log B_* is at most 18An+3n+16. The displayed tail plus this overhead is far below 2^47 A²n³. This proves the closed envelope above.

## What is checked

The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) still certifies the original released statement. The public reading edition remains [f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e); its named formulas aid navigation but do not check the new bound. The dependency improvement here replaces an earlier insufficient comparison with the generic B(k) envelope by an exact match to the **actual** two-parameter prime declaration, and carries the numeric change through an explicit degree-sensitive closed form. Formal encoding and Lean rebuild are still missing. No connection to a recovered absolute-shtuka geometry is asserted.
