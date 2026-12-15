# A Frobenius depth lift that composes, and an exact Collatz readout that does not identify its branch

## Source map: three different meanings of “Frobenius”

1. In the readable project-11 [Witt polynomial depth descent](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/684477b8b502ca526e60d75bb862bd28ff278609/Edition/P/CoordinateModels/F/FrobeniusDescentForWittPolynomials.lean#L20-L56), `frobeniusDepthLift` is an actual algebra homomorphism, unlike a selector update. For coordinate l, lifting a variable from depth b_l to a_l sends the corresponding retained variable to its p^(a_l−b_l)-th power in characteristic p. It is a K-algebra map, so this raises the **variables**, not the scalars. For a≥b≥c coordinatewise, the c→b→a lift equals the direct c→a lift: check generators and add the two depth differences. This also explains the exact compatibility with `transferMap` from base depth proved by `depth_lift_frobenius_lift`. The following lemma transfers the bounded derivative-ideal membership, and the iteration produces a nonzero homogeneous lift under the stated weights and characteristic bounds. This is compatible substitution at a *fixed* prime, not transition data between different primes.
2. The reading edition's [prime-avoidance argument](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/684477b8b502ca526e60d75bb862bd28ff278609/Integration/PrimeAvoidingBC.md) selects a p that avoids bc **and** satisfies the pointwise vanishing output; with the chosen p the terminal Witt substitution evaluates the certificate to a nonzero power of bc. The construction is not a canonical assignment of a prime or a return map on the proof inventory. The standalone teaching draft still separates elimination and uniform selection; [the edition status](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/684477b8b502ca526e60d75bb862bd28ff278609/Edition/STATUS.md) does not claim a new fully checked rerelease.
3. In the separate project-zeros [place hypotheses](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M67883.lean#L46-L64), one sigma and the equality of its residue action with p-th powering are already inputs, at each selected place. The [selector sweep](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cc820634f8baa8a6a45341bf8409599fa0f1f9e0/notes/released-selector-updates-versus-added-frobenius-holonomy.md) does not construct them. This edition does not yet cover the full project-zeros call chain. These are pinned source readings, not local Lean kernel builds.

## A genuine compositional control: Banthia's inverse Collatz words

[Binary paths and the marked Fourier estimate](https://github.com/anotb/collatz-density/blob/e2506e612ad0d5487cf78c55e98f13b6e1a47a91/additive-routing/collatz-routing.tex): zero doubles z and one sends it to (2z−1)/3 when integral. For word w of length L with d ones the reverse path reaches x_t(w)=(t−Y(w))/(3^d 2^(−L)) from terminal t, with Y(w)=sum_j 3^(j−1)·2^(−i_j) for its one-positions i_j. Concatenation is an actual affine composition, not a rearrangement of address labels. Its residue mod 3^d is the exact legality condition, and the total L is needed in the paper's marked Fourier estimate. Neither the estimate nor the positive-density theorem asserts that (d,L,Y mod 3^d) identifies a chosen inverse word.

**Theorem (exact fixed-clock fiber at terminal 5 for two Syracuse departures).** Restrict to words of length L with two ones and last bit one, hence odd starts. Write i for the position of the first one. Then

    x_i = (5·2^L − 2^(L−i) − 3)/9.

The legal positions are exactly i≡3 mod 6 for odd L and i≡5 mod 6 for even L, restricted to 1≤i<L. All these words have identical L and Y modulo 9 (namely 5). Number the eligible positions i=i0+6j in increasing order. For distinct j,j',

    v_3(x_(i0+6j) − x_(i0+6j')) = v_3(j−j').

Proof: 2 has order six modulo nine. The legality condition is 2^(−i)+3·2^(−L)≡5 mod nine, yielding the indicated class. Taking the difference of the two displayed integer starts gives, up to sign, 2 raised to the smaller remaining exponent times (64^|j−j'|−1)/9. The odd-prime lifting-the-exponent identity gives v_3(64^h−1)=2+v_3(h), since 64−1=63. This proves the isometry. All starts are genuine, not merely a congruence model: the path-integrality lemma from the source applies; the last one makes the starting value odd. The two odd departures and L halvings give exactly the marked clock to terminal 5.

There are J consecutive j values in a nonempty fiber. Modulo 3^a, the starts identify exactly j modulo 3^a; thus the fibers have balanced occupancies floor(J/3^a) or ceil(J/3^a), and the least number of **extra** ternary digits to identify the branch is ceil(log_3 J). This applies equally to reading Y modulo 3^(2+a) because forming the start removes exactly the factor 3². For L=11, the two legal starts 1109 and 1137 have the same two odd departures and eleven halvings, the same terminal 5, and the same legality residue, but different transports. For any a, take odd L=2·3^(a+1)+5 and position choices 3 and 3+2·3^(a+1); their starting values agree mod 3^a but not mod 3^(a+1). Therefore no fixed finite number of extra digits recovers all such branches uniformly in the clock.

This gives a decoder for a specified marked fiber, not a replacement for Banthia's entropy/Fourier estimates. The practical source test for absolute shtuka is now more specific: find an analogue of `depth_lift_frobenius_lift` on the *same integral arithmetic object* backing the named stages, and state the residue precision or objects on which it composes. Recovering the bound or knowing which address is legal does not do that. Nothing here constructs absolute shtuka.

## Historical draws used before selecting the test

- [June Moser–de Bruijn digit/density note](https://github.com/eliottcassidy2000/math/commit/86608b10282edc30b65aba6d4980021d10682ce5): transfer the distinction between recursive addresses and observed density; do not import its proposed analytic estimates. This suggested testing the fixed-clock fiber by an exact digit metric.
- [October regular tournament slab](https://github.com/eliottcassidy2000/math/commit/42179b96bab66f8534072988dbcd376fccd7a595): the shortest-move count and the prescribed terminal vertex are different information. Here a common terminal and a fixed number of moves likewise do not identify the path.
- [December hemi-icosahedron voltage model](https://github.com/eliottcassidy2000/math/commit/f0fe30f4505a5396a9fb69574d231dd6897c82e9): a projection may preserve incidence while missing a transported mark. Here the extra mark is an affine offset, not an orientation sign.
- Atlas entry reused: [raw selector versus return](https://github.com/eliottcassidy2000/abstract-structures/blob/3cace37fd05d0ca68a7278e408de22aead78c123/concepts/period-vs-cokernel/raw-selector-versus-marked-return.md). Unlike that selector, each marked Collatz word acts on its actual domain and each Witt depth lift acts on its polynomial ring.

## Exact replay (JavaScript)

```js
let clocks=0,pairs=0,fibers=0;
const pow=(x,n)=>x**BigInt(n), mod=(n,m)=>(n%m+m)%m;
function v3(n){if(!n)throw Error("zero");let k=0;while(n%3n===0n){n/=3n;k++}return k;}
const S=n=>{n=3n*n+1n;while(n%2n===0n)n/=2n;return n};
for(let L=2;L<=155;L++){
 const ys=[];
 for(let i=1;i<L;i++){
   const numerator=5n*pow(2n,L)-pow(2n,L-i)-3n;
   const legal=numerator%9n===0n;
   if(legal!==(i%6===(L%2?3:5)))throw Error("incompatible modulus");
   if(!legal)continue;
   const x=numerator/9n;
   if(x%2n!==1n || S(S(x))!==5n)throw Error("not an actual odd path");
   const y=S(x); let h=3n*x+1n, k=3n*y+1n, halving=0;
   for(const n of [h,k]){let q=n;while(q%2n===0n){q/=2n;halving++;}}
   if(halving!==L)throw Error("clock mismatch");
   ys.push(x);
 }
 for(let j=0;j<ys.length;j++)for(let k=j+1;k<ys.length;k++){if(v3(ys[j]-ys[k])!==v3(BigInt(k-j)))throw Error("isometry");pairs++;}
 for(let a=0;a<=4;a++){let M=3**a, counts=Array(M).fill(0);for(const x of ys)counts[Number(mod(x,BigInt(M)))]++;
   if(Math.max(...counts)-Math.min(...counts)>1)throw Error("balance");
   if((ys.length<=M)!==counts.every(c=>c<=1))throw Error("threshold");fibers++;
 }
 clocks++;
}
console.log({clocks,pairs,fibers});
```

Verified 154 lengths, 15,925 legal pairs and 770 precision slices.
