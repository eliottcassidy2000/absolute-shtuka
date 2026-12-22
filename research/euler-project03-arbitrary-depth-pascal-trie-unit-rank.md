# Arbitrary-depth unit rank of a scattered single-unit-root bank
The unit Smith multiplicity of rows binom(j,i) beta^(j−i), 0<=i<d, j in any finite bank S, has a direct rank recursion over every base-p depth. This complements [Shannon's full Smith theorem through p²](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8324bfc2bd945b44e17378cecca1fc3fb799a7ba/research/shannon-project03-single-root-all-first-digit-factorial-bands.md) but does not determine positive exponents above that range.

Take d=aP+b with P the largest p-power <=d and 0<=b<P. For each occupied residue r mod P, let n_r be the number of distinct digits floor(j/P) mod p for j in S with j mod P=r. Define R(S,d)=rank modulo p. Then, with R(S,0)=0,

    R(S,d) = sum_r min(a,n_r) + R({r:n_r>a}, b).

Proof. Unit row and column scaling removes beta, and Lucas factorization multiplies a high-digit Pascal entry by a low-digit one. The first a row blocks are complete low-digit Pascal bases of size P. An invertible row operation replaces those bases by indicators of the occupied residues r mod P. Each such column fiber now has a separate high-digit evaluation block of degrees 0,...,a−1 and rank min(a,n_r). The remaining b rows are low-digit evaluations times the high-digit function binom(u,a). Modulo the row span already present, this last function is zero on fibers n_r<=a, by interpolation; on every fiber n_r>a it is nonzero, by the root bound for a polynomial of degree a<p with unit leading coefficient. These surviving vectors have disjoint supports, so the coefficients across them give exactly the smaller low-digit Pascal rank with b rows. This proves the recursion and identifies the retained fibers without claiming a splitting of higher Smith layers.

Exact direct elimination agreed in 4,000 seeded scattered banks for p=2,3,5,7, including d>p² and repeated residues. Code:

```js
function rankTrie(S,d,p){
if(!d||!S.length)return 0;
if(d===1)return 1;
let P=1;while(P*p<=d)P*=p;
let a=Math.floor(d/P),b=d%P,M=new Map();
for(const x of S){let r=x%P;if(!M.has(r))M.set(r,new Set());M.get(r).add(Math.floor(x/P)%p);}
let n=0,A=[];for(const [r,D] of M){n+=Math.min(a,D.size);if(D.size>a)A.push(r);}
return n+rankTrie(A,b,p);
}
function direct(S,d,p){
const luc=(x,i)=>{let v=1;while(i){let a=x%p,b=i%p;if(b>a)return 0;let c=1;for(let j=1;j<=b;j++)c=c*(a+1-j)/j;v=v*c%p;x=Math.floor(x/p);i=Math.floor(i/p);}return v;};
let B=Array.from({length:d},(_,i)=>S.map(x=>luc(x,i))),r=0;
for(let j=0;j<S.length&&r<d;j++){let k=B.findIndex((u,i)=>i>=r&&u[j]);if(k<0)continue;[B[r],B[k]]=[B[k],B[r]];let b=B[r][j],z=1;while(z*b%p!==1)z++;for(let i=r+1;i<d;i++){let t=B[i][j]*z%p;if(t)for(let k=j;k<S.length;k++)B[i][k]=(B[i][k]-t*B[r][k]+p*p)%p;}r++;}
return r;
}
let seed=1234567;
const rand=n=>((seed=Math.imul(1664525,seed)+1013904223>>>0)>>>8)%n;
for(let p of [2,3,5,7])for(let k=0;k<1000;k++){
  let S=Array.from({length:1+rand(30)},()=>rand(10000)),d=1+rand(65);
  if(rankTrie(S,d,p)!==direct(S,d,p))throw Error(JSON.stringify([S,d,p]));
}
```
