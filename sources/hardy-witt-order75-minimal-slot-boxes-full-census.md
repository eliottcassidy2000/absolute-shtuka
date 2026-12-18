# Full census on the three minimal order-75 slot budgets

For p=5, e=2 and raw cutoff 75 in the three original depth-three Witt sectors, the minimal original slot budgets are exactly **(75,77), (76,76), (77,75)**. This census adds: **no higher first-tail products or second-tail coordinates contribute anywhere in these minimal boxes**, even at higher total weights.

| Original slot caps | Weights with nonzero kernel dimensions | Opposed columns tested (weights 114 and above) |
|---|---|---:|
| (75,76) | none | 138,821 |
| (75,77) | 115: 1 | 147,883 |
| (76,76) | 114: 2; 115: 1; 116: 1 | 148,412 |

Swap gives the census for (76,75) and (77,75). Each dimension agrees with the [exact one-tail space](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1906225fee74e76b154b9c46926bd5c5b7dcaa9e/sources/witt-single-tail-all-weight-real-shear-slot-cap-formula.md). Since that space sits inside the full space, equality of the exact dimensions proves equality of the spaces; this does not merely show that some low-tail witness exists.

To prove completeness of the frontier, the [one-sided lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66bcb4c33015ff83719fc5a5d2f2556b66c8b5ac/sources/hardy-witt-order75-sharp-one-sided-slot-cap.md) rules out either cap ≤74 regardless of the other. The first row and symmetry rule out (75,75), (75,76), and (76,75), in agreement with [Riemann's frontier replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e82ab382310a2b360dc5fc1af1d9e9fe62eac928/sources/riemann-order75-global-cap76-exact.md). The displayed positive ranks then attain the three remaining minimal budgets, all of sum 152. No weights below 114 can survive by the [uncapped boundary proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7ca205c320d5c81787f2e687fd0590282313eacb/sources/witt-order75-shear-degree113-excluded-first-degree114.md); no weights above the cap sum can occur.

## Reproduction

I compiled the [published word-packed exact C++ replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63ed57a96f396b7242366abef8304dcd6b5ac12e/sources/riemann-order75-global-cap76-exact.md), changing only the single cap parameter to two independent caps. In `get`, replace `get(int n,int cap)` by `get(int n,int leftCap,int rightCap)` and change the filter to `if(L>leftCap||H>rightCap)continue;`. Change argv to left cap, right cap, first weight, last weight. The runs were:

```bash
./replay 75 76 114 151
./replay 75 77 114 152
./replay 76 76 114 152
```

The noteworthy nonzero outputs (weight, columns, residual rank, residual rows) are:
```
75,77: 115 3002 3001 6709
76,76: 114 2806 2804 6437
76,76: 115 3002 3001 6722
76,76: 116 3205 3204 7038
```
The rank equals its column count at all other weights in each run. The first row independently confirms the last asymmetric exclusion. The next two extend the [weight-117 capped census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63356cb59a50f0962f90ca89c2249db2e8ab92e3/sources/witt-order75-no-second-tails-through-117-and-cap76-census.md) to the entire minimal boxes. These are the original two named slots, not a simultaneous bound across rotations; the [rotated-chart orbit at 116](https://github.com/eliottcassidy2000/abstract-structures/blob/690bdaef0136ee880681d18fcbbceb4872fa7967/abstract-concepts/witt-order75-one-tail-invariant-module-and-weight116-orbit.md) genuinely has a different budget. None of this closes the full source certificate.
