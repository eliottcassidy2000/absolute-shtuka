# Exact phase lock in Project 11: round the dimension, not the accuracy

The [growing-accuracy square resonance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/274c29d2a36eefbcb686fdf3f692cac53f2906e8/research/heraclitus-project11-roth-growing-accuracy-square-resonance.md) had a limiting triangular law at zero offset. Here the square clock can be locked **pointwise at every allowed degree and accuracy**. Merely rounding the proposed accuracy upward does not do this: the original dimension formula has a +2, and there are infinitely many exact counterexamples to that shortcut.

## Original declaration chain

The unchanged [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is a reading map. The original [M10391, w591814](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L28) gives n(d,t)=K(t+1)^2+2 with K=12(Nat.log 2 d+1). [M67108, w879222 and w885786](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L8) gives the exact square-root clock at its height input c n; the source comparison [M00090](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L101-L110) uses w794403 with c=210 at this edge, whose witness theorem [M51623](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M51623.lean#L30-L33) names w761092 w257939. Thus the integer clock is floor(sqrt(floor(log₂(1260n))+1)). The construction below changes only the coupled external choice of t, not a Lean declaration or the released proof.

## Lock

Fix d>=2, t1>=0 and integer h>=1. Put n1=n(d,t1), x=log₂(1260 n1)+1 and U=floor(x). Choose

    F = 2^(2h sqrt(U)+h^2),
    R = sqrt((n1 F-2)/K),
    t2+1 = ceil(R).

Then with n2=n(d,t2), write log₂(n2/n1)=log₂ F+epsilon. The error satisfies
0<=epsilon<=2 log₂(1+1/R)<3/R, since (K ceil(R)^2+2)/(KR^2+2)<=(ceil(R)/R)^2. Also R>=(t1+1)2^(h sqrt(U)+h^2/2).

For any square boundary j^2 that could be crossed, j>=3. If x>=j^2, then U>=j^2 and x+log₂F+epsilon>=(j+h)^2. If x<j^2 and U<=j^2-2, the ideal ordinate is more than one below the boundary, and epsilon<1 since n1>=26 gives U>=10. In the last bin U=j^2-1, the gap is at least 2h(j-sqrt(j^2-1))>h/j. For j>=3, sqrt(j^2-1)>j-1/4, so R>2^(j+1/4) and 3/R<1/j. The last inequality follows from 3j<2^(j+1/4), true at j=3 and strengthened at each next integer. Hence no crossing. Taking the two consecutive square boundaries around x proves

    floor(sqrt(floor(log₂(1260 n2))+1))
      = floor(sqrt(floor(log₂(1260 n1))+1)) + h.

The previous theorem's normalization D therefore has no square jumps in this coupling, not merely a disappearing fraction. Its same uniform expansion gives D=phi1-phi2+O(U^(-1/2)), where phi_i={log₂ n_i}. Under its equal-depth log-bin sampling, the limiting triangular law now holds with convergence of every fixed positive absolute moment (uniform boundedness after deleting finitely many small bins, which also have bounded D). In particular the variance tends to 1/6. The claims concern the cutoff formula only.

## Why the +2 matters: infinitely many exact misses

Take j=9 mod 18, h=2, t1=0 and A=2^(j^2-1). Then A mod 15120=256 (since 15120=16*945 and 2^36=1 mod 945). Set K=12 floor(A/15120), letting d=2^(K/12-1) to realize that exact K. Thus 1260(K+2)=A+2264, and n1 belongs to the first bin at the square boundary j^2. Accuracy-only rounding instead gives t2+1=2^(2j+2), already integral. Write F=2^(4j+4). The resulting dimension is K F+2, with

    1260 (KF+2) = (A-256)F+2520 < AF.

It falls just short of (j+2)^2 on the log clock. The exact dimension-grid ceiling applies the missing increment. This is a genuine source-level rounding issue even though it is too sparse to alter the earlier weak limit.

```js
for (let j=3n;j<=1024n;j++) if ((3n*j)**4n >= 1n<<(4n*j+1n)) throw Error("margin");
if ((1n<<36n)%945n!==1n) throw Error("period");
for(let j=9n;j<=315n;j+=18n){
 const A=1n<<(j*j-1n), F=1n<<(4n*j+4n), K=12n*(A/15120n), n1=K+2n;
 const s=1n<<(2n*j+2n), nBad=K*s*s+2n, nGood=K*(s+1n)**2n+2n;
 if(A%15120n!==256n || !(A<=1260n*n1 && 1260n*n1<2n*A) ||
     !(1260n*nBad<A*F && nBad<n1*F && n1*F<=nGood))throw Error("discrete miss");
}
```

No Lean rebuild; no deduction about the unknown absolute-shtuka definition. The typed interface resolved here is the external accuracy choice feeding the released natural dimension grid.
