# Prime-power root clusters: exact fixed and adaptive fault budgets

Let s=p^k, k≥1, and let s distinct p-adic roots share a nonzero residue modulo p. At the clean precision t+D for recovering the exponential coefficients modulo p^t, with D the largest inverse-denominator exponent of the initial Vandermonde, the exact universal budgets for e wrong reports and h flagged erasures are
```
fixed:     s(2e+h+1);
adaptive:  s(e+1)+e+h.
```
Queries are at distinct nonnegative integer times. The adaptive policy may pick times based on previous replies. This is the prime-power-rank counterpart to the [binary three-root fixed exception](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da09b153c4b7a566590daf8c54eb441977447a0e/sources/project03-binary-cluster-all-noise-optimal-residue-balancing.md), not a proposed formula at rank three.

## Fixed times and a witness for each missing class

Normalize the common residue to one (a known unit rescaling at each time). Modulo p the recurrence chart is `F_p[X]/((X−1)^s)` and `X^s=1`, since s is a power of p. The s time classes give precisely the first s monomial basis vectors. Reading one of each thus gives an integral recurrence-chart inverse, then the initial inverse costs only D digits. At least d=2e+h+1 in each class suffices for correction: any two targets that differ must disagree in every report of at least one time class, since otherwise their agreement would include a clean basis.

The converse is witnessed by one actual root set `x_i=g^i` for `0≤i<s`, with `g=1+p^L`, L≥2. For n≠j the standard lifting calculation gives `v_p(g^n−g^j)=L+v_p(n−j)`. The valuation of each initial Vandermonde denominator is
```
D=(s−1)L+v_p((s−1)!).
```
Indeed each full class register has the same difference valuation count relative to a given site; the inverse Lagrange numerator is monic, so this denominator depth is attained. Given any target time class a modulo s, use the coefficient polynomial
```
P_a(Z)= product_(0≤j<s, j≠a) (Z−g^j).
```
Its leading coefficient is one, and the associated exponential sample at n is P_a(g^n). For n≡a mod s the valuation is exactly D. In any other class, one factor has extra valuation ≥k from hitting that class, and the omitted residue removed a difference of valuation at most k−1; all other terms are unchanged from the register count. Thus those samples have valuation at least D+1 (or are zero). Scale P_a by p^(t−1). The result is a genuine coefficient change mod p^t, **visible precisely in class a** at precision t+D. This proves the exact fixed requirement on every residue class.

## Adaptive upper bound

At observation precision `p^(t+D)`, any root is a unit, so one common integer period is `φ(p^(t+D))`. Take multiples also of s if needed. Querying fresh times in the resulting progression for each base time 0,…,s−1 is an exact repetition of that one base value, not an approximation or a physical reread of a used time.

Ignore flagged erasures until a value arrives. In each coordinate keep its modal count P_i and second count Q_i (zero for any unseen alternative). If M_i replies have arrived, let A=sum_i(M_i−P_i), the minimum total number of wrong replies compatible with a proposed base vector. Query only a coordinate with `P_i−Q_i≤e−A`. If none exists, the modal vector is uniquely decodable. While raising a modal count, its previous value satisfied `P_i≤Q_i+e−A≤e`; hence no modal count can ever exceed e+1. The final number of nonerased reads is `sum_i P_i + A ≤ s(e+1)+e`, and adding h allows for every flagged erasure. The clean Vandermonde inverse now extracts the desired coefficients. The stopping proof is the bounded number of physical reads; it does not follow merely from a recursive description.

## Adaptive lower bound

Erase the first h queries and then answer zero until, just before some time class is about to get its (e+1)st nonerased query, every other class already has at least e+1. Until this point the all-zero candidate and the class-isolated witness for any low-count class are both possible, so a universally correct algorithm cannot stop. In this last class let the first e replies remain zero, and give the next e replies as the exact nonzero values of the fixed witness P_a scaled above. Answer zero elsewhere. At that point both candidate sequences are still consistent with at most e substitutions and the initial erasures. A further read in that class is necessary. Hence every policy has a path of length at least `h+(s−1)(e+1)+(2e+1)`. The lower bound makes no assumption that times were chosen in useful progressions: the geometric witness is supported on the entire time class regardless of its physical times.

The proof keeps the [exact residue repeat and first-hit marks](https://github.com/eliottcassidy2000/math/blob/c98d89c5400df0a5f3da37d090561a7a1c788892/research/lonely-runner-sixteenth-physical-complements-exact-erasure-budget.md), the [prime-power marked inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md), and the [bounded recursive checker distinction](https://github.com/eliottcassidy2000/math/blob/301618c97622f205216bee5b29c68e175eff3b4d/research/lonely-runner-p31-kleene-arithmetic-endpoint-tensor.md) separate. Rank gives a sufficient clean basis, the finite-precision witness makes the class distances sharp, and the global error account pays for the adaptive gain. Nothing is asserted about noisy reads in the actual Lean proof.
