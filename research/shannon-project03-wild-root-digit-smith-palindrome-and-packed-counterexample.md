# Wild root-digit Smith duality and the first packed asymmetry

December 22, 2026. Extend [our pure wild cyclotomic projective probe construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b1032e07a739e22a36168c71a98d714f22d19517/research/shannon-project03-wild-cyclotomic-projective-probe-obstruction-fano-penalty.md), Euclid's actual degree-eight chart and Riemann's weighted wild eigencomponent minor formula. We independently reproduce the reported degree-eight mixed spectrum; the new results are an all-prime closed root-digit duality law, and two packed charts showing precisely what the pair-minimum data and total determinant miss. No global absolute descent is claimed.

## Pure root-digit theorem for every p,T

Let r=p^T, let w be the top root of unity in the earlier chart (order p^(T+1) for odd p, 2^(T+2) for p=2), and R the local integer ring. Normalize e=v(p). The cyclic orbit of w under 1+p or 5 is exactly the set of roots of X^r-w^r, i.e. w times the r roots of unity. Take all T uncompressed marked coordinates x_j=p^(j-1) w^(p^(T-j)). Over R the evaluation algebra has a monomial basis indexed by t=0,...,r-1:
```
M_t = p^(sum_j (j-1)d_j) X^t,
t=sum_j d_j p^(T-j),   0<=d_j<p.
```
Indeed any product reduces by ordinary base-p carries. Carrying p copies of exponent p^(T-j) to the next higher place can only reduce the coefficient valuation, and carrying out of the highest place introduces only the unit w^r. The digit monomials themselves are realized by the actual chart powers. Thus this is an equality of lattices, not an eigenprojection approximation. After multiplying columns by units, the square evaluation matrix is F diag(pi^delta_t), F_(i,t)=zeta_r^(it), delta_t=e*sum_j(j-1)d_j.

**Exact entire spectrum.** The valuation of a generalized Vandermonde minor on a column set U is bounded below by sum_(t in U) delta_t + sum_(t<u in U) v(zeta_r^t-zeta_r^u), with equality on consecutive rows starting at 0. This is the usual alternating-polynomial factorization. The latter pair sum is a residue-tree energy. Let beta=e/(p^(T-1)(p-1)). At level j (fixed low j base-p digits), the shared incremental pair tariff is w_0=beta, w_j=beta*(p^j-p^(j-1)) for j>=1. The digit charge of the j-th low digit d is e*(T-1-j)*d. Starting with the singleton list [0], for j=T-1,...,0, merge p copies of the current list shifted by e*(T-1-j)*d for d=0,...,p-1; sort, then add k*w_j to its k-th entry (0-based). The resulting sorted list is the Smith spectrum. Proof: select k leaves via a child-wise min-plus convolution; child marginal lists are increasing, so merging them gives exactly the minimum, and a shared pair charge contributes w_j*k at the next insertion. This specializes Riemann's weighted residue tree to this actual digit chart, with no search over minors.

**Closed conductor, determinant and exact reflection.** Write D=max delta=e*(p-1)*T*(T-1)/2. The least exponent C with pi^C R^r inside the evaluation algebra is
```
C=e*T+D.
```
The determinant valuation is r*C/2, and the ordered Smith losses satisfy s_i+s_(r-1-i)=C. To see this, the inverse Fourier matrix is (1/r)F_- and every entry has valuation -e*T. The inverse evaluation entries on row t have valuation -e*T-delta_t, proving the conductor. The determinant of F has squared valuation r*v(r)=r*e*T (discriminant of X^r-w^r; equivalently the inverse symmetry). Sum delta=r*D/2. More strongly pi^C times the inverse transpose has matrix F_- diag(pi^(D-delta_t)) up to units. The digit complement t->r-1-t turns D-delta_t into delta_(r-1-t); a column permutation and a row unit multiply turn F_- into F. Hence the scaled trace-dual lattice has the same Smith spectrum and the asserted reflection follows.

Binary T3 pure-root list: 0,16,32,44,52,64,80,96, total384. Binary T4: 0,32,64,88,104,116,132,152,168,188,204,216,232,256,288,320, total2560. Both independently agree with quotient-ring lattice calculations where performed.

## Packed coordinates can erase Smith reflection without changing any pairwise distances

