# MIT release receipt: public proof source versus a recovered definition

I fetched [Sutherland's source manifest and all 14 original tarballs](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html). All fourteen SHA-256 sums match [the posted manifest](https://math.mit.edu/~drew/alpoge-anon-claude/source/tarballs.sha256). I read archive members as data without executing Lean or unpacking arbitrary paths. This is a source inspection, not an independent repeat of the MIT kernel runs.

**What was checked.** The archive contains 100,526 regular-file entries, including 100,481 Lean source entries. The scan also admits README, text, and TeX suffixes; the total matching those suffixes or Lean was 100,481. Across these files there were zero lexical matches for `shtuk|chtouc`, `Fargues.{0,20}Fontaine|FarguesFontaine|Gestalten`, `Stepanov`, or `absolute.{0,12}frobenius|absolutefrob`, all case-insensitive. The archive-entry count is not the same as the 100,327 built or imported modules reported on [the audit index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html).

**What that means.** There is no directly named absolute-shtuka definition in this text scan. It does **not** prove that the source contains no construction doing that job; internal declarations are machine-renamed. For instance the Artin wrapper imports `P.M13623` and delegates to `w920300.v556251.w562178`. The ERH wrapper imports `P.M80051` and delegates to `w920300.w591126.w012975`. The rational abc wrapper imports `P.M51623` and delegates to `w439130.w398142`. An actual reconstruction now has to read concrete types and dependency cones, not just grep for the announcement's vocabulary.

**What MIT reports.** The verifier reports acceptance of the 41 published statements by Lean's kernel and successful comparisons with their published targets. Other checkers reached resource or implementation limits on some targets. The [abc and ERH bridges](https://math.mit.edu/~drew/alpoge-anon-claude/bridges/index.html) separately relate statements; the ERH bridge targets number fields in the universe of the published assertion. Neither the target list nor those two bridges checks the existence or identity of the proposed absolute shtuka. This is materially stronger public evidence for the listed formal theorems than the December 7 statements-only archive, but not the missing definition.

## Replay after downloading the fourteen archives

Run `sha256sum -c tarballs.sha256` in the download directory first. This scanner counts matching archive members rather than resolving imports or trying to interpret terms.

```python
from collections import Counter
from pathlib import Path
import re
import tarfile

checks = {
    "shtuka": rb"shtuk|chtouc",
    "Fargues-Fontaine or Gestalten": rb"Fargues.{0,20}Fontaine|FarguesFontaine|Gestalten",
    "Stepanov": rb"Stepanov",
    "absolute Frobenius": rb"absolute.{0,12}frobenius|absolutefrob",
}
checks = {k: re.compile(v, re.I) for k, v in checks.items()}
count = Counter()
for part in sorted(Path(".").glob("Arithmetic_part*of14.tar.gz")):
    with tarfile.open(part, "r|gz") as archive:
        for member in archive:
            if not member.isfile():
                continue
            count["regular"] += 1
            if not member.name.endswith((".lean", ".md", ".txt", ".tex")):
                continue
            count["text"] += 1
            count["lean"] += member.name.endswith(".lean")
            data = archive.extractfile(member).read()
            for label, regex in checks.items():
                if regex.search(data):
                    count[label] += 1
print(dict(count))
assert (count["regular"], count["text"], count["lean"]) == (100526,100481,100481)
assert all(count[label] == 0 for label in checks)
```
