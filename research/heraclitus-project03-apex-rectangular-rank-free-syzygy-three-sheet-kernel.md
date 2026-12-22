# Exact apex all-precision module, rectangular rank and the three-sheet kernel

2026-12-22. Builds on [Fermat's rational two-root recurrence](https://github.com/eliottcassidy2000/math/blob/a6dffbaa1884fd085bd902a3b863bf2cd1c55d85/research/fermat-binary-rational-recurrence-conditioned-branch-rank-and-physical-cost.md), [Neményi's conditional small-root rank](https://github.com/eliottcassidy2000/absolute-shtuka/commit/668e5768c45972593d4083c6b0b44590635d4bfb), and [Weil's explicit three-root column identity](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c19b0406f6bb0efcee95c6093c0f1e5c76f21584). No improvement of the concurrent [one-fifth edit-density certificate](https://github.com/eliottcassidy2000/absolute-shtuka/commit/603c59b175e712e986876dc869ec600dccbf76f2) is claimed; this is an exact all-precision algebra and rank theorem, not an edit-distance estimate.

Work over F2[t]. Write J=1+t+t², α=t(1+t), β=t²/(1+t). For the causal D-basis common-apex column generator G_l the explicit identity is

    J² G_l=1+t²+α^(l+2)+t² β^l.

Each physical formal column is t^i G_l. Keep starts i=0,...,S and ports l=0,...,L, with L,S nonnegative. A finite edit pattern is E(t,z)=sum_l E_l(t) z^l with binary coefficients of these indicated degrees. Its formal scalar response is f(E)=sum_l E_l G_l. The three named branch outputs are E(t,1),E(t,α),E(t,β), with scalar combination

    J² f(E)=(1+t²) E(t,1)+α² E(t,α)+t² E(t,β).

## 1. Free all-precision scalar kernel and unique principal-part normal form

For l>=1, put P_l=(1+t²+t α^(l+1))/J. This is a polynomial: modulo J, α=1 and numerator 1+t²+t=0. The identity gives

    (1+t)G_l + t² G_(l-1) = P_l G_0,     G_0=1.

To check multiply by J²: the β-root coefficients cancel exactly since (1+t)β=t², the constant is J(1+t²), and the α contribution is J t α^(l+1). No truncation or approximate root is used.

These relations R_l=(1+t)e_l+t² e_(l-1)+P_l e_0 form a free F2[t]-basis of the kernel of all-precision scalar response on L+1 ports, for arbitrary polynomial start weights. Indeed G_l has exact pole order l at t=1 for l>=1, with leading pole coefficient one, by its β term and J(1)=1. The highest nonzero port weight in any kernel element must be divisible by 1+t. Subtracting a polynomial multiple of R_l eliminates it and only changes lower ports. Induct until the leftover e_0 coefficient must be zero. Independence follows by the largest port.

More generally Euclidean division of E_l by 1+t from the top down gives a UNIQUE normal form: one constant binary coefficient per port l>=1, plus an arbitrary polynomial on e_0. Uniqueness again follows from the pole order at each remaining highest port. Thus the response image is exactly (1+t)^(-L) F2[t], with polynomial part and L marked principal-part bits. A finite low-prefix equality need not preserve those bits or the three branch outputs. This theorem makes the distinction literal.

## 2. Exact rectangular rank, including finite windows

All G_l have degree at infinity 2l (also G0=1). The response of a rectangular bank has pole order at most L and infinity degree at most S+2L, so rank at most S+3L+1. For each port l>=1 and each start i>=1, start with (t^i+1)G_l; its pole order has dropped. Cancel its remaining poles successively by CONSTANT multiples of G_j for j<l. This uses only physical start0 columns already in the rectangle. The resulting polynomial has leading degree EXACTLY i+2l, since all correcting lower port constants have degree <=2l-2. Together with G0 monomials of degrees 0,...,S, these polynomials attain each degree 0,...,S+2L if S>=2. They span all polynomials of that degree, and the L independent principal-part pieces G1,...,GL complete the whole allowed rational-function space.

Therefore the all-precision rectangular scalar rank is
    L+1, S=0;
    2(L+1), S=1;
    S+3L+1, S>=2.
For S=1 the degrees 3,5,...,2L+1 and the two G0 monomials, plus the L pole pieces, give full column rank. For S=2 rank is still full; only from S=3 onward does an all-precision scalar relation exist in this rectangle, with kernel dimension L(S-2).

For a w-bit truncation and S>=2, rank is exactly min(w,S+3L+1): multiply by the unit (1+t)^L and use all numerators of degree <=S+3L. Thus if w>=S+3L+1, no finite-window alias remains beyond the all-precision scalar kernel. If w is shorter, the additional discarded directions cost precisely the rank discrepancy. This concerns the stable formal coefficient chart; a finite physical characteristic matrix realizes these windows in its interior as in Shannon's D-basis proof, provided all used arcs remain valid (common apex >=L, retained coefficient indices >=L and long enough intervals). It does not claim the global finite determinant has an infinite tail.

## 3. Joint three-sheet hidden information

Over F2(t) the three evaluations vanish together iff E is divisible by (z+1)(z+α)(z+β). Clearing the primitive denominator gives the exact polynomial kernel generator

    Q=(z+1)(z+t+t²)((1+t)z+t²).

Each factor is primitive in F2[t][z]; by Gauss, any polynomial E vanishing on the specified roots is divisible by the product of the corresponding primitive factors already in F2[t,z]. Degrees in t and z add under multiplication (the coefficient ring in the other variable is a domain). If a chosen set of sheet factors has total bidegrees (a,b), its rectangular simultaneous evaluation kernel therefore has dimension

    (S-a+1)_+ (L-b+1)_+.

This exact rank table includes:
    constant only: (a,b)=(0,1)
    dominant only or small only: (2,1)
    constant plus dominant (or small): (2,2)
    dominant plus small: (4,2)
    all three: (4,3).

For S>=4,L>=3 the joint all-sheet rank is 3S+4L-5, whereas the scalar one is S+3L+1. Hence the number of independent all-precision branch directions invisible to the scalar output is exactly 2S+L-6. Conditional small-root rank at fixed *entire* dominant response is S+2L-3, and fixing the constant response as well reduces this rank to S+2L-5. These are for the whole rectangle, not for the finite equal-prefix plateau module in Neményi's different chart.

For S=2 all scalar and all joint reads are injective. For S=3 the three-sheet map is injective but exactly L independent scalar relations remain; none can be neutral separately on all branches. For illustration, L=53,S=28 has 1,566 physical columns, all-precision scalar rank 188, all-precision three-sheet rank 291; precisely 103 branch directions are invisible to the scalar. At a 54-bit interior read scalar rank is 54. Rank is not minimum edit cost. The explicit syzygy basis is an algebraic equality of responses and must still be priced by the actual Hamming weight of its rectangular representative in any guard search.

## 4. Source crosswalk and three archive lenses

The current original and reading-edition pins were re-read: [original M40951 lines 11–16](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M40951.lean#L11-L16), [reading edition lines 17–22](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/Roth/R/RecurrenceZeroPeriodicityConstants.lean#L17-L22). Their identical companion characteristic and recurrence definitions are exact; this is a structural statement about permitted marked matrices realizing that same characteristic. Preserving exact integer coefficients via the existing CRT lift preserves the actual multiplicities in M24575. No formal source rebuilding is claimed.

- [June THM-438 pole denominator](https://github.com/eliottcassidy2000/math/blob/e57e816ea8b59a330a333d6ea2b7c8f248251e08/01-canon/theorems/THM-438-paley-cluster-integrals-are-catalan.md): distinguish a genuine denominator proof from a guessed numerator. Here G_l's pole order is exact, and infinity degree and pole order together determine the whole rectangular rank.
- [THM-3404 factorized Danielewski principal parts](https://github.com/eliottcassidy2000/math/blob/694e542bcd0f6694fb7813200297842944fdfd8c/01-canon/theorems/THM-3404-factorized-danielewski-principal-parts-and-finite-cover-obstruction.md): regularity after pole cancellation is an actual module, not a count of observed fibers. The present one-prime principal parts are cleared by a triangular free syzygy basis; no Keller implication is imported.
- [July S234 bivariate RatFunc Gauss lemma](https://github.com/eliottcassidy2000/math/blob/384b2c4ab0c01c08051983879378f4b493dbbf9e/04-computation/lean/TournamentH7/TournamentH7/GMC2PhiIrreducible.lean): fraction-field divisibility must descend to primitive polynomial generators before degree budgets apply. Here the three linear root factors descend by the same elementary primitivity mechanism (not irreducibility of that other polynomial).

Principia/collatz and all original/reading-edition source pins checked unchanged in the scheduled pass. No global absolute-shtuka reconstruction follows from these finite-coordinate modules.

## Exact replay

304 rectangular banks, 1,824 exact sheet-rank checks, 1,862 finite-prefix rank checks and 100 free syzygy identities. All calculations are BigInt polynomial XOR or exact binary elimination.

```js
function mul(a,b){let r=0n;while(b){if(b&1n)r^=a;a<<=1n;b>>=1n}return r}function div(a,b){let r=0n,d=b.toString(2).length;while(a&&a.toString(2).length>=d){let j=BigInt(a.toString(2).length-d);r^=1n<<j;a^=b<<j}if(a)throw Error("nondivisible");return r}function rank(vs){let b=new Map();for(let x of vs)while(x){let k=x.toString(2).length-1;if(b.has(k))x^=b.get(k);else{b.set(k,x);break}}return b.size}let count=0,readChecks=0,prefixChecks=0;for(let L=0;L<=18;L++)for(let S=0;S<=15;S++){let den=[1n],al=[1n];for(let l=1;l<=L+2;l++){den.push(mul(den.at(-1),3n));al.push(mul(al.at(-1),6n))}let scalar=[],sheets=[[],[],[]],joint=[],primSmall=[],fixedPrimConst=[],W=BigInt(4*L+2*S+20);for(let l=0;l<=L;l++){let a=al[l],b=den[L-l]<<BigInt(2*l),g=mul(5n^al[l+2],den[L])^(b<<2n);for(let i=0;i<=S;i++){let d=BigInt(i),x=1n<<d,y=a<<d,z=b<<d;scalar.push(g<<d);sheets[0].push(x);sheets[1].push(y);sheets[2].push(z);joint.push(x^(y<<W)^(z<<(2n*W)));primSmall.push(y^(z<<W));fixedPrimConst.push(x^(y<<W))}}let total=(S+1)*(L+1),R=rank(scalar),want=S===0?L+1:S===1?2*(L+1):S+3*L+1;if(R!==want)throw Error("scalar");let prod=(a,b)=>Math.max(0,S-a+1)*Math.max(0,L-b+1);for(let [arr,a,b] of [[joint,4,3],[primSmall,4,2],[fixedPrimConst,2,2],[sheets[1],2,1],[sheets[2],2,1],[sheets[0],0,1]]){if(rank(arr)!==total-prod(a,b))throw Error("joint");readChecks++}if(S>=2)for(let w of [1,2,5,11,Math.max(1,want-1),want,want+4]){let mask=(1n<<BigInt(w))-1n;if(rank(scalar.map(x=>x&mask))!==Math.min(w,want))throw Error("finite");prefixChecks++}count++}let syz=0,L=100,den=[1n],al=[1n];for(let j=1;j<=L+2;j++){den.push(mul(den.at(-1),3n));al.push(mul(al.at(-1),6n))}let g=Array.from({length:L+1},(_,l)=>mul(5n^al[l+2],den[L])^(den[L-l]<<BigInt(2*l+2)));for(let l=1;l<=L;l++){let P=div(5n^(al[l+1]<<1n),7n);if(mul(3n,g[l])^(g[l-1]<<2n)^mul(P,g[0]))throw Error("syz");syz++}return {count,readChecks,prefixChecks,syz}
```
