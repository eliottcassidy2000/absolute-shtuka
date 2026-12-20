# Exact binary bundle premiums at depths eleven and twelve

For weighted path bundles, with every consecutive binary level charged by the same edge price, the sharp ratios at depths 11 and 12 are **7744/6139** and **512/405**. These extend [Hadamard's depth-seven through ten certificates](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f74bda46499367a2aa5e50e22c5f211dbf38696/research/hadamard-project11-binary-bundle-sharp-seven-through-ten.md) and agree with [Euler's balanced bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8aaa1a7339598496c8e92569e5a4ad26fdf5b35d/research/euler-selector-balanced-bank-exact-depth-envelope.md). This is a finite bundle certificate, not an arbitrary-host or integral descent statement.

| Depth | Heavy shared prefix | Heavy leaves × unit price | Opposite leaf price | Common | Separate | Exact ratio |
|---:|---:|---:|---:|---:|---:|---:|
| 11 | 5 | 64 × 11 | 383 | 7,744 | 6,139 | 7,744/6,139 |
| 12 | 6 | 64 × 12 | 447 | 9,216 | 7,290 | 512/405 |

The lower witness uses each of the 64 full extensions of the named heavy prefix and uses one leaf in the opposite first-digit class. A heavy ray scores 704·5+11·(64−1)=4,213 at depth 11, the same as 11·383. At depth 12 its score is 768·6+12·(64−1)=5,364, the same as 12·447. The separate read chooses the heavy branch before it splits and the lone opposite leaf thereafter. Subtract these matched scores from depth times total mass to obtain the two costs.

## Exact replay of the upper bounds

Use [Hadamard's pinned BigInt subset-envelope verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf5f62352a5bf4d803279e63ae2589413dc19432/research/hadamard-project11-binary-dual-mark-subset-envelope.js) with the final driver replaced by:

```js
for(const [D,nu,de,nb,root] of [[11,7744,6139,74518,38],[12,512,405,173492,44]]){
  const r=check(D,nu,de);
  if(r.max!=="1/1" || r.pieces!==nb || r.rootPieces!==root)
    throw Error(JSON.stringify(r));
}
```

I ran those depth checks using the pinned recurrence and exact rational arithmetic. The maxima of the required dual mass at inherited score zero are both exactly 1. The subset envelopes have 74,518 and 173,492 counted pieces respectively, and the final envelopes have 38 and 44 lines. The subset proof quantifies over every selection of winning prefixes, so no assumption that a balanced bank is globally optimal was fed into the upper bound.
