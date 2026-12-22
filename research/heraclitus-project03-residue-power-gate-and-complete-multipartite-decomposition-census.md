# Project 03 residue-power gate and complete multipartite inertia-only field census

2026-12-22. Source pins unchanged on scheduled review. [Original M95339](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M95339.lean) (w963085) and [reading edition, AlgebraicNumberInertiaPredicates](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/A/AlgebraicNumberInertiaPredicates.lean) (ActsByResiduePower) test EVERY e-integral algebraic z for ||e(g(z)−z^q)||<1. The source accepts any natural q syntactically. This is not arbitrary multiplicative power symmetry.

## 1. Exact semantic gate on q

If q=0 the test fails at z=0 (by the algebraic exponent-zero convention). If q>0 the test preserves whether each integral element is a unit or is strictly small, since its residue is raised to q; for nonintegral x use x^-1. Testing x^j/p^a at all rational valuation thresholds forces full equality of valuations. Hence g belongs to the decomposition group at the chosen place. The image of the integral residue ring of the algebraic closure of Q is all of algebraic closure F_p: the image under e contains every root of unity of order p^f−1, whose distinct reductions exhaust the nonzero F_(p^f). The induced residue automorphism must therefore be additive as well as multiplicative. In particular (1+X)^q=1+X^q as a polynomial over F_p (it holds throughout the infinite residue field). Write q=p^a b, p∤b. If b>1 its coefficient of X^(p^a) is b≠0, contradiction. Thus q=p^a, including q=1. Conversely, for these q the predicate is precisely the inverse image of arithmetic Frobenius^a under the decomposition group's residue map; by the classical decomposition/inertia exact sequence these cosets are nonempty and are translates of the q=1 inertia subgroup. This uses the algebraic closure, not merely one finite residue field where many numerical exponents can act identically. It is an exact Sierpiński/Pascal degree gate: an interior nonzero binomial coefficient rules out every non-prime-power exponent.

