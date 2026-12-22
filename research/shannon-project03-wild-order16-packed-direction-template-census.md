# Order16 packed cyclotomic direction templates

Extend [wild digit Smith duality](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4530047806a6320920782a812daf00a375274f1f/research/shannon-project03-wild-root-digit-smith-palindrome-and-packed-counterexample.md). Fixed integer vectors A=10,B=01,C=11. Four slots, restricted-growth strings using these three canonical labels, yield this exact table. Rank-one 0000 uses the scalar cyclic formula; every other template was evaluated using all 256 monomials mod 2^24, with maximum Smith loss below the 768 valuation precision. The separate dimension-bounded closure reproduces 0012 at 2^48. No claim of classifying arbitrary integral lifts or arbitrary GL2 transformations. Of the 13 rank-two templates, five break reflection; lowest determinant 3264 occurs at 0102 and 0120, versus the pure independent order16 chart's 2560. Pair-minimum staircase 32,64,96,128 in every case.

```
0000: 0,32,96,128,224,256,320,352,480,512,576,608,704,736,800,832 ; sum 6656; reflection true
0001: 0,32,96,108,132,144,208,236,244,256,288,304,352,368,400,416 ; sum 3584; reflection false
0010: 0,32,80,104,120,144,192,220,228,256,288,312,328,352,384,416 ; sum 3456; reflection false
0011: 0,32,80,104,120,144,192,220,228,256,304,328,344,368,416,448 ; sum 3584; reflection true
0012: 0,32,80,104,120,144,192,222,228,258,270,302,336,344,376,384 ; sum 3392; reflection false
0100: 0,32,64,96,128,160,192,224,256,288,320,352,384,416,448,480 ; sum 3840; reflection true
0101: 0,32,64,96,128,160,184,196,220,232,256,288,320,352,384,416 ; sum 3328; reflection true
0102: 0,32,64,96,128,160,184,196,220,232,256,288,320,336,368,384 ; sum 3264; reflection false
0110: 0,32,64,96,144,164,180,200,216,236,252,272,320,352,384,416 ; sum 3328; reflection true
0111: 0,32,64,96,160,192,224,256,352,384,416,448,512,544,576,608 ; sum 4864; reflection true
0112: 0,32,64,96,144,164,180,200,216,236,252,272,320,352,384,416 ; sum 3328; reflection true
0120: 0,32,64,96,128,160,184,196,220,232,256,288,320,336,368,384 ; sum 3264; reflection false
0121: 0,32,64,96,128,160,184,196,220,232,256,288,320,352,384,416 ; sum 3328; reflection true
0122: 0,32,64,96,128,160,192,220,228,256,288,320,352,384,416,448 ; sum 3584; reflection true
```

Replay: use the closure function in the linked proof with T=4, all label strings shown and bits=48.