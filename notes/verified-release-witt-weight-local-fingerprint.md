# A local Witt-weight fingerprint from the verified release

[The MIT audit](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) reports that Lean accepted proofs of all 41 published statements using its three standard axioms. [The separate bridges](https://math.mit.edu/~drew/alpoge-anon-claude/bridges/index.html) connect rational abc and the stated universe of number-field ERH to Formal Conjectures. That evidence does not include a definition of absolute shtuki. I fetched the 14 [source archives](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), verified every checksum, and scanned all 100,481 archived Lean files: no lexical hits for `shtuk`, `prismatic`, or `habiro`; 968 files contain `frobenius`. Opaque names mean lexical absence does not rule out an unnamed construction. This is a source-file count, not the audit's build-module count.

## Concrete source anchors

Under `Arithmetic/<project>/src/P/`, the following files are byte-identical in project-10, project-11, and project-13:

- `M36453.lean`, SHA-256 `f919ed157566e6b7ba513ab51d60a5c5489542567c19918aabfd01e8078c74b0`: lines 11–47 define the Witt-coordinate variables and normalized weights p^(j+1−d).
- `M58801.lean`, SHA-256 `d8f81b10bd4a27eab035d84a0e89823bf6a5e4e9deeaa4fa2dcc7c1c7d6a2af0`: lines 14–57 define Frobenius-powered depth transitions, a bottom-digit lift, and their filtered compatibility.

Verified import paths from wrapper imports:
```
Rational abc: M51623 → M95433 → M86123 → M99057 → M58801
Effective Roth: M45653 → M00090 → M57823 → M10971 → M27913 → M58801
Number-field abc: M30189 → M14770 → M38138 → M56484 → M58801
```
These are import paths, not kernel proof-term dependency certificates. In the separate zeros project, Artin's import graph reaches M00089, where an invertible Witt matrix reduces to one with independent rows; that is a different module, not evidence of one shared global construction.

## Why the weight is forced

Grade both inputs to p-typical Witt addition by assigning weight u_j to digit j, require the jth sum S_j to be homogeneous of weight u_j, and set u_(d−1)=1 for length d. Then u_j=p^(j+1−d) is necessary and sufficient.

For necessity, put all higher input coordinates equal to zero in ghost identity j. Differentiate in Y_0, then set Y_0=0. At that point S_i=0 for i>0, so the intermediate terms, which have powers p^(j−i)>1, have zero derivative. The first term contributes p^j X_0^(p^j−1) and the last contributes p^j ∂S_j/∂Y_0; the input ghost sum has zero derivative. Hence S_j contains −X_0^(p^j−1)Y_0 over Z, and the coefficient remains nonzero mod p. It forces u_j=p^j u_0. For sufficiency, with weights p^i all summands of ghost polynomial j have degree p^j. The ghost recursion gives that degree for S_j over Q and, by integrality, over Z. Renormalize the top weight to one.

The depth transition from e to d on coordinate-polynomial rings sends X_(e,j) to X_(d,j)^(p^(d−e)). This preserves the normalized weight and composes by multiplication of exponents; e=1 recovers the observed bottom-digit lift. Ordinary truncation on Witt points is a different arrow: on shared digits its bare pullback rescales the normalized degrees by p^(e−d).

A reconstruction must explain this typed local operation. It does not yet explain inter-prime gluing, the real place, or the relation to [fixed-p prismatic F-crystals](https://arxiv.org/abs/2106.14735). The next audit is declaration-level dependence: identify precisely where abc and Roth use these transition lemmas and whether the separate zeros proofs require the same construction.