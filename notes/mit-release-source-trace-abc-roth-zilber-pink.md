# First source trace: what the MIT release does and does not expose

**Snapshot:** the 14 proof tarballs that Andrew Sutherland's [MIT audit](https://math.mit.edu/~drew/alpoge-anon-claude/) identifies as received on 12 December 2026. I downloaded the [source](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), verified every archive against the [published SHA-256 manifest](https://math.mit.edu/~drew/alpoge-anon-claude/source/tarballs.sha256), and scanned 100,481 regular .lean archive entries as text. I did not run the released Lean code or its kernels. The MIT audit reports kernel acceptance and comparison with the 41 published statements; several other checkers hit limits on some statements. An accepted statement does not settle its intended meaning, and the list does not contain an absolute-shtuka target.

A literal case-insensitive scan for shtuk-, shtuc-, chtou-, Fargues, and prismatic found no occurrences in these proof-source entries. Word searches cannot rule out obfuscated or implicit structure. Positive evidence is more useful: the archive does expose a local coefficient-ring construction using Mathlib's Fontaine theta map, in a source module imported by both Zilber–Pink targets.

## Rational abc, Roth, and Subspace

In [project 11](https://math.mit.edu/~drew/alpoge-anon-claude/project-11/index.html), the visible wrappers in shard 11 have direct anchors in the generated code. They use definitional-equality checks written as reflexivity and supply actual internal theorem terms:

| Published target | Internal theorem term | Entry module in the imports | Project-only import closure |
| --- | --- | --- | ---: |
| Rational abc | `w439130.w398142` | `P.M51623` | 2,511 |
| Effective Roth | `w403962.w926509.w958262` | `P.M45653` | 2,564 |
| Effective Subspace | `w403962.w560503.w268253` | `P.M50883` | 2,716 |

The three closures share **2,509 project modules**, excluding Mathlib. This is a syntactic import calculation, not a proof-term dependency calculation or evidence of one central geometric object. The next cuts are concrete. In shard 10, `P.M51623` obtains rational abc as the first projection of the paired assertion `w439130.w873140.v942309`; `P.M45653` gives the explicit threshold function `w943374` and takes its inequality from `w978737` in its single direct import `P.M00090`. The Subspace wrapper separately matches nine definitions, including finite and infinite norms, relative logarithmic height, and frame and bound data. Trace these declarations by qualified symbol, not by co-occurrence in the imported module set.

## Positive local interface in the Zilber–Pink project

In [project Zilber–Pink](https://math.mit.edu/~drew/alpoge-anon-claude/project-zilber-pink/index.html), shard 14, module `P.M93564`, theorem `w581521.w245920.U.w665400` uses the following data:

* a prime p, a perfect field k of characteristic p, and a p-adically complete commutative ring A;
* a surjective ring map r:A→k whose kernel is (p);
* the induced map k→A/p, lifted through the perfection, and then mapped through Witt vectors and Fontaine's theta.

It proves the existence of a **surjective** ring homomorphism θ:W(k)→A whose reduction along r equals the zeroth Witt coefficient. The proof uses completeness after checking surjectivity modulo p with Teichmüller representatives. Other declarations in the same module control valuation and coefficient reduction and construct a complete fraction field of W(k). This is a concrete local bridge, but it does not specify a global arithmetic base or a Frobenius modification between different primes.

The source-level import routes to that module are:
```
Statements.ZilberPinkConjectureProvedC
 -> P.M08372 -> P.M43514 -> P.M50220 -> P.M72674
 -> P.M42565 -> P.M90950 -> P.M62999 -> P.M93564
Statements.ZilberPinkHeightsProvedC
 -> P.M90928 -> P.M82579 -> P.M72674
 -> P.M42565 -> P.M90950 -> P.M62999 -> P.M93564
```
These routes certify source reachability only; showing a particular target proof term depends on `w665400` would require following declarations or inspecting the exported proof environment. In particular, they do not justify transplanting that local lemma into rational abc or Roth.

## Reproducibility

Selected SHA-256 values from the MIT manifest:
```
2806b4b5ab3f7917e134ec6f0e3a9e38f3cd87bc96474a455afed7efe46a40bc  Arithmetic_part10of14.tar.gz
d2cef27a4339fd50c92153af5da89cd0a80a2a4b7ee61324eca3b7dd3fbc1d62  Arithmetic_part11of14.tar.gz
9b63fb31bda2ae4f7b75dc930bd2264aeda842e34a2d6317429a74ce0baec8d8  Arithmetic_part14of14.tar.gz
```

From a directory with all 14 tarballs, run `sha256sum -c tarballs.sha256` and then the following read-only audit. It neither extracts pathnames to disk nor evaluates Lean files.

```python
from pathlib import Path
import re, tarfile

targets = ["project-11", "project-zilber-pink"]
mods = {p: {} for p in targets}
count = 0
hits = []
for f in sorted(Path('.').glob('Arithmetic_part*of14.tar.gz')):
    with tarfile.open(f, 'r|gz') as tf:
        for member in tf:
            if not member.isfile() or not member.name.endswith('.lean'):
                continue
            count += 1
            data = tf.extractfile(member).read()
            if re.search(rb'shtu[ck]|chtou|fargues|prismatic', data, re.I):
                hits.append(member.name)
            for p in targets:
                marker = '/' + p + '/src/'
                if marker in member.name:
                    key = member.name.split(marker,1)[1][:-5].replace('/','.')
                    mods[p][key] = data.decode()
def imports(b):
    for line in re.findall(r'^\s*(?:public\s+)?(?:meta\s+)?import\s+([^\n]+)', b, re.M):
        yield from line.split('--',1)[0].split()
def closure(root, project):
    seen = {root}
    q = [(root,)]
    for a in q:
        for dep in imports(project[a[-1]]):
            if dep in project and dep not in seen:
                seen.add(dep)
                q.append((*a, dep))
    return seen,q
abc = ["Statements." + s + "Proved" for s in
       ["AbcInequalityRationals","EffectiveRoth","EffectiveSubspace"]]
closures = [closure(r,mods["project-11"])[0] for r in abc]
assert (count,hits) == (100481,[])
assert list(map(len,closures)) == [2511,2564,2716]
assert len(set.intersection(*closures)) == 2509
for s in ["ZilberPinkConjecture","ZilberPinkHeights"]:
    q=closure("Statements."+s+"ProvedC",mods["project-zilber-pink"])[1]
    print(next(a for a in q if a[-1]=="P.M93564"))
```
