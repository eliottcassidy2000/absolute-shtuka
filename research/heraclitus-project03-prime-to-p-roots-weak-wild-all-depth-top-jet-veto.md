# Prime-to-p fixed roots do not fix wild trace collars: a deep jet veto and mixed-characteristic model

2026-12-22, Heraclitus. Extends the [odd-collar twisted coinvariant criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c0567836c837097da7a2d2cb2f925f6e059bb90/research/heraclitus-project03-odd-collar-twisted-coinvariants-wild-inertia.md) and the [even collar projective span](https://github.com/eliottcassidy2000/absolute-shtuka/blob/112f21b3a9bdac5c56a864ddce25f806b3b82591/research/heraclitus-project03-trace-collar-joint-projective-repair-and-orbit-obstruction.md). The new obstruction is uniform across conductor depth, and an actual mixed-characteristic cyclic degree-p extension realizes the required first wild jet. It uses the next original Lean dependency rather than extrapolating the prior equal-characteristic example.

## Exact source edge and pinned crosswalk
At the pinned reading revision [89c18719](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/89c18719ab6e85eec95ed09d8bcd0a8456d594a8), the [module index](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/Index/AdditionalResults.tsv) explicitly maps:
* P.M84302 → [PadicDecompositionAndInertia](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/P/PadicDecompositionAndInertia.lean), original [M84302](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M84302.lean): v989340 = normPreservingSubgroup, w521768 = isInertia, defined by w963085 E.e 1 g.1 (ActsByResiduePower).
* P.M06185 → [ResiduePowersOnRootsOfUnity](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/R/ResiduePowersOnRootsOfUnity.lean), original [M06185](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M06185.lean), imports M03077/M48759. w198529 = map_root_of_unity_eq_pow; it uses w538164 (norm of a prime-to-p root is one), w853830 (norm distance of distinct prime-to-p roots ≥1), padic embedding injectivity and the residue-power hypothesis. The actual conclusion g(z)=z^q is exact, not merely a statement about sizes.
* P.M64351 → [InertiaFixesRootsOfUnity](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/I/InertiaFixesRootsOfUnity.lean), original [M64351](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M64351.lean), imports M06185/M84302. w250224 = inertia_fixes_root_of_unity, exactly `simpa using w198529 E hw hg hz`.
* Contrast [M69822](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M69822.lean), w688777 = [InertiaFixedNormDescent](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/I/InertiaFixedNormDescent.lean). It is a definition of a proposition, not by itself a proof of that proposition.

The marked prime-to-p roots give fixed Teichmüller representatives of every residue element under inertia. This exact dependency is what permits the top-jet test below: no ambiguity in the residue coefficient needs to be absorbed by a new norm choice. The source lemma does not assert inertia fixes higher uniformizer digits or a Gorenstein collar order.

## A general all-depth top-jet veto

Let O/O0 be finite Galois complete DVRs, residue characteristic p, ramification e, finite residue fields F/k. Let sigma be a nontrivial wild inertia element of p-power order, with uniformizer expansion
    sigma(pi)=pi(1+c pi^h+O(pi^(h+1))),  c a unit, h≥1.
Assume h<e. Take conductor a≥4, m=floor(a/2), in the established trace half-collar models (even J=P^m, odd J=J_W with its full deep P^(m+1)). Suppose
    n=a−1−h is in the full deep part:
        n≥m for even a,
        n≥m+1 for odd a;
    and p does not divide n.

**Theorem:** no conductor-a Gorenstein order in that collar is sigma-invariant, for any residue degree, at ANY depth q=ceil(m/e). This also excludes any equivariant repair of a common stable intersection within the same conductor collar. It is not an exclusion of arbitrary noncollar orders.

Proof: each collar order is the kernel of a surjective O0-linear trace functional on the collar module with top nonzero, modulo base additions and target units (previous two chart theorems). If the order is stable, its actual cyclic quotient acquires a unique character rho under sigma, with values in (O0/t^q)^*. Because sigma has p-power order, reduction of rho(sigma) in k^* is trivial, so rho(sigma)−1 is divisible by t. Consequently the twisted difference
    (sigma−rho(sigma))(pi^n z) ≡ n c pi^(a−1) z mod P^a
for every fixed residue representative z. The rho correction vanishes there since n+e≥a, precisely h<e. The binomial first jet of sigma gives the displayed result, using fixed representatives (the literal prime-to-p-root theorem just audited). Since n c is nonzero in F, these twisted differences span the complete top residue layer. Every equivariant character would annihilate its entire top, contradicting exact conductor. The argument is unchanged after quotienting out the base intersection since the full top image is still covered. No semisimplicity, no averaging by the group order, and no assumption that the chosen trace generator itself is fixed.

For a given h these exclude all a≥2h+2 (even) or a≥2h+3 (odd) except a≡h+1 mod p. At the exceptional congruence the first jet vanishes, so this proof makes no claim; deeper components or actual quotient characters matter. At a shallower odd conductor the top image can depend on the midpoint W rather than the whole F (the earlier conductor-three example).

## Actual mixed-characteristic weakly ramified model
For odd p let E=Q_p(zeta_(p²)), lambda=zeta−1, e_E=p(p−1). Its tame subgroup Delta of order p−1 has exponents lifting F_p^* (Teichmüller lifts mod p²). Let L0=E^Delta, a degree-p totally ramified cyclic extension of Q_p, uniformizer
    pi=Norm_(E/L0)(lambda).
Its generator sigma sends zeta to zeta^(1+p). An elementary binomial calculation in O_E gives
    sigma(lambda)/lambda = 1+lambda^(p−1) mod lambda^p.
For each tau in Delta, tau(lambda) ≡ u lambda mod lambda² with u in F_p^*, so tau(lambda^(p−1))≡lambda^(p−1) mod lambda^p. Multiply these p−1 ratios:
    sigma(pi)/pi ≡1−lambda^(p−1) mod lambda^p.
Also pi≡−lambda^(p−1) mod lambda^p, by product of the nonzero residues. Both sides of sigma(pi)/pi−1−pi are in L0, whose valuations in E are multiples of p−1. The congruence mod lambda^p therefore improves to mod pi². Hence
    sigma(pi) = pi+pi² mod pi³.
This is the literal first wild jet, with h=1 and e=p>1, in characteristic zero. Adjoining any unramified extension of degree f preserves the jet and adds the fixed Teichmüller coefficients; the full Galois group is C_p x C_f.

Thus in this actual mixed-characteristic family every even a≥4 and odd a≥5 outside a≡2 mod p has NO sigma-invariant Gorenstein half-collar repair. This holds also for deep q>1, where a nontrivial quotient character could in principle arise. It is stronger than the earlier single shallow no-fixed-point examples. At shallow conductor3 and f=2r the previous equal-characteristic calculation transfers literally: since p∈P³ the two-layer quotient is F+F with sigma(x,y)=(x,y+x). Invariance adds lambda(W)=0 to the product test; equivalently 1∈W. For residue degree2 the p(p+1) ordinary collars again have exactly p inertia-fixed, p+1 constant-Frobenius-fixed, one jointly fixed. For p≡3 mod4 the same 2p-order cluster over the coefficient line annihilating omega is a free Galois orbit and its stable intersection has no fixed conductor-three collar repair (now in characteristic zero). This recovers the previous wild fixture in a genuine p-adic field.

## Exact finite cyclotomic jet replay
The truncated ring O_E/lambda^(2p−1) is F_p[lambda]/lambda^(2p−1) for p≥3 because v_E(p)=p(p−1)≥2p−1. In that ring compute the norm product directly using the exponent lifts u^p mod p²; then substitute the actual sigma. The following checks sigma(pi)−pi≡pi² and the leading uniformizer at every p=3…43 prime.
```js
for(let p of [3,5,7,11,13,17,19,23,29,31,37,41,43]){
 let M=2*p-1,ones=()=>{let a=new Int32Array(M);a[0]=1;return a},
 lam=()=>{let a=ones();a[1]=1;return a},mul=(a,b)=>{let c=new Int32Array(M);for(let i=0;i<M;i++)for(let j=0;i+j<M;j++)c[i+j]=(c[i+j]+a[i]*b[j])%p;return c},
 pow=(a,e)=>{let v=ones();while(e){if(e&1)v=mul(v,a);a=mul(a,a);e>>=1}return v},
 modpow=(a,e,m)=>{let v=1;while(e){if(e&1)v=v*a%m;a=a*a%m;e>>=1}return v};
 let pi=ones();for(let u=1;u<p;u++){let k=modpow(u,p,p*p),term=pow(lam(),k);term[0]=(term[0]+p-1)%p;pi=mul(pi,term)}
 let sig=pow(lam(),p+1);sig[0]=(sig[0]+p-1)%p;let comp=new Int32Array(M),power=ones();
 for(let i=0;i<M;i++){for(let j=0;j<M;j++)comp[j]=(comp[j]+pi[i]*power[j])%p;power=mul(power,sig)}
 let pi2=mul(pi,pi);
 if(pi[p-1]!==p-1||!comp.every((x,j)=>(x-pi[j]-pi2[j]+2*p)%p===0))throw Error("cyclotomic jet");
 console.log(p,pi[p-1],(comp[2*p-2]-pi[2*p-2]+p)%p)
}
```

## Fresh archive connections
* [July reciprocal recurrence signature / Salem wildness](https://github.com/eliottcassidy2000/math/blob/bc190ed47102bed9307d3e15aa71bbec1e7f8f32/05-knowledge/results/tournament_reciprocal_signatures_macmini_S146.out): the two cyclotomic tame recurrences and a noncyclotomic Salem recurrence both carry a constant-fixed direction but different higher action. Here fixing all prime-to-p roots likewise does not erase a first wild jet. This is a structural analogy, not a claim that Salem dynamics equals wild Galois action.
* [Cyclic nonlinear jets Pascal rank obstruction](https://github.com/eliottcassidy2000/math/blob/139156c13b8d091ef58dd1201be9059b740856c1/05-knowledge/results/lagrange_cyclic_power_jets_pascal_rank_barrier_20261212.md): binomial coefficient rank loses essential directions at special residue addresses. The exact coefficient n in the top jet selects the exceptional congruence, rather than assuming the entire initial action is diagonal.
* [Adaptive all-level Tate ramification lower bound](https://github.com/eliottcassidy2000/math/blob/d1ea2c9320675b4a779d45398998009ac781a1d3/05-knowledge/results/kaczynski_tate_adaptive_all_level_ramification_lower_20261214.md): actual ramification, not residue degree or many measurements, is the decisive coordinate. Here e>h fixes whether target-unit twisting can cancel the source jet.

Next: classify the exceptional corridor a≡2 mod p in the explicit mixed-characteristic family (higher binomial jets and potentially nontrivial quotient characters). This is a source-led local obstruction, not a construction of the announced global absolute shtuka, proof of global positivity, or a Lean rebuild.
