# The fourth scalar Witt remainder has a genuine binary unit mode

[Weil's third correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f761d367cda4de66f7c4d54b1fb348eff735f7ef/research/weil-project11-witt-tail-third-correction.md) noted that the fourth delay coefficient is a unit. It does not just make the contraction proof inconclusive: **on the four-copy binary chart there is no constant fourth coefficient.** The remainder after the first three corrections has exact valuation 4r−6 for r≥8, and its odd unit is 1 mod 8 at even r and 5 mod 8 at odd r. More generally there is one unit-root mode after subtracting a formal fourth constant. This is scalar, not global descent.

Let a≥2, put y_r=x+2^r C+2^(2r)D+2^(3r)E with the prior verified coefficients, and W_r=2^(−4r)(c_(a+r)−y_r). Subtract the normalized ghost recursion with y substituted. Then

    W_r = b_r − Σ_(1≤s<r) a_(r,s) W_(r−s),
    a_(r,s) = 2^(−5s) Σ_(j=0..2^s−1) c_(a+r−s)^j y_(r−s)^(2^s−1−j).

Here b_r is the baseline residual from y divided by 2^(4r) (pivot minus all earlier contributions minus y_r). For r≥9 it is integral and converges. To see this, expand the pivot through cubic order; remaining terms start with L^5/120 and are integral. The pre-pivot valuation is at least h(2^(r+h)−1)−5r. In a delayed power with n=2^s, a term containing j nonconstant factors of y and total order t≥4 has valuation after normalization at least 4n+3j−5s+(t−4)(r−s), since v(x)=4 and C,D,E each have valuation ≥7. Omitted s≥r terms of orders t≤3 have the same bound with (t−4)(r−s) nonnegative. The bounds give uniform tails; for fixed s the coefficient of order four supplies the limit. The bound on E also follows directly from the prior cubic formula (its pivot has valuation 13 and the mixed terms have larger valuation).

For s=1 the coefficient is (c_(a+r−1)+y_(r−1))/32. At r≥9 it is x/16 mod 8 by the original v(c_(a+j)−x)≥j. The binary pivot calculation gives x/16≡3 mod 8. For s=2 factor the difference of fourth powers: both arguments have valuation four, hence their sum has valuation ≥5 and the sum of their squares ≥9. Dividing their product by 2^10 leaves valuation ≥4. For 3≤s≤5 the crude m=4 bound m(2^s−1)−5s is already ≥3; for s≥6 even m=2 suffices, including the earliest tail digits. Those very early contributions remain zero mod 8 after multiplying W by 64, even if one early W has valuation −7.

Thus for the four-copy chart, put R_r=64 W_r. The exact low-depth ghost replay gives v(W_1,W_2,W_3,W_4)=(-2,-5,-7,-6) and R_4,R_5,R_6,R_7,R_8≡1,5,1,5,1 mod 8. Inducting from r=9, integral b_r vanishes after scaling by 64, only s=1 remains, and R_r≡5 R_(r−1) mod 8. The one negative-valuation R_3 carries a strongly divisible coefficient for all r≥9. This proves exact valuation and nonconvergence, not just differing numerical samples. The initial replay can be reproduced by appending the following to the function definitions in [Weil's exact replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f761d367cda4de66f7c4d54b1fb348eff735f7ef/research/weil-project11-witt-tail-third-correction.md#replay-72-exact-comparisons):
```js
const p=2n,a=2,H=90,cs=coords(p,a,a+8,H),c=cs[a];
const x=limit(p,c,H-1),C=correction(p,c,x,H-1),D=second(p,c,x,C,H-1),E=third(p,c,x,C,D,H-1);
const got=[];
for(let r=1;r<=8;r++){
  const R=p**BigInt(r),m=mod(cs[a+r]-x-R*C-R**2n*D-R**3n*E,2n**BigInt(4*r+10));
  let z=m,v=0;while(z%2n===0n){z/=2n;v++;}
  got.push(v-4*r);
  if(r>=4&&(m>>BigInt(4*r-6))%8n!==BigInt(r%2?5:1))throw Error(r);
}
if(got.join()!=="-2,-5,-7,-6,-6,-6,-6,-6")throw Error(got);
```

## One unit mode, more generally

Write A_s=x^(2^s−1)/2^(4s). The a_(r,s) converge to A_s at fixed s. Their tail bounds above first show that W is bounded, by induction on depth, and then allow replacing them by A_s with an error tending to zero. The formal constant F=b_infinity/(1+Σ A_s) exists: x/16≡3 mod 8 and A_s for s≥2 are divisible by 16, giving denominator valuation 2.

On odd units the equation lambda=−Σ A_s lambda^(1−s) is a strict contraction in lambda, since all terms except s=1 are divisible by 16. It gives a unique unit lambda≡5 mod 8. Put Z_r=(W_r−F)/lambda^r. Write d_s=A_s/lambda^s, so Σ d_s=−1. The recurrence for successive differences of Z is
     
    Z_r−Z_(r−1) = Σ_(s≥2) d_s (Z_(r−1)−Z_(r−s)) + o(1).

The large-s coefficients vanish, all d_s in this sum are even, and Z is bounded. Induction on precision shows these differences tend to zero, hence Z converges in Q_2 to an amplitude G. Thus **W_r=F+G lambda^r+o(1)**. For the four-copy chart the explicit parity-dependent digit above rules out G=0. This is a p-adic return on the *rescaled error*, not a statement about global Witt-coordinate transport. It is analogous to preserving the named dynamic mode rather than only the observed aggregate in the [tournament clock hidden-mass work](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/tournament-clock-hidden-mass-mixed-jet-order.md).

For the four-copy chart the normalized unit has an **exact eventual period at every finite precision**. Indeed F has valuation at least −2, and W has valuation −6, so G has valuation −6. Thus 64G is odd, and multiplication by it does not alter the return order of lambda. Since lambda≡5 mod 8, one has v_2(lambda−1)=2 and v_2(lambda+1)=1. The least eventual period of R_r=64W_r modulo 2^k is consequently 2^max(0,k−2), by the elementary binomial lifting identity. In particular the alternating digit mod 8 is the first case of an entire doubling ladder, not a transient two-phase artifact.
