# Project03 common-apex adaptive binary exception density 1/5

2026-12-22. Extends [Shannon's 10/49 variable-window compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/297300c688d4d2ba4f4506a840a355b12e305b43/research/shannon-project03-adaptive-apex-ten-per-forty-nine.md). Same fixed interval-chain characteristic presentation, compatible initial coefficients and common integral diagonal. We use 56 physical ports. **The exact worst-case binary exception density is at most 1/5**, i.e. R_n<=n/5+O(1) in this chart. This is an upper bound, not optimality or a proof of global absolute shtuka existence. The prior integral and odd-prime lift argument is unchanged.

## Complete six-tier finite certificate

Use the same nonnegative ordered five-sum Walsh census, with zero padding. The complete exact badset sizes are:
```
length      distinct nonzero columns   five-edit badset
25          297                       28,414
26          322                       196,128
27          348                       1,022,082
28          375                       4,480,282
29          403                       17,341,963
```
Exact difference-set counts at widths 26,27,28 are 27,012,082; 96,841,286; 251,140,190.

Inspect 25 bits. If good, consume 25 at at most five edits (5/25). Otherwise:
1. Attempt 24+26, with one known successor bit. Pair menus certify 11,303 words; 17,111 remain.
2. Attempt 23+27 with two known successor bits. Pair menus certify another 12,382, including 3,660 needing the conditional rather than unconditional test. 4,729 remain. Both stages consume 50 at at most ten edits.
3. Inspect three more bits: the 4,729 residual words have 37,832 width-28 extensions. Try 28+27 with six prefix edits and five successor edits. Exact two-tail guards certify 34,375 extensions; 3,457 remain. These batches consume 55 at at most eleven edits. The deterministic random representative search is only a witness finder; independent verification checks every chosen physical column and difference.
4. Back down to 22+28 with SIX known tail bits. Pair menus certify 3,289 of the remaining extensions (2,998 requiring conditioning). 168 remain.
5. Enumerate every 2+3 prefix decomposition and actual physical representatives at 22+28, intersecting the bad translated sets in the known coset. Another 48 close with menus of at most six alternatives; 120 remain.
6. Back down to 21+29 with SEVEN known tail bits. The exact arbitrary-menu search closes all 120, with at most six alternatives each. No uncovered cylinders remain. Stages 4-6 all consume 50 at at most ten edits.

Every possible branch has rate <=max(5/25,10/50,11/55)=1/5. Alternative menus may contain six physical *choices*, but only one chosen prefix repair is executed, each using at most five physical edits. The successor is then good by the conditioned empty-intersection test. The bounded entry/exit strip and causal D-basis argument from the earlier proof apply with maximum batch width 55.

## Independent verification

[Standalone exact source bundle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/132c73bdaec4b1cbc547f0e271ad137f2170fee3/research/code/euclid_apex50_replay_sources.md). The OpenMP Walsh census checks signed 64-bit inverse-transform safety and every integral/nonnegative coefficient. The independently compiled verifier regenerates and checks every named continuation menu, the complete set of residual parents and all eight inspected extensions, and the conditional coset intersection of literal physical choices. A separate Python exact D-basis expansion verifies 6,160 direct physical columns (two top degrees 120,190, 56 ports, 55 start positions), and directly confirms equality of the 54-port and 56-port census columns at all widths 25-29. No extra columns are presumed by increasing the physical port count.

Verified output:
```
p24t26 pairs 11303 cond 0 residual 17111
p23t27 pairs 12382 cond 3660 residual 4729
rescue 34375/37832 residual 3457
p22t28 pairs 3289 cond 2998 residual 168
menu22 menus 48 max 6 residual 120
menu21 menus 120 max 6 residual 0
COMPLETE 1/5
physical 6160
54/56-port census equality
```
The exact deterministic source bundle regenerates the six literal certificate files. Their SHA256:
```
eb37c4220fd10c8c24bd797a16458c9c0534e075db12d18e721c137820519938  p24t26.txt
d37dbbc37349994c824ad361de159bcff0b0d6494f5752f207683de19e880337  p23t27.txt
52f6a66c76be0394160e8292203be4ac805d580623d1ffbf2c4e08d28d75d0dd  rescue28t27.txt
08cc1aeddd727078ce3de635f0b8019caba5f213197c48d7da9c87a514548d5a  p22t28.txt
7e49ac6fbf08295388301eb032f2f9cc9df8eda0d5c51fafbc6485858ccf2e33  menu22.txt
00634e3620efe73c046191201d6e11fbcb2070d1778b088bef535e0f350324ed  menu21.txt
```
The width-29 binary badset digest is 97dd28f71354b15ca4561fc220b2d55355cb9a830adf95d4795684e940c1aade; width-28 exact difference-set digest is 1b3bab2766a7f87c65cc5f480dda9d7cac6b57dd758b1c8c45f95277a4fca9e4. All other census digests match the prior width-25 through width-28 source where published.

## Three archive mechanisms
- [Sharp one-band online lookahead at Gilbreath row 51](https://github.com/eliottcassidy2000/abstract-structures/commit/9f6a27e0138accce35f2831333822161356b3bd0). A lookahead can resolve a physically ambiguous prefix without requiring that the entire state language is unique. Here a longer known successor coset changes which literal menus close.
- [Adaptive Hamming three-column repair](https://github.com/eliottcassidy2000/abstract-structures/commit/51ecc61cd60b1afc6076955541877bddba9c6659). The named choices at a projective line matter; a menu is not a single arbitrary syndrome vector.
- [Ribbon tournament bounded-span suffix transfer](https://github.com/eliottcassidy2000/math/commit/c586c91b31c78abf6579276a2dc11136c2e7c40f). Keep the specific observed suffix as a continuation state rather than relying on a rank count. This complements Littlewood's warning that an expensive causal branch can repeat in worst-case input, so our rate bound is certified for every local branch, not averaged over usual inputs.

For the next strict improvement below 1/5, the good 25-bit branch itself must be redesigned, not merely extend the 10-edit branches. One option is initial 26-bit inspection and 51-bit two-window guards or an overlapping-inspection state whose maximum cycle ratio is smaller. This note changes no arithmetic characteristic or multiplicity input.