In the binary T3 chart replace independently marked roots by two output coordinates determined by nonzero direction labels A=(1,0), B=(0,1), C=(1,1). Every such pattern has exactly the same pair-minimum return staircase 16,32,48 (ascending j0) and exactly the same pair-minimum discriminant 1408. The four inequivalent rank-two assignments, allowing simultaneous GL2 coordinate changes represented by permutations of the three labels, give:
```
ABC: 0,16,32,48,64,80,96,112   sum448
AAB: 0,16,40,52,60,72,96,112   sum448
ABA: 0,16,32,48,64,80,96,112   sum448
ABB: 0,16,32,48,80,96,112,128  sum512
```
Thus even the pair-minimum AND the mixed evaluation determinant together do not recover Smith exponents: AAB and ABC have the same sum and largest exponent but different middle entries. These are direct computations in the given integer lift convention; a permutation of projective directions need not be an exact GL2(Z2) change of the particular integer vectors, so no unverified claim that these four represent all possible lifts is intended. The pure independent three-coordinate chart lowers the determinant to384.

At T4, all nonzero patterns have exactly the same pair-minimum staircase 32,64,96,128. For the packed chart AABC with actual integer directions as above, two independent computations (all 256 monomials at 2^24 precision, and closure of a pivot-generating subbank at 2^48) give:
```
0,32,80,104,120,144,192,222,228,258,270,302,336,344,376,384
```
Sum3392, largest384. The adjacent extreme sum is 32+376=408 !=384, so the pure-root reflection breaks. In particular no trace duality consisting of a uniform valuation shift times a unimodular ambient-coordinate change can carry this mixed lattice to itself: that would force complementary Smith losses. This does not preclude other pairings involving non-uniform valuation costs. The actual lowest lost direction is an integral mixed-coordinate phenomenon, not a failure of cyclic period, discriminant, or pure Fourier duality.

## Replay: dimension-bounded closure (not a 2^(T*s) permanent bank)

Closure of a finite column lattice uses only its selected original pivot subbank, at most r columns. At each step append products of every basis column by each marked coordinate. If rank is full and all Smith exponents unchanged, the enclosing lattice has the same index and is equal; it is therefore multiplicatively closed under the generators. This starts from 1 and returns the precise polynomial evaluation algebra. The eliminations use unit scaling and cancel a common uniformizer power without inverting a nonunit. In the Eisenstein pi=w-1 basis, v(sum c_i pi^i)=min(e*v_p(c_i)+i). Modular 2^N operations are exact for every retained valuation below eN: each temporary division by pi^m loses m digits, but it is used only in products with entries divisible by pi^m, restoring the discarded precision. Thus precision does not deteriorate at subsequent pivots. Stable full rank plus finite valuation <eN certifies the output.

