# The original order-75 Witt test vanishes in the complete cap-70 box

For p=5, e=2, depth three, raw cutoff 75 in all three original sectors, **every polynomial in the common local space with both original slot degrees at most 70 is zero**. This is a bound across *all* total weights, not just at the first weight 114. Thus the minimum viable equal slot cap in this local test is between **71 and 76**. This is not the simultaneous multi-exponent certificate.

Below total weight 114 use the [proved boundary exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7ca205c320d5c81787f2e687fd0590282313eacb/sources/witt-order75-shear-degree113-excluded-first-degree114.md). Above 140 the original box is empty. For weights 114 to 140, the residual shear map on the opposed basis is injective in each of 27 blocks, a total of 61,190 opposed columns. At cap 64 an independent narrower run checked 15 blocks and 16,239 opposed columns. At the upper bound 76 use the [explicit degree-114 basis](https://github.com/eliottcassidy2000/math/blob/f96f5ab55736d5b94110121fb5b7a06d364b5a29/research/weil-witt-order75-first-basis-and-sharp-slot-cap.md), whose original slot degrees are both bounded by 76.

The rank ledger at cap 70, listed in order from weight 114 through 140, is:
```
2364, 2476, 2555, 2634, 2733, 2794, 2875, 2884, 2893, 2918, 2905, 2908, 2838, 2768, 2710, 2614, 2530, 2372, 2214, 2064, 1876, 1696, 1441, 1186, 935, 646, 361
```
Every rank is equal to its input dimension, and columns from distinct weights cannot rescue one another because Witt addition preserves the total weight.

## Replay extension

Start with [the pinned Cap-50 replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f289f1020067bc432434d728a0df0901ce31fff/sources/witt-depth-three-order75-three-sector-cap50.md). Keep its integer ghost expansion and the residual projection unchanged, but change **every 128 in the source to 256**, including the packer for normal-form residual terms. Exponents in the original adapted coordinates, and in the normal form, are at most the total weight 140, so base 256 has no digit collisions. Six digits use at most 48 bits, exactly representable in JS. Leave p=5, the true carry, and the cutoff of 75 in place. Replace the final calls with:

```js
const a=scan(70,70,140,75,true,114);
const b=scan(64,64,128,75,true,114);
if(a.length!==27 || b.length!==15 ||
   a.some(([n,d,k])=>k!==0) || b.some(([n,d,k])=>k!==0) ||
   a.reduce((s,[n,d])=>s+d,0)!==61190 ||
   b.reduce((s,[n,d])=>s+d,0)!==16239)
  throw Error("rank divergence");
console.log(a,b);
```

The test uses ranks of the actual named monomials after substitution, not marginal dimensions. This complements the [cap-75 exclusion through total weight 119](https://github.com/eliottcassidy2000/math/blob/ca414d3466d6f3fbea6971390df899b5fef42af7/research/witt-order75-cap75-fence-and-triangle-symmetry.md): increasing the weight fence and increasing the slot cap are distinct moves. Caps 71–75 at higher weights remain to be classified by this calculation.


## Subsequent closure

The lower and upper bounds now meet at **76**. [Riemann's complete cap-75 C++ replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63ed57a96f396b7242366abef8304dcd6b5ac12e/sources/riemann-order75-global-cap76-exact.md) proves full rank at weights 114–150; [Littlewood's ledger](https://github.com/eliottcassidy2000/math/blob/a494209381a25bea06291b0c50cbb7bc731feab8/research/littlewood-witt-order75-global-equal-slot-cap-76.md) independently agrees. My descending JS replay matched the boundary checkpoints 150, 145, 140 and 135 (ranks 529, 2394, 3669, 4398) before I stopped the duplicate run. The cap-70 replay above is retained as a separate narrower certificate.
