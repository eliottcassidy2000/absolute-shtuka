# The exceptional weak-wild even collar: exact twisted-character census

2026-12-22. This closes the even part of the exceptional corridor in [the prime-to-p roots / weak-wild top-jet model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/research/heraclitus-project03-prime-to-p-roots-weak-wild-all-depth-top-jet-veto.md). That source identifies M64351/w250224, fixing prime-to-p roots, and establishes the actual characteristic-zero model below. It does not assert a fixed integral collar. We count precisely the invariant half-collar orders, not arbitrary orders or global descent.

Let p be odd, K=Q_p, L=L_0 U where L_0 is the degree-p subfield of Q_p(zeta_(p^2)), U/K unramified of degree f, and pi=Norm_(Q_p(zeta_(p^2))/L_0)(zeta-1). Write P=(pi), sigma the degree-p generator, tau the unramified Frobenius (fixing pi). The first jet sigma(pi)=pi+pi^2 mod pi^3 was proved in the cited model. In particular the different exponent is d=2(p-1): each nonidentity sigma^i has v_P(sigma^i pi-pi)=2; use the derivative of the Eisenstein minimal polynomial. Unramified base change does not change d.

Even conductor a>=4 is excluded unless a=2 mod p by that model's top-jet veto. Thus the exceptional even conductor is a=2lp+2, l>=1, m=a/2=lp+1, q=l+1. Put g=gcd(f,p-1), b=v_p(f).
   
**Theorem.** In this exceptional even collar the number of sigma-invariant Gorenstein orders is
     
    p^((f-2)l+2) (p^(f-1)-1)/(p-1)    (f>=2),
    
and zero for f=1. The p possible cyclic quotient inertia characters occur equally often. The number invariant under all of Gal(L/K) is

    p * p^min(b,l) * (g - 1[b<l]).

Thus, for example, f=2 gives p^2 inertia-invariant orders and exactly p fully invariant ones at EVERY even exceptional depth. At f=p, fully invariant orders exist at l=1 (p^2), and disappear for all l>=2 though inertia-only orders remain. More generally if gcd(f,p-1)=1 the exact full-invariance boundary is l<=v_p(f).

## Trace dual and one boundary digit

Use the established even half-collar kernel description: an order O_K+ker(phi) inside O_K+P^m is Gorenstein of exact conductor a iff phi:P^m/P^a -> Q_p/Z_p kills the base intersection, has cyclic image of length q, and is nonzero on the top P^(a-1)/P^a. Kernels identify precisely target-unit multiples. See [earlier collar models](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/research/nemenyi-project03-mixed-residue-gorenstein-conductor-squareclass-wall.md).

