# Three saturated skipped clocks can carry genuine tame p-primary torsion

2026-12-22. Answers the nonunimodularity frontier in [Riemann's two-clock maximum-weight forest theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a55fcd36fdbf1d3a7391cf5df2af4a6f1d1bd40/research/riemann-project03-two-skipped-clocks-graphic-matroid-full-smith.md), using [Heraclitus's saturated packet/coset indicator law](https://github.com/eliottcassidy2000/abstract-structures/blob/ff80ec7e570915ae65b7dfb836b94e2b638d295a/abstract-concepts/project03-skipped-progression-polygon-coset-full-smith.md).

**Result.** Three fully saturated skipped clocks on actual prime-field Teichmüller roots can have rational rank equal to the number of remaining roots, yet leave a nontrivial cyclic residue p-primary factor. At p=1,165,057, base polygon q=2, with 76 remaining roots of depth 2 and three coset clocks, the residual group is exactly Z/p (not zero or a surviving depth-two factor). Moreover for any fixed positive exponent pattern b_1,...,b_h and any fixed q≥2, infinitely many tame primes admit a three-clock bank leaving exactly the prescribed group ⊕ Z/p^{b_i} after the first q pivots. Thus no universal graphic-like greedy deletion or pure residue-rank rule can price three saturated clocks.

## 1. Realize arbitrary grounded three-partite relations in the cyclic field

Write n=p−1. Pick pairwise coprime m_1,m_2,m_3 with q m_1 m_2 m_3|n. Let g_i=n/m_i, w_i=g_i/q. A root z=ζ^e, ζ a primitive n-th Teichmüller root, has coset label e mod m_i at clock i, and label 0 is its blind coset. The first q roots are the regular polygon μ_q (a=1). For any nonzero triple of labels (x,y,z), CRT gives one exponent e in [0,m_1m_2m_3). Distinct triples give distinct roots; none belongs to the pivot polygon, since such roots have all labels zero. Thus every finite simple three-partite relation matrix with one possible mark per shore, using literal 0 in absent shores, can be embedded in this model.

After the q deepest unit pivots, the shifts g_iℓ for ℓ=1,...,v_i, where v_i is the number of visible occupied cosets, span precisely the coset indicator columns of shore i: the residual values are Y^ℓ−1, Y=z^{g_i}. Factor Y−1 on visible cosets (a unit); the remaining polynomial columns have consecutive degrees with monic leading coefficient. Vandermonde on distinct nonzero residues is a unit. Therefore the remaining read lattice is exactly the column span of the grounded three-partite incidence matrix A, not its rational approximation.

## 2. An addition compiler with exactly one nonunit Smith factor

Use symbols X_i,Y_j,Z_k in the three shores; zero in a shore is the blind reference. Start with X_1=t, Z_1=−t, Y_1=t, from relations X_1+Z_1=0, Y_1+Z_1=0. Read the binary digits of a positive target H after the leading one. With current X=x and negative copy Z=−x:

* create a fresh Y=x using Y+Z=0 (reuse Y_1 for the first doubling);
* introduce Z'=−2x by X+Y+Z'=0, and X'=2x by X'+Z'=0;
* when the next bit is one, introduce Z''=−(X'+t) by X'+Y_1+Z''=0 and X''=X'+t by X''+Z''=0.

After the last bit impose the one extra relation X_final=0. All relations use at most one distinct variable per shore and one new variable with coefficient one until the terminal cap. All noncap relations successively eliminate their newly introduced variable by integral unit operations, leaving a free cyclic seed. Finally Ht=0. Thus if there are R variables, there are R rows and Smith list (1 repeated R−1,H), up to transposition. No shared nonblind variable between separate circuits is needed.

For H=p^b, put all R embedded nonpivot roots at the same depth D≥b; the polygon pivots are deeper than D. The quotient of (Z/p^D)^R by the indicator columns is exactly Z/p^b. Choosing disjoint sets of variable labels for several circuits gives the direct sum of the corresponding factors; their only common marks are the omitted blind labels. Taking D>max b_i makes the surviving factors strictly intermediate depths.

## 3. An actual tame prime bank

Take
```
p=1165057, p−1=24·32·37·41, q=2
(m1,m2,m3)=(32,37,41)
(g1,g2,g3)=(36408,31488,28416)
(w1,w2,w3)=(18204,15744,14208).
```
(The equality p−1=24·32·37·41 is exact.) The prime is trial-divided; 5 is a primitive root mod p, since its powers at (p−1)/r are nontrivial for every prime r∈{2,3,37,41}. Its Teichmüller lift modulo p² is 958324625697. H=p has binary word 100011100011100000001, and the compiler uses (28,20,28) visible labels, hence 76 roots and 76 saturated skipped shifts. All 76 CRT exponents are different, nonzero, and less than 48544. With pivots ±1 at depth 3 and these 76 at depth 2 the local quotient is Z/p. All three families are saturated; the individual polygon labels, roots and shifts are physically compatible.

Exact independent replay: the indicator integer determinant is +1165057 by Bareiss. Evaluate the original 78-by-78 unit-root bank modulo p²; unit elimination leaves 77 unit pivots and the last scalar 503889482614 = p·432502, with 432502 nonzero modulo p. This confirms the tame p-torsion in the original clock values, not just in an abstract incidence design.

```js
const p=1165057, mods=[32,37,41], g=mods.map(m=>(p-1)/m), N=mods.reduce((a,b)=>a*b,1);
const rows=[[1,0,1],[0,1,1]];
let nx=1,ny=1,nz=1,x=1,z=1,bits=p.toString(2);
for(let i=1;i<bits.length;i++){
 let y=1;if(i>1){y=++ny;rows.push([0,y,z]);}
 let zp=++nz,xp=++nx;rows.push([x,y,zp],[xp,0,zp]);x=xp;z=zp;
 if(bits[i]==="1"){let za=++nz,xa=++nx;rows.push([x,1,za],[xa,0,za]);x=xa;z=za;}
}
rows.push([x,0,0]);
const counts=[nx,ny,nz],E=rows.map(t=>{for(let e=0;e<N;e++)if(t.every((v,j)=>e%mods[j]===v))return e;throw Error("CRT")});
if(rows.length!==76||new Set(E).size!==76||E.includes(0))throw Error("addresses");
for(let r=2;r*r<=p;r++)if(p%r===0)throw Error("prime");
const P=BigInt(p),M=P*P,n=P-1n;
function pow(a,e,m){let z=1n;while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n}return z;}
for(let r of [2n,3n,37n,41n])if(pow(5n,n/r,P)===1n)throw Error("primitive");
const Z=pow(5n,P,M);if(pow(Z,n,M)!==1n)throw Error("teich");
const roots=[1n,M-1n,...E.map(e=>pow(Z,BigInt(e),M))];
const shifts=[0,1,...g.flatMap((s,i)=>Array.from({length:counts[i]},(_,j)=>s*(j+1)))];
let B=roots.map(r=>shifts.map(k=>pow(r,BigInt(k),M)));
function inv(a,m){let x=1n,y=0n,b=m;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("unit");return (x%m+m)%m}
let rank=0;
for(let k=0;k<B.length;k++){let f=null;for(let i=k;i<B.length&&!f;i++)for(let j=k;j<B.length;j++)if(B[i][j]%P!==0n){f=[i,j];break;}if(!f)break;let [i,j]=f;[B[k],B[i]]=[B[i],B[k]];for(let a of B)[a[k],a[j]]=[a[j],a[k]];let v=inv(B[k][k],M);for(let j=k;j<B.length;j++)B[k][j]=B[k][j]*v%M;for(let i=k+1;i<B.length;i++){let b=B[i][k];for(let j=k;j<B.length;j++)B[i][j]=(B[i][j]-b*B[k][j]+M*M)%M;}rank++;}
if(rank!==77||B[77][77]!==503889482614n||B[77][77]%P!==0n)throw Error("Smith tail");
```

## 4. Infinitely many tame examples, arbitrarily prescribed residual exponents

Fix q and the finite list of positive b_i. For large integer u take m_1=2^u, m_2=2^u−1, m_3=2^u+1, pairwise coprime. Choose the least prime p≡1 mod q m_1m_2m_3. [Linnik's theorem, as stated in Xylouris's primary paper](https://arxiv.org/abs/0906.2749) supplies a polynomial upper bound with an absolute exponent in the modulus; thus log p=O_q(u). The circuit for H=p^{b_i} uses O(b_i log p) fresh variables, so the total needed in each shore is eventually strictly below its available m_j−1. CRT embeds the circuits; the preceding integral and depth arguments are unchanged. These primes are unbounded since each exceeds the increasing modulus. This is unconditional using the proved Linnik theorem. No assertion of every p, minimal p, or that the actual released Lean ambient bank must contain these particular marked roots.

## Three archive mechanisms

* [Fermat's three-site unread torsion compiler](https://github.com/eliottcassidy2000/math/blob/3af7a4e9f572cced0f85cd25b73284e7383777b2/research/fermat-gilbreath-three-site-unread-torsion.md): encode a binary integer by unit addition gates and a final cap. Here the crucial extra constraint is that each gate has at most one label on each of three fixed shores, and CRT makes that constraint realizable by actual tame roots.
* [Hodge–Mumford marked ruling circuit compression](https://github.com/eliottcassidy2000/math/blob/3af7a4e9f572cced0f85cd25b73284e7383777b2/research/hodge-mumford-fermat-ruling-four-russians-marked-extension-compression.md): unary integral elimination and transposition of an addition circuit preserve the uncapped free generators. Here that identifies the incidence determinant rather than just its rank modulo p.
* [December tournament deficit CRT interaction](https://github.com/eliottcassidy2000/math/blob/3af7a4e9f572cced0f85cd25b73284e7383777b2/05-knowledge/results/tournament_deficit_grh_crt_interaction_20261208.md): the product of three modular addresses has a nontrivial joint layer missed by proper projections. Here the real CRT product carries a three-shore integral torsion relation inaccessible to graphic two-clock forest elimination.

This is a local arithmetic counterexample and infinite family inside the named residual model. It is not an existence proof of a global shtuka, nor a defect in the already valid two-clock theorem.
