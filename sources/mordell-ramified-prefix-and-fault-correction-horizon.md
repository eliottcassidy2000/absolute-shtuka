# Ramified Mordell prefix clocks and the exact faulty-read horizon

Extend the [integral marked prefix clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/306814af3b2d5ed7630a984f5edc3b2681604986/sources/mordell-prefix-integral-transport-exact-prime-power-fibers.md) from unramified rational primes to local rings of number fields, then allow bad place reports. A ramified unit can gain an arbitrarily long constant-period shelf from a near-root-of-unity lift. Its residue and first valuation do not price that shelf. Across places, a minimum over retained subsets replaces the noiseless max/lcm formula.

## Local clock over a ramified DVR

Let O be the integer ring of a finite extension of Q_p with uniformizer π, normalized valuation v(π)=1, and ramification index e=v(p). Let q be integral and set P_n=c+Σ_{j=1}^n q^j. Work mod π^k, k≥1. For i<j, d=j−i,

    P_j−P_i=q^(i+1)·(1+q+⋯+q^(d−1)).

For a nonunit of finite valuation a>0, the last factor is a unit. Thus the nonunit rule is a single tail beginning at T=max(0,ceil(k/a)−1) (for q=0, T=0). Encode it by (T,B)=(T,1). For q=1 the difference is d and the period is p^ceil(k/e).

Now suppose q is a unit other than 1. Let s be the order of its residue and u=v(q−1). Set λ_h=v(q^(s p^h)−1). The period is

    B=s p^h,  where h is the first index with λ_h≥k+u.

This comes from the geometric sum formula. If s does not divide d the valuation of the difference is zero; if d=s p^h m with p not dividing m, the m-term sum after q^(sp^h) is a unit and the difference has valuation λ_h−u. In particular this is the exact alias condition B|d, not just an upper bound on the return period.

The wild recurrence, while λ_h is finite, is

    λ_(h+1)=p λ_h                 if (p−1)λ_h<e,
    λ_(h+1)=λ_h+e                 if (p−1)λ_h>e,
    λ_(h+1)≥p λ_h                 if (p−1)λ_h=e.

Write x=q^(s p^h)−1. In (1+x)^p−1 the terms px and x^p have valuations e+λ_h and pλ_h. The intervening coefficients have valuation e and hence larger valuation than px (and for p=2 there are no intervening terms). The two smallest terms can cancel only at equality, after which the next finite valuation is already above the wild break. Infinity means exact torsion and then persists.

**An arbitrarily long shelf.** In Q_3(ζ₃), use π=ζ₃−1 and q=ζ₃(1+π^r), r≥2. One always has s=1, u=1 and e=2, but λ₁=r+2: the ζ factor disappears on cubing and the other factor is above the wild break. Thus the prefix period at depth k is 3^max(1,ceil((k+1−r)/2)). The period-three shelf reaches exactly k=r+1, even though all these q have the same residue and first valuation. For q=ζ₃ it never ends. This prices the missing ramified digit in a named scalar chart; it does not invoke an unspecified Frobenius lift.

## Sharp correction and erasure horizon

Use n reports, one per declared place/precision coordinate, with local tail/period pairs (T_i,B_i) as above (put T_i=0 for units). Allow f arbitrarily wrong coordinates and u₀ erasures at marked positions. For 2f+u₀<n, the exact maximum number of initial named indices 0,…,N−1 that can be recovered is

    N = min_{|S|=n−2f−u₀} [ max_{i∈S} T_i + lcm_{i∈S} B_i ].

If 2f+u₀≥n, only one index can be guaranteed. Indeed correction is possible exactly when distinct rows have Hamming distance at least 2f+u₀+1. Smaller distance allows the adversary to erase up to u₀ disagreeing coordinates and split the rest of the disagreements between the two candidates. For a subset S of retained coordinates the equality condition for i<j is i≥max_S T and lcm_S B | (j−i). Its earliest collision has i=max_S T and j=i+lcm_S B. Minimizing this j over S is exactly the first forbidden index, giving both the lower and upper horizon. A place charged as a single fault should be one coordinate even if it reports multiple internal digits.

For q=3 and moduli 32,27,13 the coordinate pairs are (0,16),(2,1),(0,3). The old noiseless horizon is 50. With one erased place it is 5, from keeping the tail place and the period-three place. With one wrong place it is 3. At the latter two boundaries the witnesses are explicit index pairs, not just a packing bound.

## Cubic-root shelf replay

The integral norm in Z[ζ₃] gives v_π(a+bζ₃)=v₃(a²−ab+b²). The following checks the predicted first returns in the ramified chart. Iterating prefixes respects the affine recurrence with unit slope, so a first return is an exact period.

```js
const M=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]];
let p=[1n,0n];
for(let r=1;r<=8;r++){
 p=M(p,[-1n,1n]); if(r===1)continue;
 const q=M([0n,1n],[1n+p[0],p[1]]);
 for(let k=1;k<=10;k++){
   const P=3n**BigInt(k);
   const period=3**Math.max(1,Math.ceil((k+1-r)/2));
   let y=[0n,0n];
   for(let j=1;j<=period;j++){
     y=M(q,[y[0]+1n,y[1]]).map(x=>x%P);
     const norm=y[0]*y[0]-y[0]*y[1]+y[1]*y[1];
     if((norm%P===0n)!==(j===period))throw Error("ramified return");
   }
 }
}
```

**Source boundary.** This is compatible transport and decoding for a chosen scalar prefix parameter. It does not identify the released Lean witness across varying places, certify its heights, or supply a global absolute shtuka.
