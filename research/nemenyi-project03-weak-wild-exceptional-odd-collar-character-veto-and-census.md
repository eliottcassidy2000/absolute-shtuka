# Weak-wild odd exceptional collars: character veto, midpoint census, and quadratic residue full descent

2026-12-22. Extends [the all-depth even character census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b7cba604710b67568f2b6d5dae87feddf0f010a/research/nemenyi-project03-weak-wild-exceptional-even-collar-exact-character-census.md) and [the odd twisted coinvariant criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/research/heraclitus-project03-odd-collar-twisted-coinvariants-wild-inertia.md). Same actual mixed-characteristic field L=L_0 U/Q_p, odd p, weak ramification index p, unramified degree f=2r, first jet sigma(pi)=pi+pi² mod pi³, different exponent d=2(p-1); sigma generates inertia, tau is unramified Frobenius fixing pi. The proof concerns Gorenstein half-collar orders (not arbitrary orders or the global shtuka).

**Theorem.** For odd exceptional conductor a=(2l+1)p+2, l>=0, with m=(a-1)/2=lp+(p+1)/2 and q=l+1:
* Every inertia-invariant collar at exact conductor a has TRIVIAL cyclic quotient inertia character, unlike the p equipopulous characters on the exceptional even collar.
* Its exact inertia-invariant census is

    p^((f-2)l+f) * ((p^r-1)(p^(r-1)+1)/2) * (2 product_(i=1)^(r-1)(p^i+1)) / (p-1).

  This includes the special p=3,l=0 case, although its trace condition is genuinely different.
* For f=2 the full Galois-invariant count is exactly 2p, at every odd exceptional conductor. Contrast p on every even exceptional conductor. No classification of full Frobenius invariance at f>2 is claimed.

## 1. Twisted character obstruction

Write W for the r-dimensional midpoint in F=F_(p^f). The source of the functional is J_W, preimage of W in P^m, with full P^(m+1) and conductor P^a. By the trace dual ideal identity, represent a functional as

    phi_u(x)=Tr_(L/K)(p^(-2l-3) u x) mod Z_p.

A lift u is in O_L modulo P^(m+1), with additional equivalence by the annihilator of W on the degree-m digit. This follows by extending to P^m via DVR torsion duality; exact top nonzero iff u is a unit since a+d=(2l+3)p. Its top form is lambda(x)=kappa Tr_F/Fp(v_0 x), with kappa nonzero in F_p, v_0=residue(u). The scalar kappa is in F_p by base change from the totally ramified model. The odd product condition is W totally isotropic for B_v(x,y)=Tr(v_0 xy), hence maximal isotropic.

Kernel invariance under sigma induces an inverse quotient character rho=1+c p^l if l>=1. On the deep full P^(m+1) we must have sigma(u)-rho u in P^m. The least nonconstant Eisenstein coordinate of u has valuation n not divisible by p and its sigma-difference has valuation n+1, so any nonconstant term has initial valuation >=lp-1 if c nonzero. But Tr_(L/U)(P^(lp-1)) is in p^(l+1)O_U by the exact trace-power formula, hence Tr_(L/U)(u)=p v mod p² for a unit v in O_U. Applying Tr_(L/U) to the eigencondition gives

    (1-rho) Tr_(L/U)(u) in Tr_(L/U)(P^m) = p^(l+2) O_U.

If c nonzero the left side has valuation exactly l+1, a contradiction. Thus c=0. For l=0 the target residue-field units have no p-torsion. This is a strict odd/even difference: the extra half-rung raises the trace ideal by one, killing the twist.

## 2. Exact surviving variables

The untwisted deep eigencondition forces the nonconstant exponents >=m-1. Both m-1 and m are nonzero mod p. Thus modulo P^(m+1) write

    u = v + w pi^(m-1) + z pi^m,
    v in O_U/p^(l+1), v_0 nonzero, w,z in F.

The midpoint eigencondition annihilates W on the degree-m difference, which is a nonzero F_p multiple of w. Write W^perp for the annihilator under ordinary residue trace. Then w belongs to W^perp (p^r choices) and z belongs to F/W^perp (p^r choices). This distinction between one freely surviving boundary vector and one quotient vector is important.

The base intersection is p^(l+1)Z_p; its annihilation requires Tr_(L/K)(u)=0 mod p^(l+2). For p>=5 the two nonconstant terms have trace in p^(l+2), giving simply Tr_(U/K)(v)=0 mod p^(l+1). For p=3 the w term has only guaranteed valuation l+1. Use p^l*pi as basis instead of pi^(m-1) for that digit, and Tr_(L_0/K)(pi)=6 since pi=2-zeta_9-zeta_9^(-1). Thus the exact base condition is

    Tr_(U/K)(v)+2 p^l Tr_F/Fp(w) = 0 mod p^(l+1).

