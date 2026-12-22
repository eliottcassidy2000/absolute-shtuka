# Cyclic Cauchy mixed Smith spectrum and cross-prime phase coloring

December 22, 2026. Extend [Heraclitus's actual Project03 finite-Galois return crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc60749bb3a5712d11bdc32b269667a12adc2b9c/research/heraclitus-project03-galois-exact-projective-return-prime-power-probes-discriminant.md) and [our mixed-residue Smith calculus](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d219b4663b49718ef5c724795162904814fb64f/research/gauss-project03-mixed-residue-tree-cauchy-smith-calculus.md). Fermat independently derived the one-orbit scalar Smith staircase today, and Cauchy obtained a nested-minor flag by convex flow for arbitrary residue trees. Here the mixed cyclic case has a closed form and identifies a cross-place phase conflict that no one locally optimal flag can erase.

## 1. Closed form for the mixed pair of cyclic orbits

Let g be an isometry of an integrally valued DVR, and take two finite integral orbits z_i=g^i z_0 (length r), y_j=g^j y_0 (length s). The Cauchy matrix is A_ij=prod_(l!=i)(z_l-y_j). Write r_h,s_h for their reduction periods modulo pi^h. Let H be the largest h>=1 at which the two reduction orbits intersect (H=0 if none, H=infinity if they are identical actual orbits). At any shared level the two entire reduced orbits coincide, so r_h=s_h. Fix an alignment t such that y_t=z_0 modulo pi^H, or exact equality if H=infinity.

For 0<=k<=min(r,s) let D_k be the valuation of the k-minor determinantal ideal. Put E_t(k)=t*C(floor(k/t),2)+(k mod t)*floor(k/t), the least pair collision count when k points are assigned to t balls. Then

 D_k = k A + sum_(h>H) [E_(r_h)(k)+E_(s_h)(k)],
 A = sum_(1<=h<=H) (r/r_h-1).

Equivalently the k-th Smith exponent, k>=1, is

 lambda_k = A + sum_(h>H) [floor((k-1)/r_h)+floor((k-1)/s_h)].

Every minimum is attained by the SAME nested flag I_k={0,...,k-1}, J_k={t,...,t+k-1} cyclically (column ordering immaterial).

Proof: for each shared ball N=r/r_h is the total red occupancy. The mixed cost C(a,2)+C(b,2)+(N-a)b equals C(a-b,2)+(N-1)b. The signed binomial C(n,2)=n(n-1)/2 is nonnegative for every integer, with equality at n=0 or1. Since total selected red and blue counts agree, equality of the summed signed terms requires all a=b. Consecutive aligned exponents give precisely this at every shared level. The lower bound is k(N-1). Above H the reduced orbits are disjoint, so the cost separates. For either color, distributing k points among the reduction period's equally-sized balls gives the convex occupancy lower bound E; consecutive exponents attain it for all periods at once. The formula for increments follows by adding one point. Exact coincidence is harmless in this flag because matching selected blue and red sets avoid the unselected-red/selected-blue zero factor. All infinite sums have finitely many nonzero terms.

If the original product includes additional unselected red g-orbits, their contribution across each blue residue ball is constant by g-transitivity. Thus add to A the sum over depths of the number of these additional red points per blue ball; if an additional red equals a blue point, every column is identically zero. This retains Heraclitus's full ambient conjugate product when only one orbit is used for eligible rows.

This also yields the scalar Vandermonde consecutive-orbit rule, with e(k)=sum_h E_(r_h)(k) and incremental d_k=sum_h floor((k-1)/r_h). Cross-unit case H=0 simply adds two such lists. Exact matching orbits yield uniform exponents A, the per-row derivative valuation, not the generally nonuniform scalar Vandermonde list.

### Actual cyclotomic example

In Q_5(zeta_125), normalize v(zeta_125-1)=1. g sends zeta to zeta². Red orbit of zeta has length 100 and reduction periods 1 through depth1, 4 at depths2..5, 20 at depths6..25, 100 thereafter. Blue orbit of zeta^5 has length20 and periods 1 at depths1..5, 4 at depths6..25, 20 thereafter. Every red-blue difference has valuation1, so H=1. For k=1,...,20,

 lambda_k=99+4(k-1)+24 floor((k-1)/4).

Thus worst loss is271, total3700, and the exact sequence is [99,103,107,111,139,143,147,151,179,183,187,191,219,223,227,231,259,263,267,271]. Compare the red discriminant valuation 27500 and scalar maximum275: neither is this mixed rectangular cost. With blue orbit zeta+5, all points match through depth v(5)=100, beyond all within-orbit collisions, hence every mixed exponent is275.

## 2. Cross-place simultaneous optimum is a graph coloring

Assume a finite collection of g-stable DVRs on the same two cyclic orbits and the scope of the theorem above at each. At each place P the maximum shared precision H_P gives a congruence t=a_P mod d_P, where d_P=r_(H_P)=s_(H_P), dividing gcd(r,s); when H_P=0 use d_P=1. If identical orbits, use exact alignment modulo r. For a single global consecutive phase flag to attain all local budgets, these congruences must be simultaneously satisfiable. In fact the requirement is necessary for ANY single nested flag, because already at k=1 matching the selected row and blue column is necessary at every shared level, so j-i must satisfy every congruence. Conversely simultaneous CRT gives one consecutive flag attaining every minor minimum.

For robustness use a bank of consecutive phase flags and require each place to attain its entire local spectrum in at least one flag. Construct conflict graph on the places, edge when a_P != a_Q modulo gcd(d_P,d_Q). The **exact minimum number of flags is its chromatic number**. A single phase handles precisely a compatible collection; every pairwise-compatible collection has a common generalized CRT solution. A coloring gives that many flags; any covering bank assigns each place to a flag, giving a coloring. The same lower bound holds for arbitrary named flags that must attain all levels locally, since each such flag has one rank-one phase. This is not a statement about a bank that may pool different minors at different ranks, or about using arbitrary linear combinations of charts.

### Actual quadratic obstruction (two places, two flags)

K=Q(sqrt2), g conjugation, z_0=sqrt2, y_0=15+4sqrt2. The inert primes 3 and 5 are both g-stable. At 3, y_0 matches z_0 modulo3, and not modulo9; at 5, y_1=15-4sqrt2 matches z_0 modulo5, and not modulo25. Both reduction periods are2. Thus the local alignment conditions are t=0 mod2 and t=1 mod2. Each local rank-one optimum is0 but no single named rank-one minor is a unit at both places. The full Cauchy matrix determinant is a unit at both. The optimal two-flag bank is exactly the two signs; there is no contradiction in full rank or ordinary trace. This is a literal local/global tradeoff, not an absolute shtuka obstruction.

### Every finite graph occurs at actual unramified places

For a finite simple graph G with at least one edge assign distinct auxiliary primes ell_e to edges and r=product ell_e. For each vertex v let d_v=product of incident ell_e (1 if isolated); choose a_v by CRT, residue 0 at the lower endpoint and 1 at the upper endpoint of each edge, using a fixed ordering. The congruence conflict graph is exactly G, because nonadjacent vertices have coprime d's. It can be realized by genuinely integral algebraic-number orbits, not just a formal list of modular labels.

Choose a prime L congruent to1 mod r (Dirichlet). The unique degree-r subfield K of Q(zeta_L) is cyclic. Fix a generator g of Gal(K/Q). Choose distinct inert rational primes p_v in a primitive-root residue class mod L, again by Dirichlet. For the standard cyclotomic splitting law see [Sharifi's cyclotomic field notes](https://math.ucla.edu/~sharifi/notes/iwasawa-ch04.pdf), or [Columbia algebraic number theory lecture](https://www.math.columbia.edu/~gyujinoh/Spring2024/ANT.pdf#page=63). At each p_v the residue field is F_(p_v^r), g acts as a generator of its Galois group, and there exists a residue x_v of exact orbit length d_v (e.g. a generator of the degree-d_v subfield; for d=1 choose any element of F_p). Prescribe z_0 mod p_v to be x_v, and y_0 mod p_v to be g^(-a_v)x_v. Choose a lift of z_0 modulo p_v²; among the p_v^r lifts of the prescribed y_0 residue avoid all at most r conjugates of z_0 at precision two. The strict inequality p_v^r>r guarantees this. Apply integral CRT in O_K to realize both families modulo every p_v²; by varying lifts in the product ideal along a primitive integral element, avoid the finitely many proper fixed-space equations and the finitely many orbit equalities. Thus both actual elements can have full period r, and at each designated p_v the common reduction orbit lasts exactly one depth with required alignment a_v mod d_v.

Therefore any finite conflict graph occurs for a pair of actual primitive integral orbits at selected unramified places. For the triangle, choose r=30, L=31, inert primes3,11,13 (all have multiplicative order30 modulo31), moduli6,10,15 with residues0,5,1 respectively. Every pair conflicts, three named flags needed. No claim that undesignated places impose no further conditions; the graph realization and exact coloring concern the specified finite place set. This is a structural universality theorem, not a complexity lower bound for a chosen encoding of number fields or a global section proof.

## Exact replay

function v(a,p){a=Math.abs(a);if(a===0)return Infinity;let n=0;while(a%p===0){n++;a/=p}return n}
function choose(n,k){let a=[];function go(i,s){if(s.length===k){a.push(s);return}for(let j=i;j<=n-k+s.length;j++)go(j+1,[...s,j])}go(0,[]);return a}
function det(A){if(!A.length)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
function vb(a,p){if(a===0n)return Infinity;let n=0;while(a%BigInt(p)===0n){a/=BigInt(p);n++}return n}
function calc(z,y,p,m){let r=z.length,s=y.length,L=Math.min(r,s),H=0,common=[],red=[],blue=[];for(let h=1;h<=m;h++){let q=p**h,R=new Set(z.map(x=>x%q)),S=new Set(y.map(x=>x%q));red.push(R.size);blue.push(S.size);let shared=[...R].some(x=>S.has(x));if(shared){if(R.size!==S.size||[...R].some(x=>!S.has(x)))throw Error("not cyclic");H=h}}
 let e=(k,t)=>{let a=Math.floor(k/t),b=k%t;return t*a*(a-1)/2+b*a};let D=Array.from({length:L+1},(_,k)=>red.reduce((v,t,i)=>v+(i<H?k*(r/t-1):e(k,t)+e(k,blue[i])),0));return {D,H,red,blue}}
function brute(z,y,p){let A=z.map((_,i)=>y.map(c=>z.reduce((s,t,j)=>i===j?s:s*BigInt(t-c),1n)));return Array.from({length:Math.min(z.length,y.length)+1},(_,k)=>Math.min(...choose(z.length,k).flatMap(I=>choose(y.length,k).map(J=>vb(det(I.map(i=>J.map(j=>A[i][j]))),p)))))}
function orbit(x,g,q){let a=[x],t=x*g%q;while(t!==x){a.push(t);t=t*g%q}return a}
function energy(z,y,p,I,J){let r=0;for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)r+=v(z[I[i]]-z[I[j]],p);for(let i=0;i<J.length;i++)for(let j=i+1;j<J.length;j++)r+=v(y[J[i]]-y[J[j]],p);for(let i=0;i<z.length;i++)if(!I.includes(i))for(let j of J)r+=v(z[i]-y[j],p);return r}


Enumerate every multiplicative orbit in Z/p^mZ for p=2,3,5 and m=2,3 and units g, keep lengths<=5, take all ordered orbit pairs. For each compute D by formula, independent exact determinant valuations for all minors, and the aligned consecutive flag. Residue representatives have no pair collisions beyond m apart from exact coincidences, and multiplication is a permutation preserving their valuation distances. 92,026 exact determininantal minima and 56,034 aligned flag checks agree. A separate 1,000+ randomized small orbit test adds 3,025 minima and 1,964 flag checks. Sample cyclotomic exponent sequence and primitive root checks are direct.

## Archive bridges

* [March Kaprekar 6174 prime-position geometry](https://github.com/eliottcassidy2000/math/commit/45aa79d996c5eeeb8a6b0a246a8a1042256b0efb): all six assignments of exponents to 2,3,7 are explicitly distinguished. Here the edge-prime assignment labels independently selectable conflict coordinates; swapping phase labels changes the problem.
* [June signed lonely-runner shell matching and CM](https://github.com/eliottcassidy2000/math/commit/fffb7457518232b4d2922e0b6f094314be7b5d67): its signed zero-clock count is a graph cut on named conjugate partners; here local relative signs give a literal incompatibility graph, no assumption of matching prior.
* [July wide-spread LRC occupancy transfer](https://github.com/eliottcassidy2000/math/commit/b4c92f469e7b5c14ebb6fe4024a631d2304c515b): full miss-count vector rather than the scalar mass enables a recurrence. Here uniform cyclic occupancy gives the exact convex pair energy and then a named phase flag.

The mixed local spectrum and simultaneous phase bank are different layers of the determinant budget. The graph theorem supplies a precise reason a global compatibility axiom cannot be inferred from independent local rank minima. The source uses ordinary trace; we have not established global geometric coefficients or a new Lean build.
