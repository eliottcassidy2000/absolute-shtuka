# The common-exponent octavic branch has a stronger radical gate

The released generic exceptional-octic proof charges small local orders on an X chart. The common-exponent input of the public four-term theorem actually controls **all four** orders, even though the downstream wrapper retains only one order-eight veto. Retaining the whole register gives two sharper comparisons, one retaining the original coefficient box and one using the return address W itself.

Use d=[F:Q], unnormalized projective logHeight h₁=dH (where H is absolute), and S the coefficient support. Write Mₙ=lcm(2,N/gcd(N,4))=2N/gcd(N,8), so Mₙ≥4 for N≥7, N≠8. On the generic octavic branch the source descends X,Y to F and represents the four-term tuple s, up to scale and permutation, by
`T=(2X⁴Y²,2Y²,−Y⁴(X+1)⁴,−(X+1)⁴),  W=2X/(X+1)²=(Y+1)²/Y`.
See original [P.M02276:216–241](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L216-L241). Scaling and permutation leave the normalized valuation differences unchanged.

## The all-coordinate budget

The call [P.M02276:294–305](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L294-L305) invokes [P.M06116:13–23](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M06116.lean#L13-L23) at every coordinate j with the same N, then retains its exponent-eight exclusion only at j=0. In fact outside S each coordinate difference after subtracting the minimum additive valuation is a nonnegative multiple of N, since the coefficients are units. This is not a statement for the separate mixed-exponent wrapper at P.M02276:278–291.

At a prime not above 2, if ord(X)=a≠0 then Y is a unit, W has order |a|, and (Y+1)²/Y forces |a| even. By direct substitution in T the four normalized orders are (4a,0,0,0) for a>0, and (0,−4a,0,0) for a<0. Hence every pole **and** zero of X has order at least Mₙ in absolute value. This also follows from the source's swap X↔X⁻¹, which exchanges the first two terms, in [P.M38354:288–300](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L288-L300).

The same lower bound holds for poles of W. If ord(W)=−m<0 outside 2, then X is a unit, ord(X+1)=m/2, and ord(Y)=±m. The normalized orders are (0,0,4m,0) or (0,0,0,4m). Thus m is even and N divides 4m. These pole calculations are independent of the sign or choice of reciprocal branch.

## Two substitutions into the checked height premise

Let A_H be the exact source premise's coefficient A(3,H,d,8), and write D=1+log|disc F|. Original [P.M03121:19–26](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M03121.lean#L19-L26), used at [P.M02276:230–240](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L230-L240), bounds 17/9 times the unnormalized argument height by the weighted zero/pole radical plus d·A_H·D for any separable degree-three integer polynomial with coefficient bound H.

**Keep the original H=3.** Set g=2X²+3X+2 and use Xg as the source does. Original [P.M38354:416–423](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L416-L423) gives even positive order at zeros of g outside 2. Direct homogeneous evaluation gives h₁(g)≤2h₁(X)+d log7 (only one archimedean coefficient norm, 7). Charge poles and zeros of X at rate 1/Mₙ each, and zeros of g at rate 1/2. Thus
`rad_X ≤ (1+2/Mₙ)h₁(X) + W(S) + d(log2+½log7).`
Use the same coefficient box and same A₃ as original. Write γₙ=8/9−2/Mₙ≥7/18. Subtracting the radical slope now costs γₙ⁻¹≤18/7 instead of the source's rounded factor 8.

**Use the return address, H=9.** Take the separable polynomial Z(Z−4)(2Z−1)=2Z³−9Z²+4Z. Its additional positive-valuation factors are even outside 2:
`W−4=(Y−1)²/Y,   1−2W=(X−1)²/(X+1)².`
At a positive order for either of these factors W is a unit outside 2, and in the relevant chart Y or X is a unit with unit denominator, so the square identity gives the claimed parity. Collisions of these residue roots at 7 do not hurt a union bound. The generic chart has no exact root at W=0,4,1/2: the first is impossible and the latter two force respectively Y=1 or X=1. Charge the remaining zeros and poles of W using Mₙ, and use H(W−4)≤H(W)+log5, H(2W−1)≤H(W)+log3. Hence
`rad_W ≤ (1+2/Mₙ)h₁(W) + W(S) + d(log2+½log15).`
In both cases all primes above 2 jointly contribute at most d log2; they need not be unramified.

For the return route this proves
`h₁(W) ≤ [W(S)+d(log2+½log15)+d·A₉·D]/γₙ.`
With the [checked sharp projective height comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/062ad70fc4d6459066c708ab4d98b343a280b7c7/sources/octavic-reciprocal-chart-sharp-height-distortion-20261216.md) h₁(s)≤2h₁(W)+2d log(2+√3), its coefficient on W(S) is at most **36/7**, and improves toward 9/4 as Mₙ grows. Alternatively the X route preserves the original A₃: use h₁(W)≤2h₁(X)+d log4 and the same projective comparison, obtaining coefficient at most **72/7** on W(S) without enlarging H. The original generic exceptional proof used 512 on W(S). The H=9 route pays for the smaller radical coefficient with a possibly different field constant; these are explicit proof-level alternatives, not a claim to a smaller final public Ackermann bound.

This argument uses the released linear-discriminant polynomial premise as proved in the corpus, not independently reproved. It does not supply a mixed-exponent generalization, a modified Lean build, or a construction of an absolute shtuka.
