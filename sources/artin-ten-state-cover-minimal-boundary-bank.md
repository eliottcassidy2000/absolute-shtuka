# A minimal boundary bank for the inherited ten-state clock

This extends the [rank computation at orders 2m−1 and 2m](https://github.com/eliottcassidy2000/math/blob/0006b2358b839c9969e5c99049ae0d4c41b6d6e3/research/artin-ten-state-cover-exact-rigidity-order.md). Keep the same ten base addresses and their m² sheets. Use all the old H_(2m−1) data, but treat the H_(2m) boundary as a bank of individually accessible real scalar reports.

**Exactly 3m additional real reports are necessary and sufficient.** If all old moments are exact, deleting even one inherited site raises the maximum report error in this bank by at least c/m. Conversely, some probability law deletes at least one site with every report error at most C/m. The constants do not depend on m. This is a finite spectral reconstruction and stability result, not an Artin divisor-location argument.

## The bank

Use residue representatives 0≤u,v<m. Off the three collision lines the old bank already has full rank. On (0,v), 0<v<m, append just the physical character (-2m,v−2m). After extracting the sheet Fourier mode, it is the base row (-2,-2) up to the same diagonal unit gauge as all the old rows in this packet. The character lies on the new boundary, not outside it. Appending this base row to the nine rows in the prior certificate gives a nonsingular ten-by-ten matrix. Port permutations transport the construction to the other two collision lines, since the hex norm is the span of the marked frequency triple. Work in conjugate residue pairs: take real and imaginary parts of one such character for each pair. At a self-conjugate nonzero residue the remaining parameter is one real coordinate. Take whichever of the real and imaginary parts has the larger absolute slope on its unit direction (the choice only uses the published addresses). Thus these lines use exactly 3(m−1) real reports.

At the zero residue append cosine at (2m,0), cosine at (0,2m), and sine at (m,−m). Together with the constant and the cosine/sine pairs at (m,0),(0,m),(m,m) these make a nonsingular real matrix. There are three new real reports here. Fewer reports cannot suffice: the old affine kernel has real dimension 3m and passes through an interior point of the probability simplex.

## Exact certificates

Use the fixed-point trig, addresses and determinant function from the linked rank computation. The function determinant returns the squared modulus before dividing by Q^20. Append the following after its definition. Both squared moduli exceed 10^6, well beyond the inherited row-replacement perturbation bound. All physical sheet gauges are unitary and do not affect the singular-value bounds.

```js
const seam = [[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0],
              [0,1],[1,0],[1,1],[-2,-2]];
const boundary = [[2,0,0],[0,2,0],[1,-1,1]];
const zero = [[0,0,0], ...[[1,0],[0,1],[1,1]].flatMap(
  ([i,j]) => [[i,j,0],[i,j,1]]), ...boundary];
const ds=determinant(seam.map(([i,j])=>P.map(([x,y])=>trig(BigInt(i)*x+BigInt(j)*y))));
const dz=determinant(zero.map(([i,j,t])=>P.map(([x,y])=>[trig(BigInt(i)*x+BigInt(j)*y)[t],0n])));
if (ds<=10n**6n*Q**20n || dz<=10n**6n*Q**20n) throw Error("missing rank");
```

## Sharp scale for deleting a physical address

Suppose the old moments agree exactly. Let δ be the maximum error in the added scalar reports. Every nonzero sheet Fourier amplitude is on one of the three lines, and each packet error is bounded in norm by C₀δ using the preceding fixed inverses. For a midpoint residue the larger real component loses at most a factor √2. The zero packet obeys the same bound. Inverse Fourier transform, normalized by m², therefore bounds each site's mass error by C₁δ/m. Since each original site has mass at least min(w_j)/m², reaching zero requires δ≥c/m.

For the reverse bound, use one collision line and all its non-self-conjugate frequency pairs. Its base kernel is a fixed complex line in unit gauges, so choose a unit generator and a base site where its component is nonzero. In each pair choose conjugate coefficients of modulus one, with phase aligned so that both contributions at one common physical sheet of that base site are negative and real. This defines a real mass perturbation by Fourier inversion, with all old moments and total mass unchanged. Its largest per-site perturbation is O(1/m), and its negative value at the aligned site has magnitude Ω(1/m) because m−O(1) terms add there. Every new report is O(1), since it sees only its own packet. Scale in that direction to the first zero. The scale is O(1/m), all masses stay nonnegative, and every new report differs by O(1/m). Small covers m=1,2 can use any nonzero old kernel direction with constants enlarged. No statement here drops the premise that the old moments are exact.

## What the seams preserve

This is the marked-matrix-halves principle in a Fourier chart: the two-dimensional sheet does not require another two-dimensional scan. Only the three loci where two marked port residues coincide retain unread information, plus their common intersection, which has its own three real directions. The old read and the added boundary meet in the same physical sheet frame; rotating each local witness independently would invalidate the deletion bound.