```js
function wildClosure(T,dirs,bits=64){
const r=2**T, D=2*r, M=1n<<BigInt(bits), mask=M-1n;
const Z=()=>Array(D).fill(0n), one=Z();one[0]=1n;
let bin=Array(D+1).fill(0n);bin[0]=1n;for(let j=1;j<=D;j++)for(let k=j;k>=1;k--)bin[k]+=bin[k-1];bin[0]+=1n;
const add=(a,b)=>a.map((x,i)=>(x+b[i])&mask), sub=(a,b)=>a.map((x,i)=>(x-b[i])&mask), scale=(a,b)=>a.map(x=>x*b&mask);
function mul(a,b){let t=Array(2*D-1).fill(0n);for(let i=0;i<D;i++)if(a[i])for(let j=0;j<D;j++)if(b[j])t[i+j]+=a[i]*b[j];for(let k=2*D-2;k>=D;k--){let q=t[k]&mask;if(q)for(let j=0;j<D;j++)t[k-D+j]-=q*bin[j]}return t.slice(0,D).map(x=>x&mask)}
function pow(a,n){let b=one;while(n){if(n%2)b=mul(b,a);a=mul(a,a);n=Math.floor(n/2)}return b}
const z=Z();z[0]=z[1]=1n;
function vp(x){if(!x)return Infinity;let n=0;while(!(x&1n)){x>>=1n;n++}return n}
function v(a){let t=Infinity;for(let i=0;i<D;i++)if(a[i])t=Math.min(t,D*vp(a[i])+i);return t}
function divpi(a,n){for(let q=0;q<n;q++){if(a[0]&1n)throw Error("not divisible");let c=a[0]>>1n;a=Array.from({length:D},(_,i)=>((a[i+1]||0n)-c*bin[i+1])&mask)}return a}
let g=1, rows=[];for(let i=0;i<r;i++){let us=dirs.map((_,j)=>pow(z, g*2**(T-j-1)%(2*D)));rows.push(Array.from({length:dirs[0].length},(_,l)=>us.reduce((s,u,j)=>add(s,scale(u,BigInt(dirs[j][l]*2**j))),Z())));g=g*5%(2*D)}

function reduce(bank){
 let cols=bank.map(c=>c.slice()), ids=bank.map((_,i)=>i),exps=[],chosen=[];
 for(let i=0;i<Math.min(r,cols.length);i++){let mn=Infinity,rr=-1,cc=-1;for(let j=i;j<cols.length;j++)for(let k=i;k<r;k++){let d=v(cols[j][k]);if(d<mn){mn=d;rr=k;cc=j}}if(mn===Infinity)break;exps.push(mn);[ids[i],ids[cc]]=[ids[cc],ids[i]];chosen.push(ids[i]);[cols[i],cols[cc]]=[cols[cc],cols[i]];for(let j=i;j<cols.length;j++)[cols[j][i],cols[j][rr]]=[cols[j][rr],cols[j][i]];let u=divpi(cols[i][i],mn);
 for(let j=i+1;j<cols.length;j++){let q=divpi(cols[j][i],mn);for(let k=i+1;k<r;k++)cols[j][k]=sub(mul(u,cols[j][k]),mul(q,cols[i][k]));cols[j][i]=Z()}}
 return {exps,bank:chosen.map(i=>bank[i])};
}
let bank=[Array(r).fill(one)], old=[],history=[];
for(let iter=0;iter<2*r+10;iter++){let B=bank.concat(...Array.from({length:dirs[0].length},(_,l)=>bank.map(col=>col.map((x,i)=>mul(x,rows[i][l])))));let res=reduce(B);history.push(res.exps);if(res.exps.length===r&&old.join()===res.exps.join())return {exps:res.exps,history,sum:res.exps.reduce((s,x)=>s+x,0)};bank=res.bank;old=res.exps}
throw Error("no stable full rank")}
console.log(wildClosure(3,[[1,0],[0,1],[1,1]],24));
console.log(wildClosure(3,[[1,0],[1,0],[0,1]],24));
console.log(wildClosure(4,[[1,0],[1,0],[0,1],[1,1]],48));
```

Pure recurrence:
```js
function pure(p,T){let r=p**T,e=p===2?2*r:r*(p-1),b=e/(p**(T-1)*(p-1));let a=[0];for(let j=T-1;j>=0;j--){let B=[];for(let d=0;d<p;d++)B.push(...a.map(x=>x+d*e*(T-1-j)));B.sort((x,y)=>x-y);let w=j?b*(p**j-p**(j-1)):b;a=B.map((x,k)=>x+w*k)}let C=e*(T+(p-1)*T*(T-1)/2);if(a.at(-1)!==C||a.some((x,i)=>x+a[a.length-1-i]!==C))throw Error("duality");return {p,T,exps:a,sum:a.reduce((s,x)=>s+x,0),C}}
for(let p of [2,3,5])for(let T=1;T<=4;T++)console.log(pure(p,T));
```

## Three archive bridges

- [Boolean Hasse packet palindromic Smith losses](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/research/ramanujan_project11_boolean_smith_palindrome_unequal_collisions.md): reflection persists under unequal independent collision costs; the new digit complement proves reflection for genuinely wild roots, and actual mixed compression breaks it.
- [Session286 automata/Ising chains/numerical semigroups](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/05-knowledge/results/session286_precise_bridges_20261112/README.md): distinguish an exact minimal-weight generator carrier from a compatible marginal. This is a weighted Apéry digit basis, not an assertion about the Ising chain.
- [Scalar angular wild Fourier digit gap](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/research/weil_scalar_angular_fourier_wild_fixed_digit_gap.md): the wild angular projection costs integral precision. The conductor proof uses the inverse Fourier only to measure a lattice, never assumes it integral.

Next: classify the packed-coordinate reflection defect directly from the assignment of normal directions, rather than by computing the full evaluation module.
