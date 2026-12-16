# The degenerate octavic height branch needs less than 12d

The [reading edition at 32597ffc](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/32597ffc52a93cf85719d9b621f626332f01f21e/Guides/FourTermEquation.md) is 40 commits past our previous source pin. Its four-term guide exposes an exceptional-plane-octic branch in the released argument. In original [P.M38354:12–17, 33–72](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L72), `w582710` defines the tuple T, `w915440` defines the curve relation, and `w589633` represents the exceptional four terms in that tuple up to scale and permutation. Original [P.M02276:29–84](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L29-L84) bounds the four coordinates separately and obtains a coarse bound on the parameters. In its consumer [`w443447`, 181–215](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L181-L215), that yields a bound 1184d for the *degenerate* branch only. The alternative below gives less than 12d on exactly that branch, in the same normalization. It does not reprove the other branch.

Use absolute logarithmic projective heights H, so the archive's height over F is dH. Working over F(X,Y) is legitimate for these algebraic parameters; normalization cancels the extension degree. Write
`W=2X/(X+1)^2=(Y+1)^2/Y.`
The first expression is the source W; the second follows directly from its curve relation. All denominators are nonzero in this part of the proof.

## Keep both coordinates of each degree-two map

For a place of the parameter field, let M=max(|u|,|v|). The two maps on [u:v] are F=[2uv:(u+v)²] and G=[(u+v)²:uv].
At a finite place, scale one input to be a unit. If only one is a unit, the square of the sum is a unit. If both are units, the monomial coordinate bounds the maximum from below. Thus G has exactly M² at every finite place, while F lies between |2|M² and M², and has equality away from 2. The total finite contribution to the possible F loss is at most log 2 by the product formula.

At an archimedean place set M=1 and r=min(|u|,|v|). The lower bounds are min_r max(2r,(1−r)²)=4−2√3 for F and min_r max(r,(1−r)²)=φ^(−2) for G, with φ=(1+√5)/2. Equality is locally achievable by taking opposite real phases, and the upper bound 4 holds for both maps. Summing with the usual local weights gives
`H(W) ≥ 2H(X)−log(2+√3),    H(W) ≥ 2H(Y)−2log φ.`
The upper bounds are H(W)≤2H(X)+log 4 and H(W)≤2H(Y)+log 4. In particular H(X)+H(Y)≤H(W)+½log(2+√3)+log φ, replacing the coefficient 2 on H(W) in the source's parameter-pair estimate.

## Apply the bounds on the actual five branches

For the three factors of the source polynomial Lw, the exact absolute H(W) values are ½log2, 3/2 log2, ½log2. The first two roots are quadratic integers of respective complex magnitudes √2 and √8. The last roots (1±i)/2 have reciprocals 1∓i, so height inversion gives the third value. For X^8=1, H(X)=0 and H(Y)≤log2+log φ by the upper F bound and lower G bound; for Y^8=1 the analogous H(X) bound is log2+½log(2+√3). The uniform parameter bound across these five branches is therefore H(X)+H(Y)≤3/2 log2+½log(2+√3)+log φ.

Now homogenize the actual four X,Y coordinates jointly. If X=[u:v] and Y=[a:b], the common bidegree-(4,4) vector is
`(2u⁴a²b², 2v⁴a²b², −a⁴(u+v)⁴, −b⁴(u+v)⁴).`
At a finite place its maximum is at most the product of the two input maxima to the fourth powers; at archimedean places the multiplier is at most 16. This directly bounds the projective tuple, without choosing a denominator coordinate and bounding the other three ratios separately. The projective height of the original tuple is the same by the scale and permutation invariance used in the original branch. Thus
`H(T) ≤ 10log2 + 2log(2+√3) + 4log φ < 12.`
Multiplying by d gives the stated input-field normalization. The less-than-12 bound follows already from log2<0.7, log(2+√3)<1.32, and log φ<0.49.

This is only a proof-level tightening of the degenerate subcase of `w443447`. The generic place-eight avoidance and auxiliary linear-discriminant estimate are unchanged; no better final public Ackermann bound or modified Lean build is claimed. In original [P.M20912:35](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M20912.lean#L35) the main reduction still consumes the full four-term input, not this local branch alone. This records an exact archimedean/finite norm calculation, not a recovery of the announced absolute shtuka.
