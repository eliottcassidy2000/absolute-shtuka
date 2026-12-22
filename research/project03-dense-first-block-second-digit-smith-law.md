# Project 03: the first p rows beyond p², including dense first-digit buckets

This extends [Shannon's first-digit theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8324bfc2bd945b44e17378cecca1fc3fb799a7ba/research/shannon-project03-single-root-all-first-digit-factorial-bands.md) and complements the [sparse-bucket theorem through p³](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fe4ef7d2dca2df134e0812b8648386d34d91b96/research/shannon-project03-sparse-first-digit-all-second-factorial-bands.md). One unit root, arbitrary scattered integral addresses, and no occupancy restriction for d=p²+s with 1≤s≤p.

Fix r≤d named columns S. Write t_a for first-digit occupancies, b_l=Σ_a max(t_a−l,0), and w=Σ_(x<y) v_p(y−x). Define a local charge
```
j_a = t_a − p  if t_a > p;
      1        if t_a ≤ p and two named points over a agree mod p²;
      0        otherwise.
J = Σ_a j_a.
```
The exact valuation of the maximal minor ideal at S is
```
w − Σ_(l≥1, lp<d) min(d−lp, b_l) − min(s,J).
```
Minimize over the r-subsets to get the rank-r determinantal divisor and hence every Smith exponent. Unit-root scaling does not change these valuations. The formula is over an unramified mixed-characteristic DVR with uniformizer p; extension and valuation renormalization give the usual ramification factor. It is not a statement about mixed roots or global descent.

## Proof

Let F_i=∏_(0≤j<i)(X−j) and O=R[X]/∏_(x∈S)(X−x). Write L for the remainder lattice of polynomials F_i/i!, i<d. Introduce the **truncated lattice** L0 using F_i/p^floor(i/p) for all i<d. Its length above O is Σ_l min(d−lp,b_l): Shannon's proof applies verbatim to this truncated basis, as the first-digit valuations are exactly floor(i/p) by definition. In particular the degree bound is computed in the monic F_i basis; the local bound uses (p,X−a)^floor(i/p); the rows p^(−l)F_(lp)X^j realize both.

Over each first-digit bucket choose any monic Newton basis P_u on its ordered named nodes. Let K be the product lattice with basis p^(−min(p,u))P_u there. Then L0⊂K by the same weighting argument, and length(K/O)=Σ_l b_l for 1≤l≤p. If b_p≤s, then L0=K: indeed b_l−b_p≤p(p−l), so b_l≤d−lp for all 1≤l≤p, giving equal lengths.

Since s≤p, on the new block i=p²,…,p²+s−1 the true denominator has one more power of p than in L0. These truncated rows span H={g f : deg f<s}, where g=p^(−p)F_(p²); monic change of basis gives F_(p²) X^j in place of F_(p²+j). Thus L=L0+p^(−1)H. The added length is exactly rank of H in L0/pL0. Compare first in K/pK.

On bucket a and in Newton directions u<p, the coefficients of gf in K can be computed on just the first min(t_a,p) nodes and rescaled with Y=(X−a)/p. Mod p those coordinates come from f(a)·(Y^p−Y) times a nonzero constant: the p factors having first digit a span all second digits, and every other factor is a unit reducing to a constant. If t_a≤p, these are all the local directions. Their vanishing is automatic if second digits are distinct, and otherwise requires f(a)=0, because the local remainder polynomial in Y then has a repeated root while Y^p−Y is squarefree.

If t_a>p, the K coordinates for u≥p are the ordinary Newton coordinates of F_(p²)f: the normalization is already capped at p. The Newton basis reduces to powers of X−a; F_(p²) mod p has root order exactly p there. The high coordinates all vanish iff f mod p is divisible by (X−a)^(t_a−p). This already forces f(a)=0, so it also kills the low K coordinates without further conditions.

Therefore the kernel of the map from deg< s polynomials modulo p to K/pK is exactly divisibility by ∏_a (X−a)^j_a, giving rank min(s,J). This is a lower bound on the desired rank. If J≥s it is already the maximum possible. If J<s then b_p≤J<s, so the lattice equality L0=K proved above makes it exact. This step avoids assuming that the two layers contribute independently.

Finally evaluation on the named nodes has Vandermonde valuation w, and enlarging the lattice subtracts its length. This proves the claimed valuation.

## Equal first-digit data, different second-digit correction

For d=p²+2, take S_A=(0,p³,1,1+p) or S_B=(0,p²,1,1+p²). Both have w=4 and two first-residue buckets of size two. Both earn first-digit reward 2. But J=1 versus J=2 because the second-digit collisions occupy one bucket versus two. Their four-minor valuations are 1 and 0 respectively. In particular the first-digit histogram and total collision sum no longer suffice.

## Direct bank checks

```js
const out=(()=>{let seed=81365;const rng=n=>Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*n);
const vp=(x,p)=>{let a=0;while(x&&x%p===0n){x/=p;a++}return a};
function inv(a,m){let [r,s,x,y]=[m,a,0n,1n];while(s){let q=r/s;[r,s,x,y]=[s,r-q*s,y,x-q*y]}if(r!==1n)throw Error("inverse");return (x%m+m)%m}
function val(S,d,p){const M=p**256n,r=S.length;let A=S.map(s=>{let b=1n;return Array.from({length:d},(_,i)=>{let v=b%M;b=b*(BigInt(s)-BigInt(i))/BigInt(i+1);return v})});let ans=0;for(let i=0;i<r;i++){let w=257,X,Y;for(let a=i;a<r;a++)for(let b=i;b<d;b++){let u=A[a][b];if(u){let t=vp(u,p);if(t<w)[w,X,Y]=[t,a,b]}}if(w===257)throw Error(JSON.stringify({S,d,p:String(p),i}));ans+=w;[A[i],A[X]]=[A[X],A[i]];for(let a=0;a<r;a++)[A[a][i],A[a][Y]]=[A[a][Y],A[a][i]];const s=p**BigInt(w),q=M/s,I=inv(A[i][i]/s,q);for(let a=i+1;a<r;a++){let C=(A[a][i]/s*I)%q;for(let b=i+1;b<d;b++)A[a][b]=((A[a][b]-C*A[i][b])%M+M)%M;}}return ans}
let tests=0,crowded=0,sat=0;
for(const p of [2,3,5,7])for(let k=0;k<400;k++){const P=BigInt(p),s=1+rng(p),d=p*p+s,cap=new Array(p).fill(0),c2=new Set,dup=new Set,S=[];const want=k%20===0?d:1+rng(Math.min(d,16));while(S.length<want){const x=k%3===0?rng(100003)*p:k%3===1?rng(100003)*p*p:rng(100003),a=x%p;if(S.includes(x))continue;S.push(x);cap[a]++;if(c2.has(x%(p*p)))dup.add(a);c2.add(x%(p*p));}let w=0;for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)w+=vp(BigInt(S[i]-S[j]),P);for(let l=1;l*p<d;l++)w-=Math.min(d-l*p,cap.reduce((t,c)=>t+Math.max(c-l,0),0));let J=cap.reduce((t,c,a)=>t+(c>p?c-p:dup.has(a)?1:0),0);w-=Math.min(s,J);
let v=val(S,d,P);if(w!==v)throw Error(JSON.stringify({p,d,S,w,v,J}));tests++;if(cap.some(c=>c>p))crowded++;if(J>=s)sat++}
return {tests,crowded,sat};})();
if(out.tests!==1600||out.crowded!==865||out.sat!==850)throw Error(JSON.stringify(out));
console.log(out);
```

Kernel interpretation inspired by three archive mechanisms: [Kummer proper-face saturation](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) distinguishes matching aggregate data from joint lattice equality; [Zeckendorf activity jets](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea) suggest marking a bucket where two addresses truly repeat instead of folding all collision depths into one number; [Golay price regions](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e) suggest adding disjoint local vanishing obligations first, then imposing the shared degree budget.
