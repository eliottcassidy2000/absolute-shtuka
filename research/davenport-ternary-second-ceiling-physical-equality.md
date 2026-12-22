# The physical equality shapes at the ternary second ceiling

This extends [Hardy's mixed-parity correction](https://app.slack.com/archives/C0CR5PHT4LR/p1797940161345419) and [his two-row Fourier inequality](https://app.slack.com/archives/C0CR5PHT4LR/p1797940106906729). Scope: maximal zero-sum-free prefixes of length 2d in C3^d, with the linear unique-mask decoder, systematic coordinates and all-ones anchor used there. These are necessary equality shapes, not a classification of all prefixes or a result at higher exponents.

* Sole quadrilateral: at most half of the systematic cube is physically unique, though 5/8 is legal.
* Sole pentad: the only possible equality at 5/8 is the signed row +++-- with every active singleton and the pentad of odd multiplicity. Inactive singleton types have even multiplicity. The all-negative pentad actually has upper bound 7/16.
* Multiple nonsingletons: equality requires exactly two signed triples on four positions with a two-position overlap and proportional signs on that overlap. This shape is attained. In particular the earlier 10-target example (one distinct triple) is not needed to demonstrate sharpness *outside* the one-triple model.

## A finite certificate for one row

Let z(x) be the binary word consisting of the active bits x and the appended row value r(x) mod 3, defined only on the legal inputs. A type's multiplicity modulo 2 is the matching coefficient of an ordinary binary parity test on z. With one nonsingleton the entire multiplicity vector cannot vanish: there are d+1 positive multiplicities in only 2d slots. If this test uses an outside bit it keeps half of the legal assignments, so discard that case. Enumerate the 2^(s+1)-1 nonzero active parity tests using:

```
for v in [[1,1,1,1],[1,2,2,2],[1,1,1,2,2],[2,2,2,2,2]]:
    s = len(v)
    Z = []
    for x in range(1<<s):
        b = sum(v[i]*((x>>i)&1) for i in range(s)) % 3
        if b < 2: Z.append(x | (b<<s))
    counts = [sum((a&z).bit_count()%2==0 for z in Z)
              for a in range(1,1<<(s+1))]
    print(len(Z), max(counts),
          [j+1 for j,c in enumerate(counts) if c==max(counts)])
```

The legal/max pairs are (10,8), (10,8), (22,20), (22,14). For the third row the only optimizing mask is 63. These lists exhaust signs because nonzero coefficients are ±1 and their sum is 1 mod 3. Hardy's strict mixed Fourier bound excludes every larger support from equality.

## Two rows and a witness

In Hardy's notation (A,B,C,D), equality in the two-row bound cannot involve a weight two row. If not both weights are three, equality in the bound would require {r,s}={3,5} and u=v=2. But r+s+u+v=3n would then give n=4, impossible with weight five. If both are three, equality requires {u,v}={2,4}; the same identity gives n=4, so A=B=1 and {C,D}={0,2}. Conversely these counts give the joint legal fraction 5/8.

No other non-singleton fits that legal set. For a row with an outside nonzero coefficient, test all outside bits against the all-zero inside word: each outside coefficient must be 1 and there can be at most one. Varying that last bit forces the inside linear form to vanish across all 10 accepted inside words. A nonzero ternary form on four binary inputs vanishes on at most 8 words (fix all but a nonzero position), hence the added row is a singleton. For rows supported on the four positions, enumerate the 27 ternary rows whose coefficients sum to 1. Of the 30 unordered signed-triple pairs with legal intersection size 10, for each pair only the original two rows and the four singletons are legal on all 10 words. For reproducibility the test forms veto(v) = {x in {0,1}^4: dot(v,x) mod 3 = 2}; for each pair with |veto(a) union veto(b)|=6, retain v exactly when veto(v) is contained in that union. On this legal set a signed triple equals its ordinary signed integer sum (which is 0 or 1), so the parity constraints just say each singleton multiplicity mod 2 equals the sum of the multiplicities mod 2 of the triples using that position. Indeed the 10 inside words span the binary four-space, and the other bits are free.

Explicit 4-dimensional witness, encoding a field vector by its base-three numeral (least significant digit first): prefix 1,3,9,27,4,10,32,43. Among all 256 physical masks the zero target has mask zero only; unique masks are 0,18,33,51,89,166,204,222,237,255. In slots 1,2,3,5 as systematic bits the remaining rows are x3+x4−x2, x1+x2−x4, x3+x4−x2, x3 (positions 4,6,7,8, respectively). These row identities follow on the ten masks, whose projections span over F3, so they identify the decoder. Appending pairs of independent unit columns doubles the count per new dimension. The rank-four normalized census (basis first, remaining columns sorted) has 59,655 banks: 5,880 ten-target banks with five row types and 3,180 with six row types.

## Archive mechanisms

- [Signed ternary OCA box covers](https://github.com/eliottcassidy2000/math/blob/76324eaf1466ac370a29c05262510ec101791acb/research/oca-oriented-ternary-words-and-tournament-order.md): keeping signs distinguishes which directed two-coordinate veto is present even at the same support.
- [Singleton Pollock Ferrers clock](https://github.com/eliottcassidy2000/math/blob/76324eaf1466ac370a29c05262510ec101791acb/research/weil-pollock-singleton-ferrers-clock-and-seven-trade-census.md): split off coordinates outside the active core rather than counting all larger diagrams separately.
- [Eight-way Rule 30 effective-rank test](https://github.com/eliottcassidy2000/math/blob/76324eaf1466ac370a29c05262510ec101791acb/research/rule30-rank-mergers.md): character correlation detects a restriction that binary support cardinality alone misses.
