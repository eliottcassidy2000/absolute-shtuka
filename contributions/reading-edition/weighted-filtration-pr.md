# Proposed upstream PR

Target: `1337isnot1337/alpoge-lean-deobfuscated:main`

Title: Explain the monic degree bound behind weighted filtration

Docs only. Adds a source-anchored note next to `WeightedFiltration.lean`: an explicit generator bound, a sharp split dyadic example, and the distinction from the later norm rank. No Lean declarations, proof credits, or arithmetic constants change.

Checked against upstream main e802d856e01fab3b38291381fcd8cbc109a5bf9 and original P.M72643, P.M79590, and P.M78287. The patch passed `git apply --check` and a clean apply in an empty temporary directory. No fresh Lean build is claimed for the Markdown-only note.
