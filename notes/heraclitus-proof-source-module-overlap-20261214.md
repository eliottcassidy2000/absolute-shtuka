# Dependency audit: where the released proof modules really meet

**Scope:** source-level import reachability and byte identity, not kernel term-dependency reachability and not a clean-room rebuild. The inputs are the fourteen verified [MIT release archives](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), with the [lexical audit](heraclitus-mit-source-keyword-receipt-20261214.md) as the starting point. We could trace all generated `P.*` imports in these six closures. External Mathlib imports are not counted as shared generated files.

| Target | Project | Reachable local modules |
|---|---|---:|
| Rational abc | project-11 | 2,511 |
| Number-field abc | project-13 | 3,173 |
| Vojta | project-06 | 5,087 |
| Artin holomorphy | project-zeros | 6,392 |
| Dedekind-zeta ERH | project-zeros | 3,707 |
| Dedekind quotient | project-zeros | 6,402 |

Pairwise intersections of the *sets of distinct SHA-256 hashes of reachable generated P.* source files*:

| | Rational abc | Field abc | Vojta | Artin | ERH | Dedekind quotient |
|---|---:|---:|---:|---:|---:|---:|
| Rational abc | | 2001 | 2086 | 66 | 65 | 66 |
| Field abc | | | 2169 | 66 | 65 | 66 |
| Vojta | | | | 66 | 65 | 66 |
| Artin | | | | | 3669 | 6355 |
| ERH | | | | | | 3669 |

The same calculation sees two substantial shared import clusters and a much smaller literal bridge between them. Counts alone do not identify a common proof engine. Different files can implement the same construction and imported files can be unused in the final term.

## Three concrete edges in the reconstruction graph

- **Rational abc and Vojta:** the exact same `P.M51623` occurs in both closures. The [rational abc](https://math.mit.edu/~drew/alpoge-anon-claude/project-11/index.html#AbcInequalityRationalsProved) target is the first projection of the joint theorem `w873140.v942309` via `w439130.w398142`. This verified sharing is stronger than matching a namespace string, but it does not show that the final Vojta proof term uses that projection.
- **Rational and field abc and Vojta:** all three include the exact `P.M71087` source, defining the integer radical by a product over prime divisors and a number-field logarithmic radical used with absolute height and discriminant cost. Thus these initial height registers really are shared, without needing to infer a geometric definition from them.
- **Artin and Dedekind quotient:** the [Artin target](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html#ArtinHolomorphyProved) enters `P.M13623`, and the [quotient target](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html#DedekindConjectureProvedC) enters `P.M72031`, which imports it and passes an Artin-side declaration to the quotient constructor. The [ERH entry](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html#ExtendedRiemannHypothesisProvedB) instead enters `P.M80051`; `P.M33739` in its closure constructs an entire function from a completed factor and another arithmetic factor by division at a removable zero, then transports a zero-location statement. Those are distinct proof-side constraints that a proposed common construction would need to explain.

## Reproduce the count

After downloading and verifying the archives according to the receipt, use the scanner below. No proof code is executed, and external modules are not silently looked up from a local checkout.

```python
import hashlib
from pathlib import Path
import re
import tarfile

mods = {}
for part in Path(".").glob("Arithmetic_part*of14.tar.gz"):
    with tarfile.open(part, "r|gz") as archive:
        for member in archive:
            name = re.fullmatch(r"Arithmetic/([^/]+)/src/(.*)\.lean", member.name)
            if not member.isfile() or name is None:
                continue
            data = archive.extractfile(member).read()
            imports = re.findall(rb"^\s*(?:public\s+)?import\s+([^\n\r]+)", data, re.M)
            imports = tuple(token.decode() for line in imports
                            for token in line.split(b"--")[0].split()
                            if re.fullmatch(rb"[\w.]+", token))
            mods[name[1], name[2].replace("/", ".")] = (
                hashlib.sha256(data).hexdigest(), imports,
            )

targets = [
    ("project-11", "AbcInequalityRationalsProved"),
    ("project-13", "AbcInequalityFieldsProved"),
    ("project-06", "VojtaConjectureProved"),
    ("project-zeros", "ArtinHolomorphyProved"),
    ("project-zeros", "ExtendedRiemannHypothesisProvedB"),
    ("project-zeros", "DedekindConjectureProvedC"),
]
rows = []
for project, entry in targets:
    pending = ["Statements." + entry]
    visited, outside = set(), set()
    while pending:
        x = pending.pop()
        if x in visited:
            continue
        if (project, x) not in mods:
            outside.add(x)
            continue
        visited.add(x)
        pending.extend(mods[project, x][1])
    assert not any(x.startswith("P.") for x in outside)
    print(project, entry, len(visited))
    rows.append({mods[project, x][0] for x in visited if x.startswith("P.")})
for i, row in enumerate(rows):
    print([len(row & second) for second in rows[i+1:]])
```

**Next proof test:** identify the actual generating lemmas outside the wrappers, and test a candidate realization against their operations (height/radical comparison on the arithmetic side, local-factor normalization and zero transport on the analytic side). Calling the shared 65–66 imported files an absolute-shtuka engine would be premature.
