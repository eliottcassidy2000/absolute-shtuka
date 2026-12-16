# Hidden-index recovery when whole jets fail and retained jets can be truncated

The [whole-jet fault budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b36451e3ef9892996676a5ec4d610115c2aebf0/sources/project04-faulty-full-index-sharp-total-thickness.md) distinguishes a wrong report from a low-precision correct one. Here an adversary can additionally **truncate a total of at most ℓ≥1 digits**, removing final digits of selected jets, with the new lengths flagged. A jet truncated to length zero carries no value. On top of that, up to t whole answers can be wrong and e answers erased. Work in the same algebraically closed positive-characteristic separable observer sector, and put R equal to the prime-to-characteristic radical of d.

Let N be the number of distinct observation points and sort the initial positive lengths. Write f=e+2t and k=N−f. There is no decoder if k≤0. Otherwise define
```
T = d+ℓ + [R>1 and k≥2].
```
**The exact test** is that the k smallest original lengths sum to at least T. In particular, among all N-point banks the least purchased total thickness is
```
max(T,k) + f·ceil(max(T,k)/k).
```

## Why one extra digit is sometimes necessary

Fix the flagged truncation pattern. A pair of different-index words can only cause failure if they agree on some k surviving positions: the other f positions can be erased or split between the two possible answers. For any survivor set write S for its original sum of lengths. If S<d+ℓ, one can spend no more than ℓ truncations to leave total length below d, so clean recovery fails. If S>d+ℓ, every allowed truncation leaves strictly more than d and clean recovery succeeds. Only S=d+ℓ needs analysis.

When R=1, the clean d-digit equality condition is unrestricted. When k=1, the only truncation reaching equality leaves one length d, a multiple of R. Both cases work. Now suppose R>1 and k≥2. Among the k positive capacities h_i, let v be any integral vector of retained lengths in [0,h_i] with sum d. Because 0<d<S, some entry is positive and some entry is below capacity. These can be chosen at different indices: if both properties were confined to the same index, all other positive-capacity indices would have to be both zero and saturated. Transfer one retained digit from a positive entry to a different below-capacity entry. Both v and its neighbor have the same total d and use exactly ℓ truncations. They cannot both have every positive entry divisible by R, since one changed by 1. Thus an available truncation violates the clean equality condition. The [clean counterexamples](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fa69a9c44e1f8f0d9d022ea263d13cf8f0209cc/sources/project04-sharp-positive-characteristic-full-hidden-index.md) then give different indices agreeing on those retained jets. This is why the extra digit is required even if the original lengths were all tame-radical multiples.

The worst survivor sum is the sorted first k. To optimize purchase, if their sum is U then the last f lengths are each at least ceil(U/k). Distribute U=max(T,k) evenly through the first k and repeat their larger length on the remaining f; this attains the formula.

For example, in characteristic two and degree six, two retained jets of lengths (3,4) do not withstand one flagged truncation: (3,3) would work but (2,4) can conceal the index. With four original jets and one wrong report, four lengths of 4 are optimal under one additional truncation. They cost 16, versus 12 if no truncation is possible.

This combines the [whole-report parity guard distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fault-tolerant-parity-guards-paired-pascal-fold.md), the [clock slit versus split erasure example](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/clock-seam-slit-versus-split-erasure.md), and the [jet-by-jet Frobenius precision rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/812cc5e91e0f722f0d4a6a18d10346807885e2ab/sources/project04-positive-characteristic-hidden-index-frobenius-jet-budget.md). In particular, a loss inside a retained comparison is not the same as a flagged loss of an entire comparison. The conclusion is local and does not transport the index across specialization.
