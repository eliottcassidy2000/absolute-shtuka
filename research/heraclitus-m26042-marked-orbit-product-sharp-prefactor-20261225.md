# M26042: eliminate the extra period prefactor in the local degree-growth orbit bound

Read-only source [M26042.lean L5101–5480](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L5101-L5480), primary pinned release. This extends the preceding weighted periodic-divisor source audit. No claim of a recovered global absolute-shtuka, or of an independently compiled Lean proof.

## Source crosswalk

- w526164 gives push(I)=I. w913110 uses this to prove injectivity of the induced endomorphism on the quotient. w816773 verifies integrality by lifting monic annihilating polynomials for all coordinate variables from the fraction-field chart, then induction on polynomials.
- w938872 applies going down to the integral injective quotient endomorphism of the normal domain, transferring a finite-backward-tree divisor lying below push(P) into one lying below P. The explicit quotient ideal comap and equality with push are needed; this is not a claim of arbitrary prime lifting under nonintegral maps.
- w947502 isolates an abstract forward-invariant state system with nonnegative integer multiplicities φ≤B, φ=1 outside finite K, a weight w≥1 at nonperiodic exceptional sites, and each marked periodic orbit having bounded period and geometric mean ≤λ. Its conclusion includes B^Q for the final incomplete period.
- w671548 specializes to divisor push, chooses one-step multiplicity φ, proves iterated Loc degree is the product, uses the finite exceptional set K, bounds the sum of all marked periods Q, and picks λ=d−1/[(Q+1)d^Q]. On non-finite-backward-tree divisors an exceptional periodic product is at most d^π−1 by the saturation theorem w540715 and the singleton criterion. The source's prefactor B^|K| B^Q arises by bounding distinct nonperiodic hits and then an incomplete period independently.

## Independent sharper marked-orbit product lemma

Let p be any map, O a forward-invariant subset, K finite. Suppose φ:O→[0,B] with B≥1, φ=1 off K; for each periodic cycle C⊂O meeting K assume ∏_(x∈C) φ(x)≤λ^|C|, with λ≥1. Then for every y∈O and every length i,
`Π_(t<i) φ(p^t y) ≤ λ^i Π_(x∈K∩O) max(1,φ(x)) ≤ λ^i B^|K∩O|.`
No period cap is needed for the prefactor, and there is no second B^Q. If the finite itinerary is injective, all marks occur at most once and the assertion follows. Otherwise write it as a transient prefix, complete repetitions of one periodic cycle, and the incomplete final circuit. Delete the complete circuits and charge their lengths to λ^i. The remaining list is injective: the first entry into the repeated cycle ends the transient, and a proper cycle segment uses no point twice. The marked lists of the transient and incomplete circuit are disjoint; hence all remaining multiplicity factors are paid by the *same* product over distinct K sites. A cycle outside K has multiplication one. This is an exact finite orbit-erasure argument and handles a cycle product zero without taking a logarithm of zero.

In w671548 the chosen φ is positive on actual divisor states. The preceding lemma permits the prefactor C=B^|K| in place of B^(|K|+Q), with no change to the rest of the stated local growth conclusion. Better, choose
`λ*=max(1, max_C [Π_(x∈C) φ(x)]^(1/|C|))`
over the finitely many relevant cycles meeting K. By the integer nonsaturation inequality each of their means is <d, so 1≤λ*<d even if there are none. The same B^|K| bound holds at λ*. Any smaller nonnegative exponential rate fails if λ*>1, by starting at a maximizing cycle and repeating full periods; if λ*=1, rate below one fails when an orbit has arbitrary length with multiplicities all at least one. No claim that λ* is effectively computable from the released theory: the actual finite exceptional orbit set and its periods must be supplied. When all known periods are ≤P, the simpler λ=max(1,(d^P−1)^(1/P)) also works, because (1−d^−p)^(1/p) increases with p (its base increases towards one, as does the root operation for a base in (0,1)). This replaces the source's sum of periods by the maximum.

## Exact finite example / replay

On a length-11 cycle with exceptional sites 0 and 5 of weights 3 and 5, and a transient fourth-weight mark mapping to site 3, let B=5,d=2, the period product is 15<2^11. The exact normalized prefix maximum is finite at λ*=15^(1/11), while the source's crude separate prefactor is 5^(3+22) if Q sums the two marked periods. The joint bound is only 3·5·4=60. It retains actual marks rather than paying the omitted period in full. The geometric mean can be checked with integer powers: for each starting site and horizon i, Πφ^11≤60^11 15^i.

```js
const w=[3n,1n,1n,1n,1n,5n,1n,1n,1n,1n,1n,4n];
const p=i=>i===11?3:(i+1)%11;
for(let y=0;y<12;y++){let x=y,v=1n;for(let i=0;i<500;i++){if(v**11n>60n**11n*15n**BigInt(i))throw Error("bound");v*=w[x];x=p(x)}}
console.log("6000 exact integer checks");
```

This is a marked-orbit product lemma, shared with the Collatz first-entry versus repeated-cycle distinction: one may erase complete repeated circuits while retaining the *physical* first-visit marks. It does not imply that a Collatz counterexample enters a finite marked orbit, or that the local degree data assemble into global geometric descent.
