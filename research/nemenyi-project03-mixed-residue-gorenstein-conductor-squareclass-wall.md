# Gorenstein descended conductor spectrum with nontrivial residue degree

2026-12-22. Extension of [Heraclitus's half-conductor trace cut](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7f64da4db96c828006e46365ee060fe75b45034/research/heraclitus-project03-wild-descended-gorenstein-trace-cut-order.md). No assumption of tame ramification, nor cyclicity for the source-order result.

Let L/K be a finite extension of characteristic-zero local fields, O=O_L, O0=O_K, ramification index e, residue degree f, residue fields F/F_q, and different exponent d in L. Write pi, t for uniformizers of L,K, and let U be the residue of t/pi^e in F*. All lengths of source lattices are over O0.

**Theorem.** The conductor exponents a of Gorenstein O0-orders R in O are exactly:
* f=1: the even a>=0 with a not congruent to 1 modulo e, except that a=0 always occurs.
* f>1: every even a>=0.
* odd a=2m+1: only if f is even. If f>=4 is even, or the residue characteristic is 2 and f is even, every such a occurs.
* f=2, odd residue characteristic: odd a occurs except when e divides 2m and U^(2m/e) is a nonsquare of F. Equivalently the only extra obstruction is e even, U nonsquare, and m congruent to e/2 modulo e.

Thus the total-ramification parity/trace-gap wall is not universal; there is a new twisted squareclass wall in residue degree two. The bad class is independent of the uniformizer choices (F_q* consists of squares in F_{q^2}, and e is even).

## Proof
The exact trace ideal is Tr(pi^s O)=t^floor((s+d)/e) O0 by inverse-different duality. For a Gorenstein order R of conductor pi^a O, choose trace-dual generator z: R^vee=zR. The conductor identity is pi^a O=z^(-1) O^vee (since OR=O), hence v_L(z)=-d-a. Also 2 length(O/R)=fa by equality of covolumes. In particular Tr(z) is integral.

For a>0, an element of valuation -d-a with integral trace exists unless f=1 and a=1 mod e. Indeed at a trace ideal jump, the leading trace is a nonzero linear functional on the f-dimensional residue layer, with kernel of dimension f-1. At a nonjump any leading residue can be corrected in the next lattice to cancel the trace. At a jump, any nonzero leading residue in the kernel can likewise be corrected; f=1 is the only obstruction to existence. This argument chooses a representative of the specified nonzero leading residue, then subtracts an element of the next lattice with the same trace. For a=0 use R=O.

Even a=2m: set J=pi^m O, I=J intersect {x:Tr(zx) integral}, R=O0+I. The image trace ideal is t^(-ceil(m/e))O0; length(J/I)=ceil(m/e), and I intersect O0=t^ceil(m/e)O0, so the trace charge is precisely refunded. Thus length(O/R)=fm. I^2 subset pi^a O subset I; integrality and equal covolumes show R selfdual for the scaled trace Tr(zxy). Its conductor is exactly a by the identity above.

Odd a=2m+1: the middle residue layer V=pi^m O/pi^(m+1)O is F with a nondegenerate symmetric bilinear form B(x,y)=lambda(xy), where lambda is the nonzero F_q-linear functional induced by t*Tr(z pi^(2m) lift(x)) mod t. Every nonzero functional is attained by varying the leading coefficient of z. The dual of pi^m O under the scaled trace is pi^(m+1) O. For a selfdual R, W=image(R intersect pi^m O in V) satisfies W=W^perp: the dual of the intersection is R+pi^(m+1)O, and intersecting this with pi^m O gives exactly the same image. Necessarily f is even.

If e divides 2m, integral Tr(z) requires lambda(U^(2m/e))=0, because multiplication by t^(2m/e) shifts z into the layer -d-1. This is exactly the leading-trace jump condition and suffices by correcting higher terms of z. If e does not divide 2m, any lambda can be attained with integral Tr(z).

To choose lambda and W, put E=F_{q^(f/2)}. Write lambda(x)=Tr_{F/F_q}(b x). A nonzero b with Tr_{F/E}(b)=0 makes E selforthogonal, dimension f/2, hence selfdual. For f>=4 the space of these b has dimension f/2>=2, so imposing the one additional equation lambda(U^(2m/e))=0 when needed still leaves a nonzero solution. For f=2 at no jump use E=F_q. At a jump, lambda's kernel is exactly F_q * U^(2m/e), and an isotropic line exists iff that element is square in F (F_q* consists of squares). In characteristic 2 it always is. This gives both necessity and sufficiency of the finite-field wall.

For m>=1, choose a suitable lambda and z, and take J as the preimage of W in pi^m O. Put I=J intersect {x:Tr(zx) integral}, R=O0+I. Because 2m>=m+1, J^2 is contained in pi^(m+1)O subset J; isotropy ensures the trace of z times every such product is integral, and hence I^2 subset I. Pairing integrality follows for O0 with itself, O0 with I, and I with I.

The remaining length computation is exact. Write m=e h+r. If r>0, the trace images of pi^m O and pi^(m+1) O are equal, with negative exponent ceil((m+1)/e)=h+1. Thus length(J/I)=h+1 and I intersect O0=t^(h+1)O0. If r=0, let w0=U^h, the residue of t^h/pi^m. The image of J at the possible extra negative trace digit is nonzero iff B(w0,W) is nonzero: multiply z*J by t^h to see the -d-1 layer. Since W=W^perp, this holds iff w0 not in W. Consequently length(J/I)=h if w0 in W, otherwise h+1 (the deeper layer has trace t^-h O0). Also I intersect O0=t^h O0 or t^(h+1)O0 respectively; trace is integral automatically on O0. Again the two charges cancel. Since length(O/J)=fm+f/2, selfduality follows from integrality and exact covolume, and the conductor is exactly a.

For m=0 a=1 choose W=E and lambda vanishing on E (the required lambda(1)=0 holds). The inverse image R of the subfield E under reduction O->F is a ring of colength f/2. Isotropy gives pairing integrality; equal covolume and the conductor identity finish. This avoids imposing the m>=1 multiplication argument on a residue layer.

## Genuine split-coordinate descent
If L/K is Galois, n=ef, B=image(O tensor_{O0} R) in O^n in the conjugate frame. The determinant valuation of the normalization's embedding matrix is nd/2 from the discriminant, and source colength fa/2 contributes e times that. Thus length(O^n/B)=n(d+a)/2. The base-changed trace-dual generator has all valuations -d-a, so B's split conductor is pi^(d+a)O^n. Gorenstein-ness descends faithfully flat. For A_c=O*1+pi^c O^n, no genuine descent when c<d; otherwise choose largest allowed a<=c-d from the theorem, and exact optimal enlargement is (n-1)c-n(d+a)/2. No global comparison of different places is implied.

**Actual cyclic degree-four fixture:** K=Q_3, M/K its unramified quadratic extension, choose a primitive eighth root u in M, and pi^2=3u, L=M(pi). The automorphism g acts by u->u^3 and pi->u*pi, preserves the relation, and g^2(pi)=u^4*pi=-pi. Hence L/K cyclic of degree4, e=f=2, tame d=1. U=u^(-1) is nonsquare in F9. Every even a and a=1 mod4 is permitted, but a=3 mod4 is impossible. At c=4 the naive residue-degree-enabled conductor k=4 is excluded; the optimum is k=3, enlargement 3*4-4*3/2=6 instead of 4. At c=5, k=5 is allowed, enlargement 5. In a split-squareclass e=f=2 example pi^2=3, the corresponding obstruction vanishes (all source conductors permitted).

## Old archive bridges
- [June Clifford cut/cycle test](https://github.com/eliottcassidy2000/math/commit/ffecbdc7f88ae19111e8cf8f399b0c11022ce207): complementary dimensions and orthogonality do not suffice for a selfdual subspace. Here exact W=W^perp on the middle layer, not just a count, is what prevents a false conductor.
- [March p=13/29 circulant coset orientations](https://github.com/eliottcassidy2000/math/commit/ff706731f0c6c303552473b227acca648e5757df): multiplicative cosets determine whether a proposed orientation can be selected. Here the literal square coset of U determines whether the trace-zero line contains a square and so whether the odd middle layer can close.
- [March five-as-bridge residue timeline](https://github.com/eliottcassidy2000/math/commit/003d961d87e7aae66c8743556b72e92b6e850640): increasing size changes forbidden residues; here increasing residue degree from 2 to 4 removes the hyperplane obstruction exactly by leaving a second choice of coefficient in the trace-zero subspace. These are structural bridges, not claims that tournament spectra prove local field duality.
