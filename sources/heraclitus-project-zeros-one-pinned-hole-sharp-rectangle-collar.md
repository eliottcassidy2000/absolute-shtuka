# One missing residue box forces a sharp collar for distance 4d

The [weighted-cycle distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3839fa9c7e6abc40503b8b53f8cffdc6b133eb96/sources/heraclitus-project-zeros-nonsaturated-polynomial-weighted-cycle-distance.md) measures recoverability, not just rank. Here is the exact cost of a compulsory local deficit. Fix integers d≥1 and 0≤t≤d. On a labelled R×C grid, R,C≥3, require every simple cycle in K_(R,C) to have weight at least 4d, and fix one box to have weight d−t. Allow arbitrary nonnegative integer weights elsewhere. The sharp total is

    d RC + (min(R,C)−2)t.

On a square p×p with p≥4, every equality layout has one integer q∈[0,t]: the marked box has d−t, the rest of its row d+q, the rest of its column d+t−q, and all other boxes d. On an unequal grid with both sides at least four, there is one optimum: put the whole addition on the shorter arm. For p=3 exactly binom(2t+3,3) square layouts attain equality. In particular at p=7, d=t=1, a mandatory hole costs 54 reports at distance four instead of the 49 required without a hole. At p=3 the corresponding answer is 10, with ten distinct layouts. Read multiplicities can be realized by sites with distinct higher digits.

## Why a single hole costs an entire arm

Subtract d in each box; put the fixed mark at (0,0), and write a=R−1 and b=C−1. Let x,y,z denote average *excesses* on the rest of row zero, on the interior, and on the rest of column zero respectively. Average the rectangle inequalities through the hole, through row zero but not column zero, and wholly in the interior. They give

    x+z+y≥t,   x+y≥0,   y≥0.

Assume a≤b, transposing if needed. The total excess satisfies

    −t+b x+a z+ab y ≥ (a−1)t+(b−a)x+a(b−1)y
                     ≥ (a−1)t+b(a−1)y ≥ (a−1)t.

The collar described above attains it. A cycle avoiding the mark has only baseline and positive terms. A cycle through the mark also uses exactly one other edge of its marked row and exactly one other edge of its marked column, repaying t. Every such cycle therefore has weight at least d times its length. The unconstrained total dRC follows by averaging all rectangles, and for R,C≥3 equality then forces all weights d: all rectangle slacks vanish, so each row pair has zero excess sum in each column and each column is entirely zero.

At equality with a,b≥3 the mean y is zero, so every interior rectangle is tight. The same rectangle identity forces all interior excesses zero. Every rectangle through the marked box is tight and hence each row arm entry plus each column arm entry equals t, giving the constant split; other rectangles give nonnegative arm excesses. For a<b the equality condition forces x=0, so the shorter column arm takes all t.

For the 3×3 case, write the excesses in the two arms as x₁,x₂,z₁,z₂. Equality forces interior excess t−xⱼ−zᵢ and x₁+x₂+z₁+z₂=2t. The four other arm rectangles force each xⱼ,zᵢ≤t. Equivalently their four deficits from t are weakly nonnegative and sum to 2t. Each is at most 2t≤d+t, so those four boxes and all interior boxes are nonnegative. The only other simple cycles are hexagons, the complements of matchings in the 3×3 graph. A matching through the fixed box has excess −t. A matching avoiding it has excess 2(xⱼ+zᵢ)−t≤3t. The total excess is t, so all hexagons cost at least 6d−2t≥4d. Every weak composition works, giving the count.

## Source and scope

The [original compatibility proof M48617 / w024930](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M48617.lean#L124-L151) needs the same values at the marked nodes under the injective relabelling, not just equality of rank. The [unchanged reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/fdcd369af82144e9543786706ea52100278ceea6/Edition/P/PrimeCoordinates/G/GeodesicMixRowInterpolation.lean) offers a reading map. The missing box here models a known absent *label*, not a random erased report. The forced row/column collar is a complexity bound in the finite polynomial surrogate, not a Lean reconstruction of global shtuka descent.

In the rectangular extension take R and C distinct residue labels in each coordinate over F_p (so R,C≤p), and degrees at most R−2 and C−2. For each coordinate set A, multiply its evaluations by the nonzero factors 1/∏_(u∈A,u≠a)(a−u). Lagrange interpolation at its leading coefficient makes the weighted sum zero for the stated degrees. Multiply in both directions. The resulting rectangular arrays are exactly the cycle-code arrays by the two one-variable root bounds and their common dimension (R−1)(C−1). The minimal-coefficient-valuation argument from the square case then gives exactly the same weighted distance at arbitrary p-adic precision. The experiment makes no inference that those bidegrees occur in the source.
