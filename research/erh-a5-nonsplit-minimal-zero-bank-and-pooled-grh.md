# A5: three named nonsplit classes separate zero orders; one pooled upper window tests GRH

Fix an A5 extension L/Q. At a point in Re(s)>1/2 distinct from 1 let (t,a,b,c,d) be the signed orders of the five Artin factors of degrees 1,3,3,4,5 (pole = negative). The use of orders needs only [Brauer meromorphy](https://doi.org/10.1017/S0305004100073213) and Artin induction formalism, not Artin holomorphy. The calculation below is about formal readout; it does not assert any prescribed tuple occurs.

## The common invisible direction and exactly three named reads

The character columns on the four nonsplit classes, in order 2A,3A,5A,5B, give the local log coefficients divided by the class density:
    
    U2 = t−a−b+d
    U3 = t+c−d
    V1 = t+φa+(1−φ)b−c
    V2 = t+(1−φ)a+φb−c,  φ=(1+sqrt(5))/2.

These are the standard A5 table columns (the four-dimensional character is the reduced five-point permutation action, the degree-five one the reduced action on six Sylow-5 subgroups; orthogonality gives the two remaining columns). The same coefficients follow from the [named cyclic chart](https://github.com/eliottcassidy2000/math/blob/7b03b4c12b14199fd9fed61898d85b3c0c97a400/research/erh-prime-order-generator-band-obstruction-and-a5-pooling.md): the class indicator expands in irreducible characters, and the higher Euler powers are holomorphic in this half-plane. Any nonzero coefficient is a logarithmic singularity.

Since a,b are integers, one exact named V determines the other by algebraic conjugation. Thus all nonsplit reads vanish exactly when t,a,b,c,d=t(1,3,3,4,5): this is the regular character, which vanishes off the identity. More concretely, if V1=A+Bφ, set k=B=a−b. Then c=t+b−A, d=2t+b−A−U3, and b=3t−A−U3−k−U2. Thus knowing t and (U2,U3,V1) recovers all orders. If rational RH is assumed, t=0 at every point in this half-plane away from the pole. The three named nonsplit class bands are then jointly free of singularities exactly when Dedekind GRH holds for L: a zero of its zeta forces a nonzero order vector; conversely cyclic Hecke factors have neither zeros nor poles off the line when the Dedekind product has no off-line zeros (each factor is holomorphic there, away from the pole of the trivial one).

No bank of two named nonsplit class coefficients is injective on the formal t=0 zero inventory, even restricting to nonnegative orders. A nonzero invisible (a,b,c,d) for each type of pair:
    
    2A and 3A: (1,1,2,2)
    2A and either 5 class: (1,1,1,2)
    3A and either 5 class: (1,1,1,1)
    both 5 classes: (1,1,1,1).

These examples are also compatible with nonnegative cyclic restrictions (they are honest representation characters). This is exact-reconstruction minimality, not evidence that two analytic observations fail for a specific field.

## A single pooled upper window, under rational RH

For Galois L/Q of any degree n>1, use *all nonsplit unramified primes* and put
    
    W(x)=sum_{x<p<=x^λ, p not completely split, unramified} 1/p
         − (1−1/n)log λ.

Assuming rational RH, Dedekind GRH for L is equivalent to W(x)<=C log(x)/sqrt(x) at all sufficiently large perfect squares, for fixed λ>1. Use λ=exp(n/(n−1)) for the unit threshold. Indeed for x beyond the ramified primes the pooled nonsplit discrepancy is the rational discrepancy minus the split discrepancy. Under rational RH the rational discrepancy is O(log(x)/sqrt(x)). Apply the [one-sided split-window criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8770d9eaef60b51f071ff1c7b452db6c1ac6e81a/research/erh-split-prime-critical-window-one-sided-grh-perfect-squares.md). Thus the complete nonsplit pool works, with the inequality reversed. No nonabelian holomorphy input is needed.

In A5 the full nonsplit pool coefficient at t=0 is −(3a+3b+4c+5d)/60, strictly negative at every off-line Dedekind zero. All four nonsplit classes are necessary for any proof that uses a nonnegative weighted pool and demands a strictly negative coefficient on *every* nonzero nonnegative formal order vector. To see this, absorb class densities into weights α,β,γ,δ in the displayed columns. If α=0, the sum of the coefficients on a and b is γ+δ>=0. If β=0, the coefficient on d is α>=0. If δ=0, negativity on a,c,d requires φγ<α<β<γ, impossible. If γ=0 the same argument uses b. Equal unnormalized per-prime weights on the entire nonsplit pool do succeed. This lower bound concerns a precise sign-certificate method, not all possible shorter analytic tests.

## Archive bridges

The [signed CRT gluing idea](https://github.com/eliottcassidy2000/math/blob/861950568093067476c0f300e76526759386b673/research/collatz-pell-mixed-reports-signed-crt-consistency.md) suggests testing the overlap kernel rather than adding summaries: here the regular representation is exactly that kernel. The [quintic fingerprint](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d426149e6d4b309ef2518b6684abcb4c06fcea1/research/chebotarev-a5-involution-quintic-fingerprint-wild-ambiguity.md) emphasizes the difference between marking a local object and pooling it; we keep the irrational named read for reconstruction. The [dilation sign card](https://github.com/eliottcassidy2000/abstract-structures/blob/01d8cb4b4dc16ade215deacb2c0d04ead3b6f086/abstract-concepts/dilation-difference-sign-sensitive-landau-test.md) gives the other task: when only the lower or upper side matters, engineer the functional’s sign rather than recovering the whole order vector.
