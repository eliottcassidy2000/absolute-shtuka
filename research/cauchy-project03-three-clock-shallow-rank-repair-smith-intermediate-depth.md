# A full residue-rank repair can still leave an intermediate Smith depth

This independently discovered a three-clock addition-chain torsion fixture, then extends the concurrent [Neményi counterexample](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd81f0914183219b31cc1a5bc9c720a072da8549/research/nemenyi-project03-three-skipped-clocks-residue-prime-torsion.md) in a different direction: repairing rank with one extra shallow row. [Weil's arbitrary-exponent three-clock compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5d760bcd3c61b8a8d5765c0672dadfc5c5bd634/research/weil-project03-three-saturated-clocks-tame-torsion-compiler.md) is compatible with the general extension below. This is a local tame residual module, not an absolute shtuka.

## Shallow-repair lemma

Let D be the square row matrix on r deep physical roots, with one terminal row, and let w be an extra shallow row. Suppose replacing the terminal row of D by w gives a unit-determinant matrix U over Z_p, while det(D)/det(U) has valuation e≥1. The nonterminal deep rows have caps at least A, the terminal has cap A, and w has cap b≤A. Then the residual quotient by the combined packet and all diagonal cap relations is exactly one cyclic factor of depth

    min(A,b+e).

Indeed multiply the columns by U^(-1), so that the nonterminal deep rows and shallow row become standard basis rows. The terminal row is now (v, u p^e), with u a unit. Subtract its nonterminal coordinates using the deeper nonterminal rows; because their depths are at least A, these row operations preserve the diagonal cap relation lattice. The nonterminal row factors are eliminated by the unit columns. Two physical rows remain: the terminal of depth A and the shallow row of depth b, with one relation column (u p^e,1). Hence the remaining presentation has p^A x=0, p^b y=0, u p^e x+y=0, giving the formula.

In particular the combined matrix is full rank even modulo p, but a deepest-first rational-rank rule leaves b, and a largest-residue-independent-set rule removes the shallow row and leaves A. Neither is true if b<b+e<A. This addresses the rank-repaired rectangular case beyond a square torsion minor.

## Explicit smaller prime and full-clock rank fixture

Take p=16417, n=16416, q=2, coset periods (27,16,19), M=8208, common subgroup size h=2, skipped clocks w=(304,513,432). Their full Fourier union rank is 59. The three periods are pairwise coprime, so visible labels (i,j,k) determine a unique common cyclic class. Saturate each clock using respectively 26,15,18 skipped shifts (all visible cosets); pivot on {1,-1} as usual. Every selected nonzero common class yields an actual Teichmüller root, disjoint from the polygon. The integral saturated column span is the named indicator matrix by the unit Vandermonde argument.

Our asymmetric binary addition circuit first creates A_1=x and a shared B_const=-x. At every bit of p in binary after the leading 1, create new B=-A_i and C=-A_i using rows (i,B,0),(i,0,C); use row (next,B,C) to double. If the bit is 1, create C'=-A_next and then add the fixed x by (next',B_const,C'). The terminal A variable is p*x. Its zero relation completes a square 48-row matrix with determinant p. There are only (17,15,16) active labels, fewer than a symmetric-copy circuit requires. Pad with singleton unit rows for unused labels to reach the full 59 rows and 59 columns. The terminal relation is at index 47 (zero-based).

Add a *new* 60th physical root (1,0,0), enforcing the first A label. Replacing the terminal by this row gives determinant 1 exactly. With deep caps A=4 and shallow cap b=1, the residual Smith depth is 2, whereas rational deepest deletion gives 1 and greedy residue-rank deletion gives 4. The full combined bank has rank 59 over F_p, but depth is neither observer's deletion rule. The square deep minor has rank 58 mod p.

## Reproducible exact replay (JavaScript)

```js
let p=16417,a=27,b=16,c=19,n=p-1,M=a*b*c,bits=p.toString(2).slice(1);
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
if(2*M!==n)throw Error("periods");
let counts=[1,0,0],rows=[],add=(i,j,k)=>rows.push([i,j,k]);
let cur=1,bc=++counts[1];add(1,bc,0);
for(let bit of bits){
 let bj=++counts[1],cj=++counts[2];add(cur,bj,0);add(cur,0,cj);
 let next=++counts[0];add(next,bj,cj);cur=next;
 if(bit==="1"){let ck=++counts[2];add(cur,0,ck);let next=++counts[0];add(next,bc,ck);cur=next}
}
let terminal=rows.length;add(cur,0,0);let active=rows.length;
for(let v=counts[0]+1;v<a;v++)add(v,0,0);
for(let v=counts[1]+1;v<b;v++)add(0,v,0);
for(let v=counts[2]+1;v<c;v++)add(0,0,v);
let r=a+b+c-3;
function det(A){A=A.map(x=>x.slice());let D=1n,prev=1n;for(let i=0;i<A.length-1;i++){
 let j=i;while(j<A.length&&A[j][i]===0n)j++;if(j===A.length)return 0n;
 if(j!==i){[A[j],A[i]]=[A[i],A[j]];D=-D}
 let z=A[i][i];for(let k=i+1;k<A.length;k++){for(let l=i+1;l<A.length;l++){
 let q=A[k][l]*z-A[k][i]*A[i][l];if(q%prev)throw Error("bareiss");A[k][l]=q/prev}A[k][i]=0n}prev=z}
 return D*A.at(-1).at(-1)
}
let mat=rows.map(([i,j,k])=>{let x=Array(r).fill(0n);if(i)x[i-1]=1n;if(j)x[a-1+j-1]=1n;if(k)x[a+b-2+k-1]=1n;return x});
let shadow=mat.slice();shadow[terminal]=Array.from({length:r},(_,i)=>i===0?1n:0n);
if(det(mat)!==BigInt(p)||det(shadow)!==1n||r!==59||active!==48)throw Error("det");
const inv=(u,v)=>{for(let i=1;i<v;i++)if(u*i%v===1)return i;throw Error("inverse")};
const addr=x=>x.reduce((s,u,i)=>{let mod=[a,b,c][i],m=M/mod;return (s+u*m*inv(m%mod,mod))%M},0);
let all=[...rows,[1,0,0]],addresses=all.map(addr);
if(new Set(addresses).size!==60||addresses.includes(0))throw Error("address");
function power(a,b){let r=1;while(b){if(b&1)r=r*a%p;a=a*a%p;b>>=1}return r}
let g=2;while([2,3,19].some(q=>power(g,n/q)===1))g++;
let V=addresses.map(t=>[a,b,c].flatMap(x=>Array.from({length:x-1},(_,j)=>(power(power(g,t),n/x*(j+1))+p-1)%p)));
function rank(A){A=A.map(x=>x.slice());let r=0;for(let j=0;j<A[0].length;j++){
 let i=r;while(i<A.length&&A[i][j]===0)i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];
 let z=power(A[r][j],p-2);for(let k=r+1;k<A.length;k++){let f=A[k][j]*z%p;if(f)for(let l=j;l<A[k].length;l++)A[k][l]=(A[k][l]-f*A[r][l]%p+p)%p}r++
 }return r}
if(rank(V.slice(0,-1))!==58||rank(V)!==59)throw Error("field rank");
console.log(p,r,active,counts,terminal,g,[n/(2*a),n/(2*b),n/(2*c)]);
```

The computation uses finite-field representatives only to verify the two ranks; the determinant and unit replacement are properties of the integer coset-indicator matrix, which is related to the actual Teich bank by integral column interpolation. The rank repair cannot be identified with a unit-rank depth-deletion rule, and the smaller prime is a witness, not a minimality claim.

## Fresh archive transfers

- [July S399 tournament invariant zoo](https://github.com/eliottcassidy2000/math/commit/10283104d3d0037b06da6d1bd8928faa9206f74d) distinguishes Pfaffian/determinant-scale data from the full Smith observer; adding the shallow unit row here restores field rank while the capped presentation still carries a nontrivial integer index.
- [October signed and plus run-observer compounds](https://github.com/eliottcassidy2000/math/commit/e02f4f5b137eda4c1cd7b15d995d8fcbcf5a6965) detects spurious torsion after forgetting integral glue despite equal rational ranks. Here the two remaining rows and one relation must be kept in exactly one named lattice rather than naively deleting a rank pivot.
- [December nonunit frieze pivot completions](https://github.com/eliottcassidy2000/math/commit/620149649cc8e372e08d5a635d0b5e754b55aeb2) shows a pivot valuation can survive determinant-one gauge. The analogous quantity in this cap repair is b+e rather than merely b: basis change does not erase the valuation when shallow depth is finite.

The marked-integral-lattice atlas directed the cap-preserving elimination. The global existence and descent required for an absolute shtuka remain open.
