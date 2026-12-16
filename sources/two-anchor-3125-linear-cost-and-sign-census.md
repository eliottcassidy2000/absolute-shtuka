# All 3125 fixed-reserve frontiers are visible to linear cost optimization

The [complete height/determinant census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9ee6add43ca3bc9ec5a7951f8a7c74e3adb113db/sources/two-anchor-3125-exact-two-prime-median.md) has fourteen three-point Pareto sets. In this example every one of their middle points is exposed by some positive combination of height and determinant. This contrasts with the [unrestricted two-anchor example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a17387fe59ee7d9934ae5831feabb25d29e22474/sources/two-anchor-complete-height-determinant-pareto-front.md), in which no interior point is exposed. The census below uses only strict exact integer comparisons.

Writing O for opposite-signed nonzero exponents and S for the other case (including zero), the frontiers in increasing height order occur as follows:

| Pattern | Count |
| --- | ---: |
| S | 1343 |
| O | 1540 |
| OO | 184 |
| OS | 44 |
| OOS | 14 |

There is a structural reason S must be last if it is present: S means H=J. Any point with higher H then has J≥H>J_S and is dominated. This also rules out two S points in any such frontier, independently of this census. With three points (H_0,J_0),(H_1,J_1),(H_2,J_2), the middle is exposed precisely when the left decrease in determinant per unit of height is strictly larger than the right decrease. All fourteen satisfy the strict cross-multiplied inequality. A frontier of one or two points is always exposed with sufficiently extreme positive weights.

## Replay

In the cited exact census, keep the signed exponents by changing the insertion to `points.add((H,J,u,v))`. Adjust the comparator assertion to `assert any(J<=C for H,J,u,v in points)`. Use the following loop in place of the original frontier extraction. On a cost tie take either signed representative: `u*v<0` is equivalent to H<J here, so the sign pattern does not depend on the tie.
```python
# Before the loop over j:
patterns = Counter()
three = []
# Inside, after collecting points:
F = []
for H,J,u,v in sorted(points):
    if not F or J < F[-1][1]:
        F.append((H,J,u,v))
patterns[''.join('O' if u*v<0 else 'S' for H,J,u,v in F)] += 1
if len(F)==3:
    x,y,z = F
    assert (x[1]-y[1])*(z[0]-y[0]) > (y[1]-z[1])*(y[0]-x[0])
    three.append(j)
# After the loop:
assert patterns == {'S':1343,'O':1540,'OO':184,'OS':44,'OOS':14}
assert three == [106,158,546,758,810,1223,1250,1875,1902,2315,2367,2579,2967,3019]
```

This does not say a fixed weighting selects all choices, or that every fixed reserve always has supported frontiers. It distinguishes two effects in the same framework: restricting the available primes can remove many cost points, and it can also change the convexity seen by a weighted budget.
