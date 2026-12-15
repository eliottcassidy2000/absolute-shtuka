# The released prime-selector proof has an asymmetric coefficient cap

This extends the [abc/Roth call-site cap test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a0a8d7a0834a76aafeb0fdc7b35134e4eb1cf787/sources/heraclitus-project11-abc-roth-exact-smallest-selector-budget-20261215.md) one dependency deeper. The public equal-envelope theorem is convenient but throws away a smaller coefficient parameter. Working before its monotone weakening recovers this parameter without lowering the stated height cutoff or changing the two terminal arguments.

The [reading edition at e816e70a2b0d](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/e816e70a2b0da144db3928deffb4f8318b964572/README.md) reports 7,923 renamed modules compiled. Its [PrimeSelectionTransfer.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/e816e70a2b0da144db3928deffb4f8318b964572/Edition/P/ExplicitBounds/P/PrimeSelectionTransfer.lean#L28-L67) names the two steps but the mathematical declaration below is from the original archive. This is a checked source/interface comparison and new estimate, not a fresh Lean build.

## Precisely where the equality of bounds is imposed

In [M00169:23–27](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M00169.lean#L23-L27), `w126023` turns the lifted preliminary selector with height parameters `J₀,Q` into a terminal selector `v285448` with the parameters

    lower J = max(J₀, (10^4 k^8 (Q+1))²),
    coefficient multiplier = Q+1.

This distinction is active in the proof: lines [28–40](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M00169.lean#L28-L40) use the coefficient hypothesis with Q+1 but use the square to pay the numerical height needed in the lowering step. The factors and relations are converted to the lifted chart; the last lines transport its selected prime back without changing the terminal conclusion. Original [M44798:8–24](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M44798.lean#L8-L24) gives the added coordinate and relation slots and the lifted cap K=1000k^8.

The public step `w213371` in [M00169:51–61](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M00169.lean#L51-L61) invokes that theorem with

    J₀ = Q = T(k) = pre((4s+2)a,s,N,1000k^8).

Here `pre=w262951(w693083(w257939))` is the amplified preliminary envelope from [M67108:6–13](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M67108.lean#L6-L13), [M09223:20–22](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M09223.lean#L20-L22), and [M12451:6](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M12451.lean#L6). It then calls `.mono` to use the larger number B(k)=(10^4 k^8 (T(k)+1))² for both arguments. **Keep that prime-selection step before the final mono.** Since T(k)≤B(k), its height cutoff is still exactly B(k), but its coefficient multiplier is q(k)=T(k)+1, not B(k). The preliminary bound entering `w213371` is the same one already assembled in [M12451:27–31](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M12451.lean#L27-L31) and used at [M95433:17–19](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M95433.lean#L17-L19); no stronger preliminary theorem is needed.

## Joint ABC/Roth interval and least-cap test

Retain the same integer input layouts, depth transport, four-stage slack S, exact height floor U, maximum input coefficient height C, and squarefree avoidance log E. The interval using the earlier declaration is now

    max(U, B(k), q(k) C, E/k) ≤ J ≤ kS,

rather than max(U, B(k)max(1,C), E/k) ≤ J. The coefficient term adds **nothing** beyond the cutoff when C≤B(k)/q(k)=10^8 k^16 q(k); the equal-envelope export would already impose a surcharge whenever C>1. This is a real logical weakening of the sufficient hypotheses. For example, on abstract budget data U≤B, E≤kB and kS=B, every 1<C≤B/q passes the asymmetric test and fails the equal one; this example does not purport to be a counterexample chart to abc or Roth.

The earlier single-candidate rule survives. Let k* be the smallest integer satisfying register/depth constraints, U≤kS and E≤k²S. Then, for this fixed serialization and this asymmetric source theorem, some cap works iff both

    B(k*) ≤ k* S  and  q(k*) C ≤ k* S.

The first monotonicity is from B(k)/k=10^8 k^15 q(k)². For the second, fix a,s,N and write V(k)=(2000k^8+2)^A for the positive-integer amplification exponent A, and q(k)=(F(k)+1)V(k)+1 with F(k) nonnegative and nondecreasing by the preliminary formula. The functions V/k^7 and (V+1)/k^7 increase for real k≥1: their constant contribution before division is 2^A or 2^A+1, while the coefficient of k^8 is 1000A·2^A, exceeding seven times either constant. The derivative of the k^8 term after division dominates the derivative loss of the constant term, and all other terms increase. Thus q(k)/k rises at least by a factor (k'/k)^6 when k goes to k'≥k. Increasing the cap cannot rescue either failed comparison. This argument does not show optimality of the earlier theorem’s admission inequalities, a numerical bound on the selected prime, a common prime for the original published thresholds, or the missing projective/absolute-shtuka comparison.