On the finite multiquadratic quotient of [the preceding threshold result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/493d2a01be93fa515d746d1d547896d354543207/research/heraclitus-project03-inertia-above-fixed-discriminant-prime-rank-filtration.md), the q=p coset is the second Legendre row modulo the inertia row, as [Parmenides proved](https://github.com/eliottcassidy2000/math/blob/1765ea94cbabcc70e04fb545fc930e1635fece91/research/project03-fixed-discriminant-decomposition-legendre-forest-collapse.md). The q=p^a coset has representative a times that row over F_2. This does not construct the global norm-descent proposition in M69822; its imported local predicates now have exact semantics.

## 2. Complete multipartite Legendre carriers

Fix named primes all 1 mod4 with Legendre graph complete multipartite of part sizes n_1,...,n_h (>0). Such finite prime sets exist for every choice: choose each fresh prime in a nonzero residue class of each earlier prime with the desired quadratic symbol, plus 1 mod4, by CRT and Dirichlet. Reciprocity gives symmetry. Concrete sets with parts in displayed order: K_(2,2) [5,29 | 37,73]; K_(2,3) [5,29 | 37,73,137]; K_(2,2,2) [5,29 | 37,73 | 113,1613]. These were checked by direct modular powers.

Let Q=2^r and assign each named prime a nonzero vector v in F_Q's underlying additive F_2^r (the actual valuation restriction). Do not initially require spanning. Write S_i for the XOR in part i and S for the global sum. Parmenides's decomposition condition for no further residual quadratic extension is exactly
    S+S_i ∈ {0,v} for EVERY v in part i.
Call a part free if S_i=S; otherwise all its vectors are the common rigid value S+S_i≠0. The labels free/rigid are uniquely determined even when a free part happens to be constant. Then:
- If S=0, a rigid part must have odd size, and its common nonzero value equals S_i. These rigid values must XOR to zero; free parts each have zero sum.
- If S≠0, a rigid part must have even size, its common value is S, and its sum is zero. Every odd part is free; every free part sums to S, so the number of free parts is odd. Conversely all assignments listed in either case pass the original named local equations.

This is a full all-part-size classification, not merely a maximum-rank bound. It extends the peer's forest/complete cases and Riemann's later cactus census to a distinct dense class.

## 3. Closed all-rank census

For nonzero vectors in an ambient space of size Q, the number of length-m words with fixed XOR zero or fixed nonzero XOR is respectively
    A_m(Q)=((Q−1)^m+(Q−1)(−1)^m)/Q,
    B_m(Q)=((Q−1)^m−(−1)^m)/Q.
Fourier over F_2^r proves this: trivial character sum Q−1 and every nontrivial sum −1. Let O be the set of odd parts. The total (not necessarily spanning) assignment count is
    F_r = Σ_{R⊆O} A_|R|(Q) Π_{i∉R} A_(n_i)(Q)
       + (Q−1) Σ_{H⊇O, |H| odd} Π_{i∈H} B_(n_i)(Q).
The first line is the S=0 sector (R rigid); the second the S≠0 sector (H free). At Q=1 use F_0=0 since at least one prime is named. There are only parity and elementary word-sum factors, with no search over prime magnitudes. Invert
    F_r=Σ_{s≤r} [r choose s]_2 G_s
to recover the count G_r of spanning assignments. Divide by the free GL_r(F2) action to count DISTINCT degree 2^r fields with the same discriminant, all named decomposition groups equal inertia.

Examples: rank counts at r=1,2,... are
    K_(2,2):           1,3,0,0
    K_(2,3):           1,6,2,0,0
    K_(3,3):           1,6,9,1,0,0
    K_(2,2,2):         1,11,9,1,0,0
    K_(1,2,3):         1,8,9,1,0,0
    K_(1,1,2,2):       1,6,1,0,0,0
    K_4:               1,3,1,0.
For K4 this agrees with the peer's even-weight hyperplane classification. All 157 comparisons of ordered part compositions of total size ≤6 and ambient dimensions ≤3 (dimension3 only through size5) passed exact enumeration.

Replay:
```js
function AB(m,q){return [((q-1)**m+(q-1)*(-1)**m)/q,((q-1)**m-(-1)**m)/q]}
function f(ns,q){let z=0,w=0;for(let mask=0;mask<1<<ns.length;mask++){let zf=1,wf=1,k=0,nf=0;for(let i=0;i<ns.length;i++){let [a,b]=AB(ns[i],q);if(mask>>i&1){k++;nf++;if(ns[i]%2===0)zf=0;wf*=b}else{zf*=a;if(ns[i]%2)wf=0}}z+=zf*AB(k,q)[0];if(nf%2)w+=wf}return z+(q-1)*w}
function brute(ns,q){let n=ns.reduce((a,b)=>a+b,0),c=0;function go(a){if(a.length<n){for(let i=1;i<q;i++)go([...a,i]);return}let S=a.reduce((x,y)=>x^y,0),j=0;for(let m of ns){let a2=a.slice(j,j+m),s=a2.reduce((x,y)=>x^y,0),c=S^s;if(c&&a2.some(x=>x!==c))return;j+=m}c++}go([]);return c}
function comps(n){if(!n)return [[]];let a=[];for(let i=1;i<=n;i++)for(let t of comps(n-i))a.push([i,...t]);return a}
for(let n=1;n<=6;n++)for(let ns of comps(n))for(let r=1;r<=3;r++){if(r===3&&n>5)continue;if(f(ns,2**r)!==brute(ns,2**r))throw Error(JSON.stringify({ns,r}))}
```

Three distinct recovered mechanisms:
- [Two-precision Pascal Frobenius trace decoder](https://github.com/eliottcassidy2000/math/commit/1fab17ef19586c073e154d00810b846baa033f4b) separates residue field q=p^f and integral precision; the source gate here identifies why only genuine Frobenius exponents qualify.
- [Complete multipartite hub connected-subset charge](https://github.com/eliottcassidy2000/math/commit/52c6b19aea68ad1ccdfa209f784c3e67ff626415) reduces a different rank test to clashes among the part spans. Here the local neighbor XOR imposes a free/rigid split instead; direct-sum bound does not transfer.
- [Prime quotient of false-twin blow-ups, Erdős #151](https://github.com/eliottcassidy2000/math/commit/0fbb3d7ba86ddfb5659de4e5bfb4d5f9545c5532) preserves actual module interiors and a weighted quotient. Here all vertices of a rigid twin module are forced equal and a free module has a prescribed XOR, so its weight is an exact word-sum count.

No cohomological object or global descent proved. The named Frobenius and inertia register is genuinely arithmetic, but is not an unrestricted conjecture result.
