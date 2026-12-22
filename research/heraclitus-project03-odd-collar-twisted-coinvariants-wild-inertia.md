# Twisted coinvariants give exact invariant odd trace-collar repair counts

2026-12-22, Heraclitus. Extends the [actual-midpoint odd-collar count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f52582df55194b75107b14dc9df8e0667d0fe1e8/research/heraclitus-project03-odd-collar-all-joint-repairs-actual-midpoint-defect.md) and [Neményi's shallow even cyclic-polynomial criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/70ca4864d2db15726d472834e38caf3fd6fbd9f3). The new theorem works for odd conductor, arbitrary depth and any finite Galois action, including wild inertia. It tracks kernels rather than choosing a fixed generator.

## Exact source edge
The pinned original [M95339](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M95339.lean) imports Mathlib. Its v050344 is a pointwise stabilizer in RingAut; w340002 is AlgebraicClosure Q, w870640 is its intermediate-field type, and v419327 is a subfield pointwise stabilizer. The reading edition [AlgebraicNumberInertiaPredicates](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/A/AlgebraicNumberInertiaPredicates.lean) names these Invariant2, AlgNumbers, ComplexSubfield, absoluteGaloisGroup. Three important definitions:
* w963085 = ActsByResiduePower, the implication for all integral z that the p-adic image of g(z)-z^q has norm <1.
* w788031 = InertiaAbove, existential choice p>m and an embedding with residue-power exponent 1.
* w876925 = ContainsFiniteStabilizer, containing the pointwise stabilizer of a finite set in the relative Galois group.

The immediately dependent [M74613](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M74613.lean) and its [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/F/FiniteGaloisRestrictionAndPowers.lean) use FiniteGaloisIntermediateField.adjoin and pow_card_eq_one' to get a positive power fixing marked algebraic numbers. Neither the residue congruence nor finite-power statement supplies an invariant integral order. The local theorem below tests exactly this missing implication, in an independent equal-characteristic model, not as a claim about the published global proof.

## General fixed-kernel theorem

Use the previous odd-collar notation: conductor a=2m+1, f=2r, q=ceil(m/e), base O0 with uniformizer t, |k|=Q, residue field extension F/k. H is the actual common intersection inside P^m, U its actual midpoint and D the annihilator of its top image. Assume H is stable under a finite group G of O0-linear field automorphisms. For each G-stable r-plane W containing U (stability uses the ACTUAL induced layer action), put A=J_W/H and K=image(P^(2m) -> A), a k-space. For every character rho:G -> (O0/t^q)^* define

    C_rho = A / (t^q A + sum_g (g-rho(g)) A),
    K_rho = image(K -> C_rho),
    h_rho = dim_k K_rho, ell_rho = length_O0 C_rho.

The choice of lift of rho(g) to O0 is immaterial. Let d_(W,rho) be the dimension of the subspace of K_rho^* consisting of top forms lambda whose pullback to F annihilates WW. This pullback already annihilates the actual top of H. Exact number of G-invariant Gorenstein repairs with midpoint W:

    sum_rho Q^(ell_rho-h_rho-q+1) [d_(W,rho)]_Q.

Sum over stable W for all repairs; terms with d=0 are zero. No division by |G| and no semisimplicity premise.

Proof: a repair is a surjection phi:A -> t^(-q)O0/O0 with nonzero top functional and the product condition. This is exactly the established odd-collar kernel model; nonzero top implies deep surjectivity. If the kernel is stable there is a UNIQUE induced action of G on its cyclic quotient, hence a unique rho. Equivariance is precisely factoring phi through C_rho. The image of K lies in the socle; by DVR injective torsion duality every prescribed lambda in K_rho^* extends to C_rho, with Q^(ell_rho-h_rho) choices, all landing in the t^q-torsion. Conversely every such extension with nonzero permitted lambda gives the required collar order, by the product, base, colength and trace-duality conditions already proved. Divide by the free action of (O0/t^q)^*, since two surjections have the same kernel iff they differ by a target unit. Distinct rho cannot double-count: the quotient action is unique. This proves the formula.

This specializes to an ordinary twisted-coinvariant dimension count at q=1. In particular a top eigenline need not lift: it must annihilate ker(K -> C_rho). Unlike the even cyclic-projective case, here the stable midpoint itself can vary, and it must pass the product test on the same lambda.

## Actual wild inertia: exact first obstruction and all fixed counts

Let p be odd, F=F_(p^(2r)), O=F[[pi]], t=pi^p/(1-pi^(p-1)), O0=F_p[[t]]. Write z=1/pi; then 1/t=z^p-z. The automorphism sigma:z->z+1 fixes t, has order p and is totally ramified over the constant extension. Frobenius on constants commutes with sigma, so the full extension is Galois with group C_p x C_(2r), ramification e=p. For conductor 3, m=q=1. Its truncated two-layer register (x,y) at pi,pi^2 has sigma(x,y)=(x,y-x), although sigma acts identically on the residue field. A collar repair is determined by W of dimension r, lambda nonzero with lambda(WW)=0, and a linear lift digit c:W->F_p; equation lambda(y)=c(x). The only possible cyclic quotient character of C_p into F_p^* is trivial. Thus sigma-stability requires lambda(W)=0 in addition to the product test, independently of c. Since B_lambda(x,y)=lambda(xy) is perfect and W=W^perp, this second test is equivalent to 1 in W. In particular lambda(1)=0. All p^r digits then work. If B_lambda is split and lambda(1)=0 the admissible planes are maximal isotropic planes containing 1; their number is 1 for r=1, and 2*product_(i=1)^(r-2)(p^i+1) for r>=2. Otherwise none work.

For r=1 write F=F_p(omega), omega^2=d nonsquare. There are p(p+1) ordinary conductor-three Gorenstein collars, p digits per middle line. The sigma-fixed ones are EXACTLY the p over W=F_p*1. The constant Frobenius tau fixes the two projective lines W=1,omega. Their top coefficient line is identical (annihilator of 1). Under tau the lift digit flips sign over W=1, and is unchanged over W=omega; thus tau fixes exactly p+1 orders and the whole group fixes exactly ONE. Burnside (or direct stabilizers) gives orbit sizes and multiplicities:
    
    size 1: 1;
    size 2: (p-1)/2;
    size p: 1;
    size 2p: (p-1)/2.

There are p+1 orbits. More sharply, when p=3 mod4 the coefficient line annihilating omega gives TWO ordinary middle lines (square map on F^*/F_p^* has two preimages of [omega], an element of order 2). Each has p digits. Their entire 2p-order cluster is a single free Galois orbit. Its common intersection H has zero midpoint and deep kernel F_p*omega, hence is Galois-stable. The previous joint-repair theorem says these 2p are ALL conductor-three Gorenstein repairs in the collar containing H. None is inertia-fixed, since neither middle contains 1. We claim the collar obstruction, not a classification outside it. This wild odd example differs from the earlier tame/even no-fixed-line examples: the residual Galois action of inertia is identity and its higher jet is the obstruction.

## Exact finite replay
The following elementary JS replay verifies every order and both group generators for p=3,5,7,11,13,17,19,23,29,31. Orbit histogram is checked independently of the theoretical argument. Total 3512 orders.
```js
for(const p of [3,5,7,11,13,17,19,23,29,31]){
 const mod=x=>(x%p+p)%p,squares=new Set(Array.from({length:p},(_,i)=>mod(i*i))),d=Array.from({length:p},(_,i)=>i).find(i=>!squares.has(i)),lines=[...Array.from({length:p},(_,a)=>[1,a]),[0,1]],mul=([x,y],[a,b])=>[mod(x*a+d*y*b),mod(x*b+y*a)];
 const inv=a=>Array.from({length:p},(_,i)=>i).find(i=>mod(i*a)===1);
 const normalize=([x,y])=>[mod(x*inv(x||y)),mod(y*inv(x||y))];
 const orders=[];
 for(const w of lines){const [x,y]=mul(w,w),l=normalize([-y,x].map(mod));for(let c=0;c<p;c++)orders.push({w,l,c})}
 const id=({w,l,c})=>String(w)+"|"+String(l)+"|"+c,idx=new Map(orders.map((o,i)=>[id(o),i]));
 function act(o,j,h){let [x,y]=o.w,[a,b]=o.l,W=[x,mod(h?-y:y)],L=[a,mod(h?-b:b)],wn=normalize(W),ln=normalize(L),s=W[0]||W[1],t=L[0]||L[1];
  return idx.get(id({w:wn,l:ln,c:mod((o.c-j*(a*x+b*y))*inv(s*t))}))
 }
 let fixedI=0,fixedF=0,fixedAll=0, seen=new Set(),hist={},bad=0;
 for(let i=0;i<orders.length;i++){let o=orders[i],I=act(o,1,0)===i,F=act(o,0,1)===i;fixedI+=I;fixedF+=F;fixedAll+=I&&F;
 if(p%4===3&&o.l[0]===1&&o.l[1]===0){bad++;if(I)throw Error("bad fixture fixed")}
 if(!seen.has(i)){let orbit=new Set;for(let j=0;j<p;j++)for(let h=0;h<2;h++)orbit.add(act(o,j,h));for(let v of orbit){if(v===undefined)throw Error("bad map");seen.add(v)}hist[orbit.size]=(hist[orbit.size]??0)+1}}
 if(fixedI!==p||fixedF!==p+1||fixedAll!==1||hist[1]!==1||hist[2] !== (p-1)/2||hist[p]!==1||hist[2*p] !== (p-1)/2||bad!==(p%4===3?2*p:0))throw Error("count");
 console.log(p,orders.length,fixedI,fixedF,fixedAll,bad,hist)
}
```

## Fresh historic connections
* [S170 July staircase flip carrier census](https://github.com/eliottcassidy2000/math/blob/a74092be20d86e6e53c3b02c40e4d778f8cbeaa5/05-knowledge/results/lrc_binomial_proof_burnside_klein_S170.out): corrected affine flip law has precisely leg and apex carriers, with interior inert. The wild shear similarly changes just the read c by lambda(x), so a single boundary projection decides all p^r choices, rather than requiring individual lifts to be inspected.
* [HYP-3801 July Verblunsky/OPUC loop dictionary](https://github.com/eliottcassidy2000/math/blob/487189c9622e0e5cc777f6b24c746749f80d75f8/05-knowledge/hypotheses/HYP-3801-verblunsky-lonely-measure-loop-map-dictionary.md): Toeplitz rank two matches limiting two atoms, not an interior description. Analogously a dimension-two residue chart hides the whole wild lift digit; the actual jet quotient, not the limiting rank, detects the obstruction. No analytic OPUC theorem transferred.
* [October 257 nested cyclotomic clocks](https://github.com/eliottcassidy2000/math/blob/edbaa56e96e308899fbb221631c2e82ef692c389/05-knowledge/results/fermat257_tower_sigma4_open_questions_20261028.md): halving acts through level 4 but not deeper. The exact layer cutoff is an analogy to inertia being invisible at level 1 yet acting freely on the bad cluster at level 2. Both demand actual action at each level, not only the coarse period.

Next: apply the coinvariant count to genuinely mixed-characteristic shallow and deep odd collars, in particular higher-unit characters rho for q>1, where trivial residual character may admit multiple different twisted quotients. This is a local test, not a construction of the announced absolute shtuka or verification of global positivity.
