# Named cycle-type power banks modulo ell reduce to the residue of n

Let B(G) have rows indexed by positive exponents d and columns indexed by the ordinary permutation cycle types, with entry the number of g in G whose g^d has that type. For A_n this combines any split classes with the same cycle type. A full period of d suffices, so this is a finite count lattice. The [alternating-group parity repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff29dc52bad06e8068be628c35f24dd650b9520a/research/erh-full-depth-power-bank-alternating-group-parity-probe.md) gives full attained-order rank over Q but does not give modular saturation.

**Theorem.** For either family G_n=S_n or A_n, and every prime ell, put r=n mod ell. The rank of the full named bank over F_ell is exactly that of B(G_r) over F_ell. Use the trivial group in degree zero or one. In particular the 2-rank is always one, and for n divisible by ell the ell-rank is one. When n≥ell and ell is odd, every row with ell|d is zero modulo ell. The nonzero row system is a fixed injective, signed column lift of the corresponding smaller-degree bank.

## Fixed points of a subgroup acting by conjugation

For a fixed column type and exponent, the set counted is invariant under conjugation by every permutation, including when the counted group is A_n. Let an ell-subgroup P act by conjugation. The sizes of its nontrivial orbits vanish modulo ell. The power-count rows are consequently obtained modulo ell by counting only the elements commuting with P.

Write n=r+sum_{j≥1} a_j ell^j in base ell, with 0≤a_j<ell. Construct P as a direct product over disjoint blocks: use an iterated wreath ell-subgroup acting transitively on each block of length ell^j, with r points fixed. In a block of size ell^j, use the usual ell-cycles on disjoint subblocks of length ell, together with the transitive iterated wreath action permuting the subblocks. Its centralizer on that block is C_ell. Indeed an element commuting with a transitive group is determined by where it sends one point, and that image must be fixed by the point stabilizer. The point stabilizer contains a full ell-cycle on every other length-ell subblock. Thus there are at most ell possibilities for the image. Rotating all subblocks together gives ell commuting permutations. Each nonidentity rotation has ell^(j−1) cycles of length ell. For j=1 the same proof just uses one ell-cycle.

A commuting permutation must preserve every named large block, even when two blocks have the same size: the independent subgroup supported on one block moves exactly that block and its common set of moved points must be invariant. It can permute the r fixed points freely. Thus the fixed elements in S_n form the product of one C_ell per large block and S_r. For odd ell all those rotations are even, so within A_n replace S_r by A_r.

## Injective column lift

For ell not dividing d, each independent block rotation is permuted by powering. At height j, choose k_j nonidentity rotations among its a_j blocks. This adds sum_j k_j ell^(j−1) cycles of length ell, and fixes the remaining points in those blocks. The corresponding coefficient is

    product_j binom(a_j,k_j) (ell−1)^k_j mod ell.

No two digit choices give the same number of added ell-cycles. The small type on r<ell points has no ell-cycle, so the contribution with all block rotations nonidentity lives in a disjoint, recognizable type sector and has coefficient (−1)^(sum a_j), a unit. On this sector projection recovers the small-bank row up to the fixed unit. All other columns are fixed signed copies of small columns or zero. If ell divides d and there is a large block, every rotation there maps to the identity, giving a multiplicity factor ell, hence a zero row. The exponents coprime to ell still realize every small power row: the exponent of G_r is prime to ell, so use CRT to represent any class of exponents by a number coprime to ell. This proves equality, not just an upper bound.

At ell=2 the S_n argument is unchanged. For A_n a rotation in a block of size 2 is odd and is forced to be trivial, since there is at most one such block and r≤1. Every larger block rotation is even, so the remaining argument is identical after dropping the size-two block factor. If there is no remaining large block, the fixed subgroup is trivial and every row reduces to the identity-type row. In all cases the rank is one. Finally n<ell requires no reduction, since r=n.

For example, at n=ell^2 the fixed group at an odd ell is C_ell. A row with d coprime to ell is the difference of the identity type and the type made of ell disjoint ell-cycles; a row with ell|d vanishes. Thus rational full rank can coexist with precisely one unit Smith factor at this auxiliary prime, regardless of the many distinct orders realized in degree ell^2.

This is a finite modular count result. It neither claims higher ell-adic Smith exponents nor detects locations of Hecke zeros.

## Exact check

The following compares 5,136 whole count rows against the fixed-block model. It enumerates integer partitions, using exact centralizer orders before reducing modulo the chosen prime.

```js
function parts(n,b=n){if(n===0)return [[]];const z=[];for(let k=1;k<=Math.min(n,b);k++)for(const t of parts(n-k,k))z.push([k,...t]);return z;}
const gcd=(a,b)=>b?gcd(b,a%b):a;const fact=n=>n<2?1n:BigInt(n)*fact(n-1);
function data(n,A){return parts(n).filter(x=>!A||(n-x.length)%2===0).map(x=>{let z=1n,m={};for(const c of x){m[c]=(m[c]??0)+1;z*=BigInt(c*m[c]);}return [x,fact(n)/z];});}
function row(D,p,d){const M=new Map();for(const [v,w] of D){let out=[];for(const x of v){let g=gcd(x,d);for(let j=0;j<g;j++)out.push(x/g);}const k=out.sort((a,b)=>a-b).join();M.set(k,((M.get(k)??0)+Number(w%BigInt(p)))%p);}return M;}
let checks=0;for(let n=2;n<=22;n++)for(const p of [2,3,5,7,11,13,17,19].filter(p=>p<=n))for(const A of [false,true]){
const r=n%p,D=data(n,A),e=data(r,A),digits=[];let m=Math.floor(n/p),len=p,forced=0;
while(m){for(let j=0;j<m%p;j++)if(p===2&&A&&len===2)forced+=2;else digits.push(len);m=Math.floor(m/p);len*=p;}
for(let d=1;d<=24;d++){const x=row(D,p,d),y=new Map();for(const [k,v] of row(e,p,d)){for(let s=0;s<1<<digits.length;s++){let out=k?k.split(",").map(Number):[],sg=1;for(let j=0;j<forced;j++)out.push(1);for(let i=0;i<digits.length;i++){const z=digits[i],live=(s>>i&1)&&d%p; if(s>>i&1)sg=-sg;for(let j=0;j<(live?z/p:z);j++)out.push(live?p:1);}const key=out.sort((a,b)=>a-b).join();y.set(key,((y.get(key)??0)+sg*v+p)%p);}}
for(const k of new Set([...x.keys(),...y.keys()]))if((x.get(k)??0)!==(y.get(k)??0))throw Error([n,p,A,d,k]);checks++;
}}
if(checks!==5136)throw Error(String(checks));
```
