# Period-doubling addresses for the extremal centered-clock word

The [centered-clock threshold construction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/984ae6e9e72ea12397d311bf0b0818c9a82d9908) uses the fixed point of the square of σ: 0→1, 1→001 starting at 1. That is a variable-length spelling. There is a literal binary-valuation address for it: in an expanded tape, mark position zero and every positive index of **odd 2-adic valuation**, then read each mark together with the following unmarked site as a 1, and each remaining unmarked site as a 0. This recovers the same word, with zero-based addresses, not just the same letter frequencies.

## Exact dictionary

Use the spelling φ(0)=a, φ(1)=ba and the length-two substitution T(a)=ba, T(b)=aa. Direct substitution gives φσ=Tφ:
```
φσ(0)=ba=T(a)
φσ(1)=aaba=T(ba).
```
Consequently φ of the chosen fixed point is the T²-fixed point starting at b, since T²(b)=baba starts at b and fixes the prefix sequence. If t_n is its indicator of b, the blocks T²(a)=aaba and T²(b)=baba give
```
t_(4n)=t_n,  t_(4n+1)=0,  t_(4n+2)=1,  t_(4n+3)=0;   t_0=1.
```
The least nonzero base-four digit therefore decides each n>0: b occurs exactly when that digit is 2, or equivalently v₂(n) is odd. Every b is followed by a, and greedy decoding into ba and a is unique. This gives an independent nonperiodicity proof: a putative period D cannot keep the valuation parity, since one can choose arbitrarily large n of valuation greater than v₂(D) and opposite parity. Then n+D has valuation v₂(D). An eventually periodic original word would give an eventually periodic expanded word under the fixed spelling, a contradiction.

## Exact prefix imbalance

For a prefix of expanded length N that ends at a token boundary, put B(N)=Σ_(n<N)t_n. The decoded prefix has B(N) ones, N−2B(N) zeros, and length N−B(N). The imbalance is I(N)=3B(N)−N. Since B(4N)=B(N)+N, it satisfies I(4N)=I(N); at the other offsets the same four-residue rule gives
```
I(4N+r)=I(N)+3*t_N*1_(r>=1)+3*1_(r=3)−r,    0<=r<=3.
```
Here I can be used as a formal count even at non-boundaries, but the decoding interpretation requires a boundary. In particular at N=4^k, k≥1, this is an actual token boundary, the decoded length is (2·4^k−2)/3, and ones exceed zeros by exactly two.

The valuation recursion is the connection to dyadic Rule 90 addresses: it is a binary ruler mask on the *expanded* tape. It does not make the actual coherent reserve exponent for the mark 6 equal to this extremal word, nor does it identify the arithmetic limsup.
