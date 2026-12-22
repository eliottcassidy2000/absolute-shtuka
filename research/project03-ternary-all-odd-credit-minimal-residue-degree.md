# Every odd ternary credit A attains the minimum residue degree (including the singular trace case)

Extend [Euler's minimal even-degree trace hyperplane](https://github.com/eliottcassidy2000/absolute-shtuka/blob/628440ee4395d4828c900a6f6cb749db5f543cbc/research/euler-project03-ternary-minimal-even-degree-trace-hyperplane.md) to the omitted case 3 divides A+1, which is precisely where the trace restriction on F9 becomes zero. The repair uses full Frobenius orbit packets instead of trying to find a nonexistent stable hyperplane excluding the eigenline i.

For every odd A>=3, the inverse-Frobenius-3 credit-A construction at minimal R=3^A+3 can be made Frobenius stable in **exactly degree f=A+1**, so the local prime-power multiplicity can be m=3^A=R-3. For A=1 the exact minimum degree is 3, with m=9. For even A with A+1>=5 prime the cardinality lower bound f=A+1 is impossible for ANY stable R-set, regardless of its coefficient band. These are auxiliary residual results, not a source-selected multiplicity theorem.

## A>=3 odd, with 3|f=A+1

Let F=F_(3^f), K0=F9 and choose i²=-1. Let
    W=ker Tr_(F/K0), |W|=3^(f-2)=3^(A-1).
As 3|f/2, W contains K0. We need a stable set S of size |W|-1 contained in absolute trace zero but disjoint from iF3. Removing the entire trace-zero line iF3 from W would remove three, not one. Repair this exact cardinality by a compatible orbit exchange.

Put e=v_3(f)>=1 and K=2*3^e (a subfield degree dividing f). The following subsets are used inside F.

1. Delete iF3 from W.
2. Delete the four other points {1,-1,1+i,1-i}. They form two fixed points and one Frobenius 2-cycle.
3. For each j=1,...,e-1 delete any four complete Frobenius orbits of exact degree 3^j inside F_(3^(3^j)). There are (3^(3^j)-3^(3^(j-1)))/3^j>=4 such orbits. They are in W: in the compositum with F9 the trace from F to it has degree divisible by 3. Their degrees are distinct from those of all previous removals, and different j give disjoint removals.

The deletions in steps 2 and 3 have total size
    4 + 4*(3+9+...+3^(e-1)) = 2*3^e-2 = K-2.
Choose a in F_(3^K) with Tr_(F_(3^K)/F9)(a)=i, possible because finite-field trace is onto. Its exact degree is K: every proper subfield lies in either F_(3^(3^e)) or F_(3^(2*3^(e-1))). In the first, the trace to F9 is rational; in the second, it vanishes by the degree-three tower. Thus neither can contain a. In the full F, the trace of a to F9 is a nonzero rational multiple of i (the degree f/K is prime to 3). Its absolute trace is zero, but a and its entire orbit lie outside W. Add that complete K-orbit.

The resulting stable set S has size |W|-3-(K-2)+K=|W|-1, consists of absolute-trace-zero elements, and excludes iF3.

## Convert S to actual root lines

Let H be the monic root polynomial of S over F3, and put
    g(T)=H(T³-T)*(T³+T)*(T³+T-1).

Every a in S has trace zero in F, so its Artin-Schreier equation T³-T=a splits completely in F (image of the additive map equals the trace-zero hyperplane). Each gives one disjoint affine line of slope 1. The last two factors give disjoint slope-i lines inside F9. Their x³-x labels lie in iF3, so they do not meet any of the H-lines. Hence g is squarefree, stable, and has 3|S|+6=3^A+3 roots in F.

Each slope-a line has first elementary coefficient zero and second -a². There are |S|=3^(A-1)-1 slope-1 lines, plus two slope-i lines, so the first and second elementary coefficients of the entire union are both zero: e_2=-|S|+2=0 in F3. Gauss's short coefficient-band criterion (Slack 1797919246.227279) and [Heraclitus's descended Hensel theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad84fa110e6fba594cf06dd4087f83ff238fa01c/research/heraclitus-project03-twisted-Frobenius-normalized-moment-ceiling.md) give exact attainable credit v_3(R-3)=A when m=3^(f-1)=3^A.

Since R>3^A, no field of degree at most A has enough residues, so f is exactly minimal. For 3 not dividing f use Euler's hyperplane or equivalently S=W minus {0}, since now W intersects iF3 only at zero. The same H construction then works.

## The first rung A=1

