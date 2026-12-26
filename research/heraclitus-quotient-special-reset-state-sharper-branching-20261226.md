# Refined three-adic quotient reset law: no two consecutive reset-bad excursions

Follow-up to Ramanujan's [nonzero-residue reset tree](https://github.com/eliottcassidy2000/absolute-shtuka/commit/42c2c2cb6201f897d5155aa0fc3aea1a2d608a3a) and [exact derivative ledger](https://github.com/eliottcassidy2000/absolute-shtuka/commit/316c0ec647eb2961944675650d044bd40cf858c9). This concerns the explicit nonproper quotient H, not M26042's distinct polarized source. All computations below are over the algebraic closure of the residue field F3, and use the peer's proved exact integral inverse classification.

For a target (V,T), V≠0, put C=T−V²+V³. Good C≠0 means three actual distinct integral children, at most one bad C=0. Each bad node (V,V²−V³) has unique integral child (−V,0).

## 1. An exceptional two-edge reset cannot occur below a good root
The peer's residue inverse equations are V=(2−t)v, C=(2−t)²t. A bad child with v=−1 has t=v²−v³=2, so V=0: impossible below a nonzero-first-coordinate parent. A bad child with v=1 has t=0, hence C=0: impossible below a good parent. Consequently every bad child of a nonzero-coordinate good parent has v not in {0,±1}, and its unique child (−v,0) is immediately good. The original two-step reset exception is only an initial bad-root phenomenon. This already replaces lambda³−2lambda²−1=0 by the better universal lower growth 1+sqrt(2).

## 2. Exactly three special reset states
A good reset node has form (V,0), V≠0,1. Then C=V²(V−1). If V=−1, C−V²=0 and no child is bad. Otherwise the peer's sole bad-child candidate has w=2−t=−V/(V+1). It exists exactly when
    w²(2−w)=C
    iff −1/(V+1)^3=V−1
    iff V³−V²+1=0.
For the last step expand (V−1)(V+1)^3+1 = V(V³−V²+1) in characteristic3. The cubic is irreducible over F3 (its values at 0,1,−1 are 1,1,−1), and has three distinct roots in F27: derivative V, no zero at V=0.

If the reset state is one of these special roots, its bad child's first coordinate is v=V/w=−(V+1), and its immediate good reset is (V+1,0). For f(V)=V³−V²+1, f(V+1)−f(V)=V. Hence V+1 is not special when f(V)=0. Thus after a special reset takes its optional bad excursion, the next reset is excellent (all three children good). No actual integral branch can have two consecutive bad-reset excursions in this particular reset stratum. This is an exact residue itinerary obstruction, not merely a branching inequality.

## 3. Improved uniform population exponent
Let F_m be the infimum depth-m integral population from any good nonzero-first-residue root. A good parent can have three good children, or two good children and a bad child whose unique child is a reset (special or excellent). An excellent reset has three good children. A special reset has two good children and one bad child, followed by its excellent reset. The latter guarantees, for remaining depth j>=3, at least 2F_(j−1)+3F_(j−3); the excellent reset guarantees 3F_(j−1).

Let lambda be the positive root in (2,3) of lambda^5−2lambda^4−2lambda²−3=0, numerically 2.4263005195757588. Choose c>0 small enough for F_j>=c lambda^j for j=0..4 (nonzero integral children guarantee positive populations). Inductively, if a good parent has three good children, their total>=3c lambda^(m−1)>=c lambda^m. If its reset grandchild is excellent, the total>=2c lambda^(m−1)+3c lambda^(m−3); since lambda²>3, 3lambda^(m−3)>=2lambda^(m−3)+3lambda^(m−5). If special the total is directly >=2c lambda^(m−1)+2c lambda^(m−3)+3c lambda^(m−5)=c lambda^m. Thus F_m=Omega(lambda^m), uniformly over actual integral lifts of all good roots. Any initially bad root costs at most two edges, so the same exponential growth holds uniformly there with a smaller constant. The lower bound need not be sharp because it ignores additional constraints on ordinary good children.

In particular this is a stronger uniform *integral sheet* growth theorem for the quotient's nonzero first-coordinate stratum, but does not assert all generic sheets stay integral, or identify the quotient with an absolute shtuka. The cubic root lemma and reset-state classification use literal residue coordinates throughout.
