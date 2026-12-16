# Project 07: one Smith ledger for the conjugate frame and the shift

Combine the [original slope substitution](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M00797.lean#L13-L37) and [normalizing shifts](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L65-L95). This extends the [translation-only operator spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e92cedf4fa37b71321894c4214ca68a0cbc3c4f5/sources/project07-translation-full-smith-spectrum.md) and [slope-only jet ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f2d61fba3606231550c51a2851ad48c725116b7/sources/project07-conjugate-frame-exact-jet-smith-and-integrality.md). The two separate lists do not determine the combined list.

At a DVR with integral slopes a,b and s=v(δ)≥0 for δ=a−b≠0, set U=x−ay+β, V=x−by+β′ and η=β′−β. Homogenize with Z and use u=x−ay and W=V−U. The actual degree-one matrix, or its transpose according to convention, is
```
1   0   β
0   δ   η
0   0   1
```
with v(0)=∞. Define
```
A = min(0, v(β), v(η))
B = min(0, v(η), s+v(β)).
```
The degree-one ordered Smith exponents are A, B−A, s−B. Indeed A is the minimum valuation of entries, B the minimum of the two-minors (the possible nonzero values are units, δ, η and ±δβ), and s is the determinant valuation. On all affine polynomials of total degree ≤D, the exponents with multiplicities are precisely iA+j(B−A)+k(s−B) for all nonnegative i+j+k=D. Homogeneous degree D in u,y,Z is the exact integral model for that affine lattice. Taking symmetric powers of both unimodular changes stays unimodular; the symmetric power of the diagonal gives the displayed list, with no factorial divisions.

**The seam can alter the inverse bill even when the forward bill is fixed.** For s,d>0 and v(β)=v(β′)=−d, take either β′=β or v(β′−β)=−d. In the first case the spectrum is (−d,min(s,d),max(s,d)); in the second it is (−d,0,s+d). Both have identical separate slope and shift spectra and identical forward degree-D denominator Dd. But the inverse degree-D denominator is D max(s,d) versus D(s+d). This is a concrete missing comparison bit: whether the two pole residues agree at the common leading scale. Intermediate valuations of η give exact intermediate spectra via B. This is an operator-lattice result in one local chart; a fixed marked polynomial can attain a smaller bill, and global shtuka descent does not follow.
