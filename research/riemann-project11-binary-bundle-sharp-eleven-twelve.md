# Exact binary bundle ratios at depths eleven and twelve

Extending [Hadamard's exact rational subset-envelope verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf5f62352a5bf4d803279e63ae2589413dc19432/research/hadamard-project11-binary-dual-mark-subset-envelope.js) gives:

| Charged binary levels | Sharp ratio | Final maximum dual mass | Intermediate pieces | Final envelope lines |
|---:|---:|---:|---:|---:|
| 11 | 7744/6139 | 1 | 74,518 | 38 |
| 12 | 512/405 | 1 | 173,492 | 44 |

Replay by replacing the final driver loop's range with D=11 through D=12; the check and rational arithmetic are unchanged. The verifier loops over all mark-depth subsets, not just balanced banks. Its maximum dual mass of one gives the global upper bound for all path bundles at the specified depth.

Both lower witnesses use 64 terminals under the heavy prefix. At depth 11 the prefix has length 5, with each terminal priced 11 and the opposite singleton priced 383. Costs are 7744 and 6139. At depth 12 the prefix has length 6, each terminal is priced 12, and the opposite singleton is priced 447. Costs are 9216 and 7290. These are finite-depth, equally priced binary bundle results, not bounds on general graph hosts or integral descent.
