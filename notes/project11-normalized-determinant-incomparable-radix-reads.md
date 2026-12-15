# Incomparable terminal coefficients in a normalized 3×3 determinant

This is a **normalized local model**, not an assertion about the image of the preceding Lean determinant `w542307`. The released [terminal operation](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M82888.lean), `w612176`, computes a last nonzero derivative of a nonzero top-absent polynomial. The [radix coefficient calculation](https://github.com/eliottcassidy2000/math/blob/20f21c8f7ab4291335c4eaf87aa7fdd415b9de52/research/project11-witt-elimination-radix-leading-witness.md) identifies its extracted coefficient and factorial. The [terminal-shell example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9f2dab98f3b8092aa2cbca22af1f2ea0d19768db/sources/project11-terminal-elimination-leading-residue-shell.md) separates shortening orders. The following asks how many **scalar reads** are needed to track both possible outputs at once.

Let K=F_q have characteristic p. Use bottom variables x,y in independent marked blocks of the same positive depth t and put 1≤s<p. Consider

```
[  1    0   x^s ]
[  0    1   y^s ]
[ -a   -b    1  ]
```

The named pivot minor and all diagonal entries are 1, and the determinant has constant coefficient 1. Replacement changes only the two marked entries a,b. The determinant is 1+a x^s+b y^s, with incomparable nonconstant marked addresses (s,0),(0,s). The two terminal witness reads, with those addresses prescribed, return s! a and s! b, each at derivative cost s/p^t. For nonzero a,b these are both genuine possible leading witnesses in the two block orders; zero is permitted in the marked packet model and records disappearance rather than a nonzero witness. Grouping the two into an unmarked sum forgets which one survives a given shortening. No normalization imposed above forces the coefficients to agree or makes the pair one-dimensional.

## Exact prices for the marked coefficient pair

- **Clean:** two field scalars. A single scalar has only q outputs for q² marked pairs. If the desired branch has already been named before the query, exactly one scalar is enough. If the branch may be chosen after the report, the report must encode both scalars.
- **One arbitrary wrong reply, q≥3:** four scalar reads are necessary even adaptively. With only three, choose two coefficient pairs with the same exact first reply. Produce the second reply from one and the third from the other, using the actual forms on that transcript. Each pair explains it with at most one lie. For sufficiency, query a,b,a+b,a+λb, where λ is neither 0 nor 1. Their four projective covectors are distinct, so any nonzero difference vanishes in at most one position.
- **One arbitrary wrong reply, q=2:** five are necessary even adaptively. A fixed-length n-query binary tree has n+1 distinct response transcripts per input that use at most one lie, indexed by the first changed reply or by no lie. Thus 4(n+1)≤2^n, which rules out n=4. The reads a,a,b,b,a+b have distance three and realize n=5. A variable-length algorithm with worst-case n can be padded.

A partial calibration that restricts the two coefficients to a known affine line is a real exception: a covector nonzero on its direction gives one clean scalar for the full pair. More generally on an affine subspace, the clean budget is the rank of the marked-output map on its direction space, not the number of present address names. The coefficient pair stays unknown if the calibration records only the normalized pivot minor. A polynomial-valued report such as a+Zb can keep both in one object, but its two independent scalar coefficients still have to be read.

This isolates what must be checked on the **actual prime-dependent determinant**: compute the rank of its replacement directions after projecting to the two leading shells, before claiming that one calibration suffices. Neither the local example nor the [exact quotient-coordinate branch read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0b6ba729030ebfe6ecb87417e2e84a6bc9bec501/notes/project11-actual-quotient-global-two-read-optimum-and-separation.md) identifies that derivative of the determinant. Compare the [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) and the [finite jointness crosswalk](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md).
