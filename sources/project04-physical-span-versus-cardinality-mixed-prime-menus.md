# Project 04: physical span versus menu size in one integral frame

The [two-prime menu](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20aeaa1fadb4613867ac0c2ffd8137b0a8e62935/sources/project04-exact-mixed-prime-menu-weighted-rectangle-cover.md) turns degree-five charts at 2 and 3 into six marked 4-by-3 boards. The [three-prime menu](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbd4204d4b8731202e86f66667567fbe36197023/sources/project04-degree-five-three-small-prime-rectangle-menu.md) adds a low digit and a graph-shaped erasure at 5. Here the same *integral* address is used in every chart. We compare the number of addresses with the length of the interval containing them. Additional primes are assumed larger than the interval span (or with at least as many distinct residues as the given interval has positions) so the usual loss budget is exact. This is a local selection result, not an absolute-shtuka height theorem.

## Exact tradeoff at 2 and 3

Let L be the required rectangle quota and focus on L=4q+2. A single 4-by-3 board needs at least 12q+7 units. Every optimum has all entries either q or q+1. Its five low entries are exactly a cross: two low positions in one row, and a low entry in the third column in every other row.

To prove this, put A=L/2=2q+1, so the optimum total is 6A+1. For any pair of columns, the sum of their row weights is at least 4A by the even pair budget. The three column-pair sums add to 12A+2, so some pair attains 4A. Their row sums are all A (every two row sums total at least 2A, and equality in the average forces every pair-sum equal). Write the columns as a_i,A−a_i and z_i. For every two distinct rows i,j the other rectangle inequalities imply
     
    z_i+z_j >= A + |a_i+a_j−A|.

The z_i sum to 2A+1, the exact odd pair minimum. Thus one is q and the other three q+1. Pairing the low row with each other row makes all three corresponding a_i sums exactly A. The three high-pair inequalities then force the low-row a_i to be q or q+1, and all other entries follow. Three lows in a rectangle are forbidden. As there are five lows among four rows, a row has two or more. It cannot have all three since that prohibits any others; its two low columns are now forbidden to the other rows, forcing the stated cross. Conversely a cross satisfies every rectangle floor.

The physical board sees an integer progression stepping through (j mod 4,j mod 3). In 12q+8 consecutive available visits, the four slots held to q are four consecutive clock positions. These lie in four distinct rows, with no column containing three, so they do not fit in any optimal cross. In 12q+9 available visits, the three slots held to q are in distinct rows and columns, which again cannot fit. At 12q+10 visits the two remaining slots fit a cross (one in its distinguished row, the other in its distinguished column). Thus the local optimum 12q+7 first fits in a run of 12q+10. A run of 12q+8 is already feasible at cost 12q+8, by the consecutive two-hit theorem, so the intermediate minimum is fully determined.

For an integer interval of length N, every board has either floor(N/6) or ceil(N/6) visits. No solution exists for N<72q+48. For N at or above that cutoff the exact minimum number of chosen addresses is

    72q+48 − min(6, max(0,N−(72q+54))).

The other residues of L mod 4 have no tradeoff: the shortest interval already attains the unrestricted cardinality. At degree five with one additional prime at least 132, L=6. A minimum-cardinality 114-address menu requires span 132, while a 120-address menu fits in span 120. In between there is one address saved per additional span position from 127 through 132. Absolute height in the signed integer coordinate is obtained by centering, with radius floor(N/2). An exhaustive scan of bounded board weights for the first twelve L agreed with the formulas; the structural proof handles all L.

## Exact consecutive span at 2, 3 and 5

Write N23(L)=72*q+(0,30,48,66)[r] for L=4q+r. The exact shortest consecutive menu at 2,3,5 has length **5*N23(L)**, for every L>=1. In particular the additional small prime multiplies the optimal *consecutive span* by five, not just the unrestricted menu cost.

A whole low-digit slice at 5 is a possible support. The slice t mod 5=a visits positions by step 5, a unit on the 72-clock. Each such slice therefore still visits its six boards in a six-cycle, with each board traversing a 12-cycle relabelled in its two coordinates. It needs at least N23(L) visits. This proves the lower bound, and at N=5*N23(L) all five slices meet the required rectangle quota.

The remaining support type erases a single high digit independently in each low slice. A fixed board and a fixed high-and-low digit at 5 give a congruence class mod 150 (the board fixes t mod 6, and the two digits fix t mod 25). For each rectangle, this graph removes at most 5*ceil(N/150) visits, leaving at least 5L−5*ceil(N23(L)/30). This is at least L for L>=4: directly at L=4,5,6, and for L>=7 using N23(L)<=18L+12 and ceil((3L+2)/5)<=floor(4L/5) (check residues mod 5, or the five base values 7 through 11 and translate by 5).

For L=1,2,3 an exact finite check on the consecutive prefixes of lengths 150,240,330 gives minimum surviving graph counts 3,6,10, respectively. To replay: enumerate row pairs and column pairs in each of six boards; for each rectangle tally the 25 residues of t in the prefix; subtract from the tally's total the sum, over a=0,...,4, of max(count[a+5*z], z=0,...,4). Take the minimum over the 108 rectangles. The minimum slice counts are 1,2,3. A shift of the interval permutes the boards and translates the high digit separately in each low slice, preserving both admissible support families, so the zero-start checks hold at every offset. The separation between cardinality, consecutive span, and span at minimum cardinality is literal; the counts do not imply any new global height inequality for the original Lean comparison.