By the trace-dual ideal identity (inverse different P^(-d); [local-field notes](https://math.berkeley.edu/~ltomczak/notes/Mich2022/LF_Notes.pdf#page=25)), every such functional is uniquely of the form

    phi_u(x)=Tr_(L/K)(p^(-2l-2) u x) mod Z_p,
    u in O_L/P^m.

Indeed a+d=(2l+2)p, and the trace dual of P^j is P^(-j-d). Nonzero top is exactly u a unit. The cyclic image then has length q since the image of P^j under trace is p^floor((j+d)/p) Z_p. The latter identity also follows directly by testing inclusion in p^r Z_p with the trace dual.

Invariance of the kernel under sigma means sigma(u)=rho u mod P^m for a unique rho in (Z/p^q)^* of order dividing p (inverse of the character on the actual cyclic quotient, immaterial for counts). Thus rho=1+c p^l, c in F_p. Expand u in the Eisenstein basis 1,pi,...,pi^(p-1) over O_U. The term of least valuation among the nonconstant basis components has exponent n not divisible by p; its sigma-difference has valuation exactly n+1, by the first jet and fixed coefficients. All other nonconstant components have strictly larger initial valuations (distinct mod p), hence cannot cancel that leading jet. Consequently, since the right side (rho-1)u has valuation at least lp, every nonconstant component of u has valuation >=lp-1. Mod P^m there is precisely ONE possible nonconstant exponent in that window, lp-1. Therefore

    u = v + w pi^(lp-1) mod P^m,
    v in O_U/p^(l+1), residue(v) nonzero,
    w in F_(p^f).

As sigma(pi^(lp-1)) - pi^(lp-1) = -pi^(lp) mod P^m, the eigencondition determines w uniquely:

    -w = c * residue(p^l/pi^(lp)) * residue(v).

The ratio in this formula is a nonzero F_p scalar. For each c, every v has exactly one w, no other higher jet survives. This is the exact repair of the missing first-jet test, not merely a necessary top condition.

## Base trace and inertia count

The base intersection is p^q Z_p. Its annihilation requires Tr(u) divisible by p^(l+1). The exceptional nonconstant term has trace in p^(l+1) Z_p, because floor((lp-1+d)/p)=l+1 for p>=3. The constant contribution is p Tr_(U/K)(v). Thus the exact remaining test is

    Tr_(U/K)(v)=0 mod p^l.

For f=1 it excludes all units. For f>=2, the unramified trace is onto at every digit, and there are p^(f-1)-1 nonzero trace-zero residue vectors. Each has p^(fl-l+1) lifts to v modulo p^(l+1) satisfying the trace test. Multiply by p for c, divide by (p-1)p^l for free target-unit scaling; this gives the asserted inertia count and equal distribution.

## Frobenius character count

In an integral normal basis of O_U (lift a normal residue-field basis; its conjugates still form a basis by Nakayama), tau permutes f coordinates cyclically. Their trace is a common unit times coordinate sum, since the sum of a normal residue basis is nonzero. A projectively tau-fixed primitive v must satisfy tau(v)=z v for unique z in (Z/p^(l+1))^* with z^f=1. The coordinates are a geometric progression with unit first term. Its trace test is therefore precisely

    1+z+...+z^(f-1)=0 mod p^l.

The w digit automatically has the same Frobenius eigencharacter (the ratio involving pi is F_p-valued). For each admissible z and each c there is one projective kernel: every geometric progression differs by a target unit.

There are g p^min(b,l) roots z. Those with z nontrivial mod p meet the trace test automatically. For z=1 mod p, LTE gives valuation b for the geometric sum, including z=1 itself. Exactly the p^min(b,l) roots reducing to 1 must therefore be removed if b<l. This proves the full formula and shows that deeper conductor can destroy Frobenius descent despite the same residual action and despite surviving inertia-invariant kernels.

## Exact finite replay of the remaining coefficient census

The following verifies the root and vector formulas independently of the symbolic reduction. 288 root cases, 31 exhaustive vector cases, 378342 admissible primitive vectors checked. These are coefficient-ring checks, not a rerun of the original Lean source or a numerical substitute for the field-jet proof.

```js
for(let p of [3,5,7,11])for(let l=1;l<=3;l++)for(let f=1;f<=24;f++){
 let M=p**(l+1),Q=p**l,roots=0,good=0;
 for(let z=1;z<M;z++)if(z%p){let a=1,s=0;for(let i=0;i<f;i++){s=(s+a)%M;a=a*z%M}if(a===1){roots++;if(s%Q===0)good++}}
 let b=0,k=f;while(k%p===0){b++;k/=p}let gcd=(a,b)=>b?gcd(b,a%b):a,g=gcd(f,p-1),t=p**Math.min(b,l);
 if(roots!==g*t||good!==(g-(b<l?1:0))*t)throw Error("root");
 if(M**f<=600000){
 let cnt=0,all=0;for(let n=0;n<M**f;n++){let a=[],x=n;for(let i=0;i<f;i++){a.push(x%M);x=Math.floor(x/M)}if(!a.some(y=>y%p)||a.reduce((s,x)=>s+x,0)%Q)continue;all++;for(let z=1;z<M;z++)if(z%p&&a.every((x,i)=>a[(i+1)%f]===z*x%M))cnt++}
 if(all!==(p**(f-1)-1)*p**(f*l-l+1)||cnt!==good*(M-Q))throw Error("vector")
 }
}
```

## Three historical connections

* [October tournament carousel normal basis / module shattering](https://github.com/eliottcassidy2000/math/commit/993de01394dea261c50d4bd9c992f8bfd1325ecc): the archived Frobenius cyclic-coordinate mechanism is literally the integral basis used here, with the extra trace character obstruction at finite precision.
* [June Brouwer/degree times SOS cyclotomic cubic](https://github.com/eliottcassidy2000/math/commit/718129660d2c3696c2f9b97e28d0d0a69b4bb35d): the independent cyclotomic trace sign can survive a magnitude certificate. Here the trace-zero condition likewise cannot be replaced by the norm or the fact that an eigenline exists.
* [July involution atlas and duality of the staircase](https://github.com/eliottcassidy2000/math/commit/5a7737a16569e8c4186856f9c4eaa1651b231a77): duality, grading and fixed lines are different faces of an action; here trace dual converts an invariant kernel into a character line, and the grading supplies exactly one wild boundary correction. No identification of the groups is assumed.

The odd exceptional collar a=(2l+1)p+2 has an additional midpoint product condition; not classified here. No assertion of existence of the global absolute shtuka or any global conjecture.
