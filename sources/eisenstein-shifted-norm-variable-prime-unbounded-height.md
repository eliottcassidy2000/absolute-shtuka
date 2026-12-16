# One fresh split prime rules out every bounded height multiplier

The [fixed-determinant index-two chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6a2b597e1724256d00466d0629035e96773e9c2/sources/three-point-eisenstein-two-sided-shifted-norm-shell-test.md) with kernel coordinates (2ω,1) requires an Eisenstein norm of the form Ns±6, with s itself a positive Eisenstein norm. The [7/349 shell-5000 grid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a7dc187a3ff3b99b52a625e3a318def985ee5fcc/sources/three-point-eisenstein-two-sided-inert-shell-grid-through-5000.md) rules out a much larger finite menu but keeps both marked rational primes fixed. Here **allow one fresh marked split prime**. Then every bounded shell bank fails on infinitely many genuine moduli. In particular, no uniform O(N)-height bound is possible across those moduli, even with arbitrary integral witnesses and no restriction to rational formulas.

Fix any permitted marked split ideal of norm M, including any fixed 7/349 depths, or M=1. Let q run over split rational primes not dividing M, continue the marked ideal by one of its two factors above q, and keep the determinant magnitude N=Mq. The claim holds for either branch of q. There is a sequence along which the least possible height satisfies

```
H/N ≫ sqrt(log N) / (log log N)^(1/4).
```

The implied constant may depend on M. This is a lower bound along a sequence with a varying prime, not a lower bound on all moduli and not a solution on the fixed two-prime rail.

## Program the shifted norms, not the witness coordinates

Given B, enumerate positive Eisenstein norms s≤B. For each s and each sign ε choose a different odd inert prime p>B+3, prime to 6M. Impose
```
q ≡ (p−6ε)/(Ms) mod p² .
```
The notation denotes multiplication by the modular inverse. This residue is a unit, and it sets Msq+6ε to p modulo p². Hence that shifted value has inert valuation exactly one and cannot be an Eisenstein norm. Independently require q≡1 mod 3. Chinese remaindering gives a reduced integer progression; Dirichlet gives infinitely many split primes q in it. Any extra fixed coprime congruence on q can be added by avoiding those primes when allocating witnesses.

The reduction and the [height comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2051044ff3e117a78a3f6591a8078897657af90c/sources/three-point-eisenstein-two-sided-inert-prime-shell-grid.md) use only the ideal generator and lattice index, not the names of the split primes. In the same coordinates the square of the numerator of γ is bounded by 49H², so s≤49H²/N². The zero shell cannot help since neither shift ±6 is a nonnegative Eisenstein norm. Thus the forced exclusions give H>sqrt(B) N/7.

Valid matrices do exist here, so this is not just an infeasibility statement. In Λ=Z+2ωZ, pick u=1 and v=k+2ω, a basis of Λ for any integer k. The condition (1−ω)u+v≡0 modulo the marked ideal becomes 1+ω+k≡0. Each selected split branch identifies the corresponding quotient with the rational residue ring at its prime power. Choose k simultaneously by CRT, including at q; the standard two-sided chart then gives a determinant-N matrix. This existence argument does not give the small height being ruled out.

## Quantitative sequence

By the [count of Eisenstein norms](https://arxiv.org/abs/math/0604163) (the Bernays theorem applied to x²−xy+y²), only O(B/sqrt(log B)) primes are needed, including both signs. The prime number theorem in the two reduced classes mod 3 lets us choose them above B+3 and below O(B log B), excluding the fixed factors of 6M. Thus the log of the whole CRT modulus is O(B sqrt(log B)). [Linnik's least-prime theorem](https://arxiv.org/abs/0906.2749) gives a prime q with log q=O(B sqrt(log B)). To force q to grow while keeping the same order of magnitude, add q≡1 mod ℓ for one further odd prime ℓ>B+3 not in the bank: every prime in the resulting class is larger than ℓ. Consequently B≫log N/sqrt(log log N), giving the displayed height bound. Using just the crude count of B shells gives the weaker factor sqrt(log N/log log N) by the same argument.

For a small exact example take M=1 and q=330229. Every shell through 31 fails, for either sign; even shells fail at 2, and the remaining ten use the following replay.

```js
const q=330229;
const S=[[1,29,5],[3,330227,11],[7,89,17],[9,5,461],[13,269,113],
         [19,5,167],[21,47,5],[25,41,11],[27,17,95873],[31,23,5]];
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const norms=new Set();
for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){
 const n=a*a-a*b+b*b;if(n>0&&n<=31&&n%2)norms.add(n);
}
if(!prime(q)||q%3!==1||[...norms].sort((a,b)=>a-b).join()!==S.map(r=>r[0]).join())throw Error("shell list");
for(const [s,u,v] of S)for(const [p,n] of [[u,q*s-6],[v,q*s+6]]){
 if(!prime(p)||p%3!==2||n%p||n%(p*p)===0)throw Error([s,p,n]);
}
```

Compare the earlier [finite rational-formula obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a0c8a99c521176bc2918dc7f987590cd2827f126/sources/three-point-eisenstein-shifted-norm-no-generator-coordinate-section.md). These vary different things: the formula obstruction is on a fixed prime rail, whereas the present construction varies one marked prime and excludes *all* small integral matrices. The determinant-2N repair and global descent are not contradicted.
