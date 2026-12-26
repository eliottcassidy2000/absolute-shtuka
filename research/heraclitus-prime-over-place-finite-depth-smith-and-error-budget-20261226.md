# Prime-over-place: exact finite-depth register, Smith profile and diagonal error budget

2026-12-26. Independent reconstruction of M82773 three source edges, not a standalone Lean verification or global shtuka claim.

## Source crosswalk (actual source bodies read)
Original [M82773 at 0cb509c](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L1298-L1473); reading edition [PlacesValuationsAndZeroDensity at ebfb783](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PlacesValuationsAndZeroDensity.lean#L1305-L1480).
- w447767 (= prime_over_place_liesOver), original L1298–1372, edition L1305–1379: for a given normalized extension place w above v with positive ramification e, first embed the base place ring in the extension place ring via w689151. Every element of the integral closure S maps into the extension place ring because it is integral over the base ring hence over the larger integrally closed valuation ring. Contract the maximal ideal via that map. It is prime and nonzero (the named base uniformizer witnesses this), its further contraction is the base maximal ideal, and localization at this height-one prime equals the extension valuation ring: denominators outside the contracted prime have valuation 1, giving inclusion; both are nontrivial DVR valuation subrings, hence equality via the cited lemma. Surjective normalization then gives equality of valuation maps via w748488. No residue-field size or Frobenius needed.
- w688545 (= ramification_eq_of_prime_over), original L1374–1390, edition L1381–1397: the converse uses the height-one prime of the base DVR and valuation_liesOver to identify positive e with the ideal ramification index, then takes the additive orders.
- w754989 (= residue_degree_of_prime_over), original L1392–1473, edition L1399–1480: S/P maps to the residue field of w. Injection is a field-hom fact; surjectivity uses fraction representation with denominator outside P. Its map from base residue field is compatible with any psi commuting with reduction. Finite rank of this map is precisely inertiaDeg'. This is a field comparison, not a comparison at arbitrary thickened levels.

## Finite-depth consequence

Let R be the base DVR with maximal ideal m, S the integral closure in a finite separable extension, P one of the height-one primes over m. Assume the usual finite-extension hypotheses as in the source, with e,f its ramification and residue degrees. Write M_r=S/P^r (r>=1); localization at P is harmless for this quotient. The source's normalized order scale gives for a in R: ord_P(a)=e ord_m(a). Hence
P^r cap R = m^D,   D=ceil(r/e).
The base image in M_r is exactly R/m^D. In particular the **first** depth sufficient to read d base digits is e(d-1)+1, not ed. At every level j>=0,
m^j M_r = P^{min(ej,r)}/P^r,
inside the local quotient, since the base uniformizer generates P^e up to a unit. Its successive m-adic layer is a vector space over R/m of dimension f·min(e,max(0,r-ej)). The additive filtration by powers of P has each one-step factor a vector space of dimension f, by residue comparison above. Over a DVR the exact Smith profile of a finite length module is determined by these layer dimensions. Put r=ae+b, 0<=b<e. Then
M_r ≅ (R/m^{a+1})^{fb} ⊕ (R/m^a)^{f(e-b)}
as R-modules, omitting zero length summands. The image of 1 generates a cyclic module of maximal length D; it splits off as an R-module: in a Smith chart at least one summand of length D must have unit coordinate of 1 (otherwise its order would be shorter), and the corresponding coordinate projection times a unit inverse gives a retraction. No claim of an algebra retraction.

For distinct branches P_i, depths r_i>=1, let D_i=ceil(r_i/e_i) and D=max D_i. CRT gives the full quotient product, and the diagonal base image is exactly R/m^D. Product tuple membership is equivalent to (i) each marked coordinate is in its individual base image, (ii) the recovered residues in R/m^{D_i} agree after reduction modulo m^{min(D_i,D_j)}. It is enough to compare everyone with one deepest branch. If finite residue size q, image cardinality q^D, ambient cardinality q^{sum f_i r_i}, so the exact logarithmic loss of using arbitrary independent thickened data as common base data is sum f_i r_i-D in base q. This is a concrete gluing obstruction and information measure, not the source's global entropy axiom.

## Precision and error budget

When the base input ranges over R/m^D (represented consistently in every branch), two distinct inputs with ord_m difference j<D differ in precisely those marked coordinates with D_i>j. Minimal Hamming distance is therefore the number of branches attaining D; attain it by difference pi^{D-1}. Guaranteed correction of t arbitrary whole-coordinate errors and s erasures is possible iff at least 2t+s+1 branches attain D. (The sufficiency is unique nearest codeword; necessity follows by splitting a minimal differing coordinate set between two candidates, erasing at most s.) Thus to read d base digits robustly one must choose at least 2t+s+1 different branches with r_i>=e_i(d-1)+1, and can trim to those depths. With cost in residue-digits f_i r_i the sharp minimal cost is the sum of the 2t+s+1 smallest f_i[e_i(d-1)+1], when enough branches exist. Lower-depth branches cannot distinguish the deepest digit even if their combined ambient dimension is huge. This differs from total-degree calibration in [our earlier joint budget](https://github.com/eliottcassidy2000/absolute-shtuka/commit/7b9109beb4c2458dfc3d75eda4cb7fa893bc8f22), which constrains e_i f_i but does not establish this named error threshold.

Example: abstract branch data (e,f,r)=(3,1,7),(1,2,3),(2,1,4). Individual D=(3,3,2), Smith profiles (3,2,2),(3,3),(2,2), ambient length 17 and diagonal length3, loss14. Distance2 detects one error but cannot correct one arbitrary erroneous coordinate; extend the third branch to depth5 for distance3.

Exact arithmetic replay of layer formula and first-depth threshold:
```python
for e in range(1,9):
  for f in range(1,6):
    for r in range(1,25):
      a,b=divmod(r,e)
      D=(r+e-1)//e
      xs=[a+1]*(f*b)+[a]*(f*(e-b))
      assert max(xs)==D and sum(xs)==f*r
      for j in range(25):
        assert sum(x>j for x in xs)==f*min(e,max(0,r-e*j))
      assert e*(D-1)<r<=e*D
```
This verifies numerical consequences for 960 profiles, not the Lean theorem or arbitrary prescribed branch existence.

Next source edge w160785 = sum_ramification_inertia_eq_finrank3 (original L1475+, edition L1482+) collects all places and proves sum e f=degree. Need verify its actual body and how its degree identity interacts with the finite-depth register; in particular, a common upper-depth design is distinct from robust named transport.
