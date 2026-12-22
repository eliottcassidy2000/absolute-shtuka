# Project03 common-apex exception density 11/56 via 26-bit inspection and nested 56-width rescues

2026-12-22. Extends [our one-fifth certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/603c59b175e712e986876dc869ec600dccbf76f2/research/euclid-project03-adaptive-apex-one-fifth.md) and Shannon's variable-window method. **The worst-case density is at most 11/56 = 0.1964285714..., strictly below 1/5**, in the same fixed interval-chain characteristic presentation with compatible initial coefficients and common integral diagonal. Uses 56 ports and preserves the existing integral odd-prime CRT lift. This is not optimality or a global absolute-shtuka result.

## Complete adaptive policy

Inspect 26 bits instead of 25. If good, consume 26 with at most five edits. There are 196,128 bad 26-bit words. Use the following exhaustive partition (each row acts only on the previous residual, with the specified extensions of inspected width). Pair rows use literal two-tail conditional coset guards; menu rows exhaust 2+3 prefix representations and simultaneous physical variants.

| Repair + successor | Known bits | Method | Certified | Residual |
|---|---:|---|---:|---:|
| 24+27 | 26 | five+five, pair |135382|60746|
| 25+26 |26| five+five, pair |82|60664|
| 23+28 |26| five+five, pair |44402|16262|
| 28+28 |28| six+five, 65048 extensions |52032|13016|
| 23+28 |28| five+five pair |5667|7349|
| 22+29 |28| five+five pair |6406|943|
| 22+29 |28| five+five full menu |413|530|
| 29+27 |29| six+five, 1060 extensions |988|72|
| 23+28 |29| five+five full menu |5|67|
| 24+27 |29| five+five full menu |1|66|
| 22+29 |29| five+five full menu |8|58|
| 30+26 |30| six+five, 116 extensions |76|40|
| 22+29 |30| five+five full menu |12|28|
| 21+30 |30| five+five full menu |28|0|

The intermediate 23+28 and 24+27 tests at known width30 certified zero new targets and are retained in the replay as negative observations, not used to claim success. Menus have at most seven alternative physical prefix repairs, each with at most five edits; only one is executed. Every original word and every inspected extension is covered. The branch rates are 5/26, 10/51 and 11/56. In particular even the "good" initial branch now improves on 1/5, and every branch has rate <=11/56. No averaging over a favorable input distribution. Maximum consumed width56, lookahead no larger than consumption. Prior causal bounded entry and exit strips apply.

## Exact width30 census via modular Walsh, not a probabilistic test
Distinct nonzero columns at width30: 432; with zero padding there are 433 choices. Five ordered sums therefore have coefficient at most 433^5. Use two XOR Walsh transforms over prime moduli 1000000007 and 1000000009. The inverse scale 2^30 is invertible in both, and their product is greater than 433^5. A coefficient is exactly zero iff both modular residues are zero. The actual badset size is **61,162,739**. The 54-port and 56-port column sets agree through width30; the full physical continuation uses 56 ports. This reduces peak Walsh array storage from 8 GB to 4 GB plus the first-residue bitset.

## Independent verification
[Standalone exact source bundle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7176149d42264407373db025037a21d621ce7ae/research/code/euclid_apex56_replay_sources.md), using the previous source bundle for widths25-29. The 30-bit badset SHA256 is 65d57eadb53aaf6c5be4ecc3b12c29d4d7660f0e139df1b7703b6ea2ba89c266. The modular count is deterministic; check all guards against exact badset membership, never a probabilistic filter.

The independent verifier printed:
```
p24t27 pairs 135382 cond 47195 residual 60746
p25t26 pairs 82 cond 0 residual 60664
p23t28 pairs 44402 cond 34097 residual 16262
rescue28 rescue 52032/65048 residual 13016
p23b pairs 5667 cond 5667 residual 7349
p22t29 pairs 6406 cond 6406 residual 943
menu22 menus 413 max 7 residual 530
rescue29 rescue 988/1060 residual 72
m23b menus 5 max 2 residual 67
m24b menus 1 max 1 residual 66
m22b menus 8 max 3 residual 58
rescue30 rescue 76/116 residual 40
m22c menus 12 max 4 residual 28
m23c menus 0 max 0 residual 28
m24c menus 0 max 0 residual 28
m21c menus 28 max 7 residual 0
COMPLETE 11/56
physical 6272
54/56-port equality through width 30
```
Physical verification expands D_l D_(s-l) against the exact degree basis at top degrees120,190, for 56 ports and 56 starting positions. The exact source-bundle replay regenerates all certificates, with the following SHA256 sums of concatenated per-shard literal menus:
```
ebc91dfa7e4b6563e50fbfcbabca00dd8049b7e87c3edb3afd865b0f70b5682c p24t27.txt
1905773ef9765601e2bf5a0bf4fb674147dc3934c4323a56058fd850064a37d9 p25t26.txt
33ad452f281be37eb358f58b8adfa521dff686805cbc7f0a58d7b7ce8da8b07c p23t28.txt
ea3fb8f20ed35e2df051d2b3c414f5f1b60a362c3647423ce7c37fc4df8dfe5b rescue28.txt
ffe35b877b531251ec1f9ba4c9a620e35d55e0e3ee7815a230792ddc1c17cb18 p23b.txt
3f6f5107d53478aed9056b7da6e1413bbaf792a791d3461c6c8570f9fff8c5e2 p22t29.txt
c4322107b450dc28dda7294f5ee47a2a3bf4943f4ee5c21c09585c812c34a098 menu22.txt
2b8f965163e4bf44ecc394bc37d9b2bce8ca5dd5df0022930c83163ac740f834 rescue29.txt
ab528a26fe35aa7329ec0280fdc4366515d4fb5da8bfab85d899aa4863c15a5a m23b.txt
cd9fe2770e46465c0110dfc26b011a5bc942f927df03ed2975fd0117a49e695e m24b.txt
1963af621d7cab236cd8826ef216475b134c38af8ae2f37c71fcf9504de806e2 m22b.txt
6db5ab9c8a339cc8e3a9de8cf45efb8a558972b2e0f15e62506986691a1f21bf rescue30.txt
9b12778fb3e17329c172ecdbc700fe283643edd794c6b70030ed96991a0cbe70 m22c.txt
faec0e1c0f44a4345052bdd52f4ee72cf08739188ef3eb8baed25a2e20f1c9ee m21c.txt
```
## Three archive mechanisms
- [Variable inverse Collatz lookahead and exact finisher](https://github.com/eliottcassidy2000/math/commit/2e67dc72ed1f936dc90f62b4c36cca3ae88f7d0e) treats the uncovered residue classes as an explicit sparse register and lifts only those; here progressively inspect 28,29,30 bits only at certified residuals.
- [Gilbreath width717 three-digit adaptive wheel](https://github.com/eliottcassidy2000/math/commit/390d2977a4770ec3577ad0b99b579fdf841046e1) chooses a third read using a fixed earlier pair, preserving the actual named state rather than treating all available bits as known.
- [All-width adaptive lower bound by width16 projection](https://github.com/eliottcassidy2000/math/commit/f887d698be0a03370e78a3ff8262bec8bad1e92b) distinguishes an explicit feedback upper certificate from a true lower bound. Our 11/56 is a worst-case upper bound and does not establish sharpness.

These are scope-limited binary exception bounds, not a proof of a new arithmetic theorem. For a rate below 11/56, every six-plus-five rescue needs at least 57 bits; extend the successor, or find a six-plus-four/ five-plus-five menu that saves an edit, rather than averaging away realized expensive branches.
