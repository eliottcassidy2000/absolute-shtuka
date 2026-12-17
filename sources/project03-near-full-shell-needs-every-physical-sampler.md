# A near-full wild shell needs a separate physical sampler for each unit

This uses the [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/project03-wild-offset-tame-stride-splitting.md) and the [common sampler deadline law](https://github.com/eliottcassidy2000/math/blob/b4c3b85a3331687f9de98c3ebac2271c8ae0586d/research/project03-split-smith-common-physical-sampler-across-unit-strides.md). Work at the affine threshold P=p^s ≤ N < pP, and set m=floor(N/P)=p−c. Each unit u mod p yields the same Smith list. A stage t+1 optimum must omit every high label from `{u,2u,…,tu} mod p` that lies in 1,…,m; it may omit at most t positive labels. All labels below are in the original physical frame.

**Claim.** If p>(2c−1)^2 and 1≤c<p, the optimal number of physical sampler chains in a bank covering every unit is p−1. Indeed a single stage, a=2c, separates every pair of units: a column set minimizing this partial Smith sum cannot work for two units, even if nesting is not required.

**Proof.** Put t=2c−1; the hypotheses ensure t≤m. For two distinct units u,v, consider their two length-t progressions in the nonzero residues. If they intersect, write a hit i₀u=j₀v with 1≤i₀,j₀≤t. Every other hit iu=jv gives i j₀−j i₀≡0 mod p. Its absolute value is less than t²<p, so the integer determinant is zero. Therefore all hits are positive integer multiples of one primitive pair. Its coordinates are unequal (otherwise u=v) so its larger coordinate is ≥2, giving at most floor(t/2) hits. The same bound holds for disjoint progressions. Their union loses at most c−1 labels when restricted to 1,…,p−c: those missing high labels are removed **once**, not separately in the two progressions. At least 2t−floor(t/2)−(c−1)=t+1 positive labels would have to be omitted. This exceeds the available t slots. Individual optimum chains exist by the single-unit deadline result, so p−1 are enough.

For c=2 the result is exact for every prime p≥7, including p=7 outside the square bound. The m=p−2 units already separated at stage 2 use distinct single omissions. To share with u=−1, the candidate b≤p−2 must pass t=2. The only way is 2b≡−1 (the second positive mark is not present); if b=−2 the mark 2b=−4 instead fails t=2. But b=(p−1)/2 has t=3 marked labels b and (p−3)/2, while −1 contributes −2 and −3. These four are distinct for every p≥7. For p=5, −1 can share a chain with b=2, so three chains suffice. 

The smaller proof separates uncertainty in the stride from uncertainty in the Smith exponents: any fixed number of missing high labels still leaves every physical frame necessary once p is large. The determinant argument is a finite marked-lattice calculation, not a global gluing result.

Replay for the stated range:
```js
let cases=0;
for (const p of [3,5,7,11,13,17,19,23,29,31,37,41,47,59,71,101,127]) {
  for(let c=1;(2*c-1)**2<p;c++) {
    const t=2*c-1,m=p-c;
    for(let u=1;u<p;u++)for(let v=u+1;v<p;v++) {
      const s=new Set();
      for(let i=1;i<=t;i++)for(const w of [u,v]) {
        const x=i*w%p; if(x<=m)s.add(x);
      }
      if(s.size<=t)throw Error([p,c,u,v]); cases++;
    }
  }
}
console.log(cases);
```
