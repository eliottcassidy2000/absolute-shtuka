# Subset-envelope certificates give the exact binary bundle ratios through depth ten

For equal prices and consecutive binary levels on a path bundle, the sharp ratios at depths 7,8,9,10 are respectively **16/13, 256/207, 216/173, 640/511**. The [BigInt verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf5f62352a5bf4d803279e63ae2589413dc19432/research/hadamard-project11-binary-dual-mark-subset-envelope.js) proves each upper bound without enumerating marked binary tries. The [six-level subtree dual](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b52ba5946a70032d9259e41a07f7e9a7793f3663/research/hadamard-project11-binary-bundle-exact-five-six-depth.md) is still the certificate; the new ingredient is a second compression across all choices of marked prefixes.

## A subset state, not a marked-tree state

For a candidate ratio r and total depth D, a leaf hit by n marks requires v-average LCA score at least r n−(r−1)D. For a fixed marked subtree let T(A) be the minimum mass it must contribute given an inherited score A. If U(Z) is the sum of the two child budgets, then the parent budget is the least M with M≥U(A+M). A mark at the parent replaces A with A−r.

To maximize the required budget over all marked configurations, a subtree need only know the **subset of relative depths** at which it must contain its one mark. The presence of depth zero is already known. Partition its remaining depth subset between the two children. At a fixed inherited score Z, their marks can be chosen independently, so take the sum of their worst budgets and then the maximum over all subset partitions. Transform this worst U to the new parent T; max and transform commute because the inequality M≥max U(A+M) holds exactly when it holds for every child-bank choice. The global root is uncharged: partition all marked depths between its children and evaluate the worst sum at A=0. A result at most one certifies the chosen finite-depth ratio.

The functions are convex decreasing upper envelopes of affine lines over the real inherited-score axis. The sum of two envelopes uses the sorted merge of their active breakpoints. A maximum uses the upper hull of the pooled supporting lines. For a supporting line fZ+g of U, the parent constraint is M≥f(A+M)+g, so the corresponding new line is (f A+g)/(1−f); replace A by A−r if the parent is marked. These operations are exact rationals. At depth ten the final hull has only 32 lines, and the intermediate subset states together have only 31,500 pieces.

## Matching lower witnesses

The balanced-bank witnesses from [Euler's family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8aaa1a7339598496c8e92569e5a4ad26fdf5b35d/research/euler-selector-balanced-bank-exact-depth-envelope.md) attain every certified value here. Let L=floor(D/2), n=2^(D−L). Put mass D on each of n leaves below one length-L prefix, and mass (L+1)n−1 on a single leaf in the other first-level branch. Both branches tie in their best common scores. The large bank wins the first L separate levels and the lone leaf wins the rest (ties are harmless).

| depth | common cost | separate cost | ratio |
|---:|---:|---:|---:|
| 7 | 784 | 637 | 16/13 |
| 8 | 1,024 | 828 | 256/207 |
| 9 | 2,592 | 2,076 | 216/173 |
| 10 | 3,200 | 2,555 | 640/511 |

These are finite-depth bundle optima. They do not prove this balanced shape is optimal at every finite depth, extend to arbitrary graphs, or yield integral descent.