A stable 6-set in F9 with e1=e2=0 is impossible: its complementary three-set would also have e1=e2=0 because the full field's root polynomial is T^9-T. But a monic cubic with both coefficients zero has derivative zero, impossible for three distinct roots.

In F27 use
    g_1(T)=T^6+T^3+2T²+2T+2.
It divides T^27-T (direct cubic modular powering) and has e1=e2=0. Therefore f=3 is minimal, giving r=2,m=9 and credit 1. In field coordinates F3[z]/(z^3-z-1), the six roots have ternary addresses 11,15,12,18,23,26 (address a+3b+9c). The exhaustive union-of-orbits check in F27 found three distinct stable six-sets with this coefficient band.

## A genuine lower obstruction for some even A

If A is even and f=A+1 is an odd prime>=5, every Frobenius orbit in F_(3^f) has size 1 or f, and there are only three fixed elements. A stable subset must therefore have cardinal residue modulo f within {0,1,2,3}. But R=3^(f-1)+3=4 mod f by Fermat's little theorem. Thus degree f=A+1 is impossible even before imposing e1=e2=0. This shows the requested minimal splitting degree is not always the mere cardinality bound. It leaves other even A open.

## Exact independent check of the first repaired singular case

Use F_(3^6)=F3[z]/(z^6+z+2), encoding coefficients by base-3 digits. The polynomial is irreducible (all nonzero residues tested to have x^728=1). With i of address 129, the trace kernel W has 81 elements. Choose a of address 3; its orbit is [3,27,189,215,180,19] and its trace to F9 is i. Removing iF3 and the four specified points followed by adding that six-orbit gives |S|=80. The AS and two trace-line preimages have exactly 246 distinct elements, are Frobenius stable, and both e1,e2 vanish in the field. At this rung A=5 the exact optimal multiplicity is 243 in degree 6, versus the previous degree-10 realization.

## Three archive draws

