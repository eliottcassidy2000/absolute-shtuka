# Three marked points: the exact arithmetic cost of normalization and transport

## Original source edge

At the reading edition's [#622 Sharp Mordell walkthrough](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4ae1fb1bd74a9d2051bbf787beef58f9a4a78d91/Guides/SharpMordellConjecture.md), the proof of the three-point isomorphism is traced, but its coordinate constructor is cited by statement. In the original [M42001:12–47](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-02/src/P/M42001.lean#L12-L47), `v412643` chooses a function-field generator u with a pole at mark 2 (15–17). It can have a pole at no other mark: two such valuations of the inverse generator would yield the same valuation ring by the uniqueness premise and hence the same center (18–21). At the other two marks the residue/section step produces α and β in the coefficient field (22–27). Their difference is nonzero because a single generator u−α cannot vanish in two distinct places by that same uniqueness (28–30). The actual normalized coordinate is v=(u−α)/(β−α), line 32; its inverse affine relation preserves the generated field and its three local tests are v, v−1, v⁻¹ (33–47). [Lines 49–56](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-02/src/P/M42001.lean#L49-L56) implement the generator-to-generator isomorphism using RatFunc, and [58–82](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-02/src/P/M42001.lean#L58-L82) recover the marked sections by preimage of local rings. Those function-field valuations are trivial on nonzero elements of the coefficient field. The following arithmetic-prime test is new extra data on split rational models, not a restatement of those horizontal valuations.

## Primitive determinant equals the lcm of the three brackets

Choose distinct points A₀,A₁,A∞ in P¹(Q), represented by primitive integer columns vᵢ=(xᵢ,yᵢ). Let Δᵢⱼ=[vᵢ,vⱼ] be the two-by-two determinant, and write Hᵢ=max(|xᵢ|,|yᵢ|). The map to the named triple (0,1,∞) is given by the matrix M with rows
```
Δ₁∞ (−y₀,x₀)
Δ₀₁ (y∞,−x∞).
```
The first row divided by the second gives the unique normalized fractional-linear coordinate, since its values at the three marks are 0,1,∞. Its matrix content is g=gcd(|Δ₁∞|,|Δ₀₁|), because both vector rows before scalar multiplication are primitive. Thus the primitive matrix A=M/g has exact max-entry height max(|Δ₁∞|H₀, |Δ₀₁|H∞)/g. Its determinant up to sign is the product of all three brackets divided by g².

At each prime p, put dᵢⱼ=vₚ(Δᵢⱼ). Primitive vectors agree as projective points modulo pʳ precisely when their bracket is divisible by pʳ: choose a unit coordinate of the first vector and use the bracket to solve for the proportional unit. Therefore these three collision depths satisfy that the two smallest are equal. Every choice of two brackets includes at least one smallest depth. It follows that
```
vₚ(det A) = max(d₀₁,d₀∞,d₁∞);
|det A|   = lcm(|Δ₀₁|,|Δ₀∞|,|Δ₁∞|).
```
In particular the normalization is projectively integral invertible at p exactly when all three marks stay distinct mod p. Its integral elementary divisors over ℤₚ are 1 and pᵉ up to units, where e is the deepest collision. This determinant loses information about height: (t,t+1,∞) gives the primitive matrix with rows (1,−t) and (0,1), whose determinant is one while its height is unbounded.

## Transport between two marked triples: the overlap of named image jets

Let A and B be primitive matrices normalizing two triples to the same ordered standard triple; the actual transport is B⁻¹A. Fix p and set e_A=vₚ(det A), e_B=vₚ(det B). For 1≤r≤e_A, the image of A modulo pʳ is a primitive rank-one direct summand, or **line**: over ℤₚ put A in elementary divisor form diag(1,pᵉ_A), then reduce. Define t as the largest r≤min(e_A,e_B) at which the two image lines agree, with t=0 if no positive r works. Then
```
vₚ(content(adj(B) A)) = t;
valuation of primitive transport determinant = e_A+e_B−2t.
```
Indeed at r≤min(e_A,e_B) the kernel of adj(B) mod pʳ is precisely the image line of B, by the same Smith form (the other diagonal entry of the adjugate is a unit). Thus pʳ divides all entries of adj(B)A iff the image lines agree. Divisibility cannot exceed e_B, since multiplication by B would force A to be nonprimitive. It cannot exceed e_A either, by taking adjugates and using the symmetric argument. This proves both equalities.

Consequently B⁻¹A has a projectively integral invertible matrix over ℤₚ exactly when the depths are equal and the image jets agree through that whole common depth. Over ℤ the criterion is the same simultaneously at every prime; a primitive rational transport matrix then has determinant ±1. Equal local heights without the image marks are not sufficient. At any prime and all prescribed depths a,b, realize every overlap t from 0 to min(a,b) by the normalized matrices diag(pᵃ,1) and [[pᵇ,s],[0,1]], with vₚ(s)=t below the maximum and s=0 at the maximum. They are genuine three-point normalizers by pulling the standard points back by their inverses. For instance identical local determinant pᵉ can give transport of any even determinant depth between 0 and 2e. Even their reductions can agree while inner jets fail.

**Check.** The exact integer replay used 72 primitive projective columns with coordinates in [−7,7], 1,000 pairs of distinct ordered triples, and eight prime checks per pair. A primitive column of A (and of B) generates its image line at every r≤min(e_A,e_B); the determinant of the two columns tests the overlap, independently of computing the transported adjugate matrix. All 8,000 predictions matched. This is a split P¹ integral comparison and archimedean height diagnostic, not a proof of geometric descent over Spec ℤ or of the higher-genus height bounds.
