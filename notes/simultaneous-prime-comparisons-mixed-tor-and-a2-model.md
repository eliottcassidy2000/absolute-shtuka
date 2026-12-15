# Two integral comparisons miss a mixed Tor direction

This sharpens the [same-hidden-kernel seam test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a037df7a60d84273a3b39decc928649c3a2422a6/sources/project11-divided-seam-visible-coupling-intersection.md) in a tensor model built from the actual [paired A2 local Milnor lattices](https://github.com/eliottcassidy2000/math/blob/16cb5746037445da0d4cbf00e57b27794dddb112/research/eight-plane-a2-two-involutions-integral-comparison.md). It is an exact integral gluing statement, not a declaration that this tensor is the Lean source's arithmetic object.

Let E⊂L and F⊂M be marked full-rank sublattices of finite free modules over a DVR R, and put U=L/E, V=M/F. Keep one fixed tensor frame. The joint report is J=(L⊗M)/(E⊗F). Its two coarser reports are X=U⊗M and Y=L⊗V, with common overlap Z=U⊗V. There is a natural exact sequence

    0 → Tor₁ᴿ(U,V) → J → X ×_Z Y → 0.

For the kernel, the elements killed in both reports are (E⊗M)∩(L⊗F) modulo E⊗F, inside L⊗M. Apply U⊗− to 0→F→M→V→0; since M is free, Tor₁ᴿ(U,V) is exactly the kernel of U⊗F→U⊗M. Lifting that kernel in L⊗F gives the asserted intersection quotient. For surjectivity of the map to the fiber product, lift X to z₁∈L⊗M. The difference between the desired Y and the image of z₁ maps to zero in Z; hence by right exactness it comes from E⊗V. Lift that correction to E⊗M, preserving X.

On a pair of matched Smith axes with prices a,b, J has a coordinate R/π^(a+b); the two separate reports recover R/π^max(a,b) and miss R/π^min(a,b), embedded by multiplication by π^max(a,b). This is sharp precision on every pair, with no loss if either price is zero. Thus the joint determinant or total loss a+b is not the same as what the two reductions expose. The A2 example has a=b=1 on the mixed axis: each side sees one bit, the full axis has order four, and the invisible element is its order-two double. This agrees with the explicit Smith diagonal (1,2,2,4) while also explaining which residual quotient carries the missed bit. Over ℤ the same identity holds and decomposes over common local primes.

A natural next source test is to identify literal named image sublattices on both sides of a released divided-seam declaration, so that its kernel can be tested for this Tor mechanism rather than inferred from a coincident index or a rational trace. A proof of source realization, and any height estimate on the same global mark, are not supplied here.