For l>=1 this fixes one last trace digit without changing the residue-zero condition or the number of lifts. For l=0 it changes the residue test and must be counted separately.

## 3. Incidence census

There are (p^f-1)/2 nonzero coefficients v_0 giving split B_v, because determinant scales by the surjective norm and the two discriminants occur equally. Each split form has

    H=2 product_(i=1)^(r-1)(p^i+1)

maximal isotropic r-planes, and (p^(r-1)+1)(p^r-1) nonzero isotropic vectors. These follow from the split form sum x_i y_i and the usual descent through an isotropic line: the induced quotient is split of two fewer dimensions. Counting pairs of split coefficients and nonzero isotropic x, then changing v_0 to v_0 x², shows the number of split trace-zero nonzero coefficients is exactly

    S=(p^(r-1)+1)(p^r-1)/2.

For p>=5 or l>=1, each of the S H residue pairs (v_0,W) has p^((f-1)l) allowed constant lifts for each admissible w, and p^r choices each for w and z. Divide by target units (p-1)p^l. The claimed formula follows.

For p=3,l=0, among T=(p^f-1)H/2 split pairs, exactly A=S H/(p^(r-1)+1) contain 1 in W, by the same incidence count. For those A pairs Tr(v_0)=0 and Tr(w)=0 automatically; all p^r values of w are allowed. For all others the trace on W^perp is nonzero and exactly p^(r-1) values of w satisfy the base equation. Multiply by p^r for z and divide p-1. The identity T+(p-1)A=p S H shows that the SAME census holds, even though the parameter strata differ.

## 4. Full Galois action at quadratic residue degree

For f=2, write F=Fp(omega), omega² a nonsquare. A Frobenius-stable projective midpoint is W=Fp or Fp*omega. Both can be isotropic only if Tr(v_0)=0, so v is in the negative unramified eigenline (at all digits). In the special p=3,l=0 case this conclusion also follows from W isotropic, rather than assuming the residue base equation. The tau character necessarily has order two and is -1. Normalize the constant v by scalar target units to a fixed unramified trace-zero generator.

For W=Fp, w lies in Fp*omega and can be any of p values; z lies in the positive quotient F/W^perp, hence its negative-eigen part is zero. For W=Fp*omega, w lies in the positive line and must vanish; z lies in the negative quotient and is arbitrary (p values). The special p=3 trace term vanishes in both cases. Therefore there are exactly 2p full Galois-invariant half-collars. The two midpoint lines exchange the physical location of the one free digit. This matches a dual-shore phenomenon but is not a statement about arbitrary noncollar orders.

## Exact finite replay

Enumerated every midpoint plane and coefficient at (p,f)=(3,2),(3,4),(5,2),(5,4),(7,2),(7,4),(11,2), using Fp² and quadratic extensions thereof. In order, the (number of midpoint planes, all split incidences T, trace-zero split incidences SH, incidences A with 1 in W, l=0 census) were:
    
    4,8,4,2,18
    130,320,128,32,5184
    6,24,8,4,50
    806,3744,864,144,135000
    8,48,12,6,98
    2850,19200,3072,384,1229312
    12,120,20,10,242

Replay specification: represent Fp²=Fp[t]/(t²-d) with least nonsquare d; for f=4 adjoin square root of least encoded nonsquare in Fp². Use coordinates base p with lower field coefficient first; field trace equals f times constant coordinate. For each r-dimensional RREF basis W, enumerate all nonzero v_0, testing Tr(v_0 x_ix_j)=0 for every i<=j. Count trace-zero coefficients and W containing the vector 1 independently. Compare to formulas in section 3, including the exceptional trace compensation. This is a finite residue incidence check, not a Lean verification of the global manuscript.

## Three archive connections

* [March Paley/interval k-sum-zero count and Jacobi phase](https://github.com/eliottcassidy2000/math/commit/b37d06daf18d30b7b6e5b47a7ab46c3141a35810): both use the additive-zero incidence of a multiplicatively selected squareclass. Here counting isotropic incidences avoids any numerical Gauss-sum sign choice.
* [March class-number forbidden-value probe at discriminant -15](https://github.com/eliottcassidy2000/math/commit/78fc26a5705f2070c13424e886860985e12addfc): the two nonrepresentable values were only suggestive there, but the squareclass determinant here is an exact representation obstruction and gives two equivalent strata with opposite discriminants.
* [March tournament chord-pair Walsh/Fourier quadratic-form decomposition](https://github.com/eliottcassidy2000/math/commit/a905075c54a72dd9fe5634a59099967fedb3515c): retains a quadratic form rather than scalar magnitude. Here the full bilinear midpoint product and its annihilator keep two dual physical digit roles distinct.

The single trace-ideal change is analogous to the small-eigenvalue crossover in the #600 rooted-forest boards, but the carriers are different. No global arithmetic descent or conjecture is proved.