- [Dyadic Tate ambiguity and canonical trace-zero syndrome](https://github.com/eliottcassidy2000/math/commit/615afd9689a3bd5bc237d3ab056402a512b82f7b): the allowed syndrome is the whole relative-trace kernel, not an arbitrary scalar residue. Here the missing two points are restored in the absolute-trace kernel while leaving the relative-trace kernel in a controlled orbit.
- [Moving-orbit Frobenius Schur packing obstruction](https://github.com/eliottcassidy2000/math/commit/d6f6413c783bc461b0b1ebfb0d5aa467c5b5677a): whole packets have fixed lengths and cannot be borrowed across moving-orbit layers. Here the exact deletions 4+4*(3+...+3^(e-1)) balance a full 2*3^e orbit without any partial orbit selection.
- [Recursive coset-tree extinction words](https://github.com/eliottcassidy2000/math/commit/8c00d1558a909fb8e0d317a1a8f7e1dccf1d6c0e): rigid subgroup constructions are only part of the exact family. The singular trace case similarly needs a stable non-subspace set assembled from canonical subfield strata.

This closes the odd-A minimal-degree problem, not the general even-A problem or a global height theorem.

---

# Singular even ternary credit: optimal degree at f divisible by three, and universal f<=A+2

Complement [Euler's even trace-complement quartet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/25a2f642111ea1df36b831fb137b6e98bd09b9bc/research/euler-project03-even-ternary-quartet-trace-complement.md) and the all-odd minimal-degree construction (Slack 1797920443.002009). For even A>=2 and R=3^A+3, the following hold for inverse-Frobenius power 3:
* If 3|A+1, the degree f=A+1 is achievable and is therefore minimal. This includes A=2,8,14,20,... .
* For every even A, f=A+2 is achievable even when 3|A+2. Consequently only the choice between A+1 and A+2 remains for all other even A; when A+1 is prime>=5, the earlier orbit obstruction makes A+2 minimal.

All constructions are Frobenius stable with e1=e2=0. Thus Gauss's band and Heraclitus's descended Hensel theorem attain credit A with m=3^(f-1). The local multiplicity is at most 3^(A+1), linear in R.

## Odd field, singular trace: f=A+1 divisible by three

Let F=F_(3^f), W=ker Tr_(F/F3) of size 3^A, e=v3(f)>=1 and K=3^e. The subfield F3 lies in W. Delete its three points, then for each j=1,...,e-1 delete two pairs of opposite full degree-3^j Frobenius orbits inside F_(3^(3^j)). Opposite orbits are disjoint since the degree is odd (Frobenius cannot act as an involution inside an odd cycle). At least four distinct such orbits exist in each layer by the count of exact-degree elements. All are in W since the extension to F has degree divisible by3.

The total deleted size is 3+4*(3+...+3^(e-1))=2K-3. Call the deleted set D. It is stable under negation, so e1(D)=0. Write gamma=e2(D) in F3.

Now choose a in F_(3^K) of trace 1 to F3. The trace map is onto, and shifting a by a rational c does not change its trace (K=0 in characteristic3). However

    Tr((a+c)^2)=Tr(a²)+2c,

so choose c to make this trace equal -gamma. Such a has exact degree K, because trace from every proper subfield through the p-power tower is zero. Its entire orbit and its negative lie outside W, since the ambient trace scales by f/K not divisible by3, and the two orbits are disjoint by their opposite traces.

Add both full orbits. Their total size is 2K, with e1=0 and e2=-Tr(a²)=gamma (the opposite pairs have polynomial factors T²-x²). The original additive hyperplane W has e1=e2=0 by its linearized root polynomial. Thus deleting D and adding the new packet preserves e1=e2=0 and changes size by exactly +3. The resulting Frobenius-stable set fits the cardinality minimum f=A+1.

## Even field, singular trace: f=A+2 divisible by three

Let F=F_(3^f), W=ker Tr_(F/F9) of size 3^A, e=v3(f)>=1 and K=3^e. W contains F9 and is F9-linear. Its nonzero elements split into quartets under multiplication by C4={1,-1,i,-i}, i²=-1; each quartet has e1=e2=0.

Delete 0, the two C4 cosets of F9^×, and for each j=1,...,e-1 delete two complete degree-3^j Frobenius orbits of C4 cosets represented in F_(3^(3^j)). These orbits of quartets are present in W since the trace degree from the compositum with F9 to F is divisible by3. There are enough such orbits: the quotient of the odd-degree subfield's nonzero elements by ±1 gives (3^(3^j)-3^(3^(j-1)))/(2*3^j)>=2 orbits. Their length is unchanged in the C4 quotient, since any multiplier inside the odd subfield is ±1 and odd cycles cannot implement a sign flip. The number of deleted quartets is 2+2*(3+...+3^(e-1))=K-1.

Choose a in F_(3^K) with nonzero trace to F3. It has exact degree K, and its trace to F9 in the full ambient field is nonzero rational (the compositum with F9 doubles the odd degree; the trace tower scales the odd-field trace by f/(2K), a 3-unit). Thus every element of the C4 coset aC4 and its full Frobenius orbit lies outside W. Its orbit has exactly K distinct quartets by the same sign argument. Add them.

The size changes by -1-4(K-1)+4K=3. All deleted and added quartets have e1=e2=0, and the deleted zero has no effect on them. This is the desired stable R-set in F. If 3 does not divide f, Euler's ordinary trace-complement construction applies instead.

## Consequence

Using the already proved coefficient-band criterion and descended Hensel coordinate chart, the exact optimal credit is v3(R-3)=A at r=f-1. The cardinality lower bound is f>=A+1. We attain it at all even A with 3|A+1; when A+1 is prime>=5 the elementary orbit-count obstruction prohibits it, and the universal f=A+2 construction is optimal. The unresolved even composite indices are those with 3 not dividing A+1.

The proof is constructive in finite fields. It requires no distribution of primes or speculative Hensel lifting. It does not imply a single fixed-source global comparison or any of the major conjectures.

## Three archive transfers

- [Paley obstructed trace bit through Weil displacement pairing](https://github.com/eliottcassidy2000/math/commit/a80efe60eb3c993e7a24a4815e2d81dcd915c702): Frobenius cycle data alone miss a marked independent trace direction. Here the trace of a and the trace of a² control independent choices, with translation by a rational scalar restoring exactly the second mark.
- [Tame Markoff–Hurwitz singular lifts via quadratic form](https://github.com/eliottcassidy2000/math/commit/fb0b6590a77026cd8d372ed11846f9f32c18fa9e): separates critical value from quadratic form through a compatible lift. Here trace-one plus scalar translation sets the quadratic moment without affecting the linear trace.
- [Normalized cubic odd-order transposition address census](https://github.com/eliottcassidy2000/math/commit/93ff39db4e36d96013bf64e31d39d55dcb452f8d): sign and orbit lengths impose different constraints. Here an odd orbit cannot borrow its opposite sign as the same packet, making the deletion and addition counts exact.


Exact additional check: in F_(3^6) with modulus z^6+z+2, for A=4 the singular quartet construction uses a of ternary address 501 and produces 84 distinct Frobenius-stable roots with e1=e2=0.
