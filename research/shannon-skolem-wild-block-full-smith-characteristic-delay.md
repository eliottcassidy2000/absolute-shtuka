# The wild Skolem toy block hides the constant mode from all Smith factors and the characteristic polynomial

This extends [Heraclitus's order-plateau result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7689cb8978db85ef1cc32c300b8ad298ecd90732/research/heraclitus-project03-skolem-prime-power-wild-plateau.md). It concerns the local toy tape, not a new consequence of the Lean source.

Let B=p^j with p odd. The cyclic matrix of the tape is M(a)=aI+cJ, where c=(1−a)/2 and J is all ones. Write d=a+Bc for the eigenvalue on the marked constant vector. Set a*=B/(B−2), and change a by δ=p^R b with R>j, b a unit. Then d*=0 and d=(1−B/2)δ.

**There are three distinct ways to observe the block.**
- The marked constant eigenvalue differs first modulo p^(R+1), and the raw tape has the same first differing precision.
- Even the entire Smith profile and the entire characteristic polynomial agree through reduction modulo p^(R+j). Both first differ modulo p^(R+j+1).
- The determinant alone first differs modulo p^(R+j(B−1)+1).

## All local Smith factors, with non-symmetric marks allowed

Over a discrete valuation ring let M=aI_n+cuv^T, where u and v are primitive and a≠0. Put h=ord(a), g=min(h,ord(c)), and d=a+c v^T u. The Smith valuations are

    g, h repeated n−2 times, h+ord(d)−g.

Use ord(0)=∞. For k<n the k-minor ideal has valuation (k−1)h+g: every minor has at most one rank-one contribution, giving the lower bound. Send u to the first basis vector by a unimodular similarity. If ord(c)≥h, minors wholly off the first row and column attain kh. Otherwise either v_1 is a unit, in which case the first diagonal entry has valuation g, or some v_l for l≥2 is a unit. In that case use the first row and column l, and k−1 matching diagonal positions off {1,l}; this attains the bound. The determinant is a^(n−1)d, giving the last factor. For the toy tape the valuations are 0, j repeated B−2 times, and j+R, versus 0,j,…,j,∞ at a*. Reduction truncates those valuations at its precision. This is why even recording the whole Smith list, not just recurrence order, does not recover the missing mode earlier.

## The full characteristic polynomial has exactly the same delay

Let K=1−B/2. Its change is
```
 (X−a*−δ)^(B−1)(X−Kδ) − (X−a*)^(B−1)X
 ≡ −δ (X−a*)^(B−2) [(B/2)X − K a*]   modulo δ².
```
Both coefficients of the bracket have valuation j. Dividing the right side by p^(R+j) leaves a nonzero polynomial mod p, because the first factor is monic and the bracket's leading coefficient is p^j/2. Higher orders have valuation at least 2R>R+j. This proves exact first visibility. In contrast M(a)u=du for the primitive, explicitly named all-ones column u: no averaging or division is necessary to read d.

## Where the extra j lives

For the toy matrix the two rational eigencharts are the constant line and ker(sum). Their integral direct sum sits inside the full lattice with quotient R/(B), since sum is surjective whereas sum(u)=B. In the general primitive case replace B by v^T u, provided it is nonzero. Thus the index of gluing is exactly the lost j digits here; the rank-one Smith factor and characteristic polynomial detect the effect only after the marked constant eigenvalue has already moved. This connects the earlier golden-quintic unsplit matrix, the marked overlap trace that two reductions miss, and the Ferrers carry as a measure of the price of separating the shores. No uniform recovery of the announced absolute shtuka or general Skolem proof follows.
