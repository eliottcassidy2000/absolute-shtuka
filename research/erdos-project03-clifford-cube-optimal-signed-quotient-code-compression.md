# Exact compression and count of connected signed Clifford cube banks

2026-12-22. Extends [Neményi's Clifford cube family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eca0465cf038db777e26da50806864c0adc9310b/research/nemenyi-project03-e8-unimodular-optimum-signed-clifford-cube.md). The next even unimodular member after E8 needs only 256 coordinates in this family, not 32768. This is an exact minimum for connected, loop-free, signed monomial Clifford systems, not a claim about arbitrary lattice bases or full PN generation.

## Theorem
Let d=4k+3; consider d symmetric signed permutation involutions P_i with P_i P_j=-P_j P_i, each with zero diagonal, and with their underlying permutations acting transitively on the basis. For d>=7 the minimum dimension is 2^((d+1)/2). For d=3 it is 8. With m=(d-1)/2 and d>=7, the number of optimal underlying named quotient codes is
```
(2^m+1-d) product_{j=1}^{m-1}(2^j+1).
```
For fixed origin, fixed generator labels and fixed signs of generators as operators (no global generator sign flips), each code has 2^m inequivalent sign holonomies modulo vertex gauge. No assertion about unlabeled isometry classes is made.

Proof. Removing signs makes the involutions commute. The transitive permutation action therefore identifies the basis with F_2^d/C, where C is the stabilizer of the marked origin. Write e_v for the ordered Clifford product indexed by v. Its square is (-1)^q(v), q(v)=wt(v)(wt(v)-1)/2 mod 2, and its commutator exponent is
```
B(v,w)=wt(v)wt(w)+v dot w mod 2.
```
If v lies in C, e_v acts by a scalar sign at the origin, so q(v)=0. Consequently B vanishes on C. Conversely these conditions give commuting involutions in the right regular Clifford action. Choose a basis of C, and take their simultaneous +1 eigenspace, using a signed sum of the orbit of each coset representative. The normalized orbit sums form an orthonormal basis; left multiplication by e_i preserves it as signed permutations. The choice of +/- eigenvalue of each right generator gives all 2^dim(C) sign holonomies. Equivalently a sign character of the origin-fixing central extension with central -1 acting by -1 determines the induced signed permutation representation; the scalar at the marked origin is gauge invariant. Unit vectors e_i are forbidden in C precisely by the zero-diagonal restriction. A weight-two vector cannot lie in C since its q=1, so different colors never have the same neighbor.

For odd d the radical of B is exactly the all-ones vector r; q(r)=1 when d=3 mod4. Thus C intersects the radical trivially and its projection into V=<F_2^d>/<r> is totally isotropic in a nondegenerate alternating space of rank 2m. In particular dim C<=m. Conversely every Lagrangian L of V lifts uniquely to a q-zero subspace: within the inverse image of L the quadratic form is linear, with q(r)=1, so take its kernel. A lifted code contains e_i iff L contains the image of e_i. Those d images are pairwise nonorthogonal, since B(e_i,e_j)=1 for i!=j; hence no Lagrangian contains two.

There are product_{j=1}^m(2^j+1) Lagrangians, by counting incidences with nonzero vectors and passing to x^perp/<x>. Exactly product_{j=1}^{m-1}(2^j+1) contain a specified nonzero vector. Subtract the d disjoint forbidden families. For d>=7, 2^m+1>d, giving existence and the formula. For d=3, every nonzero q-zero vector has weight one, so C=0 is forced. This proves the complete compressed rank bound including arbitrary connected signed permutation systems, not only a predetermined quotient.

## Even unimodular consequence
For even c>=2 choose d=c^2-1. A=sum P_i is symmetric integral, A^2=dI and trace A=0 because each color has zero diagonal. Thus G=cI+A is positive definite, even integral and unimodular, with characteristic polynomial (X^2-2cX+1)^(N/2). Its two eigenvalues are c+/-sqrt(c^2-1). Rank N=8 for c=2 and N=2^(c^2/2) for c>=4 even. In particular:
- c=4,d=15: N=256, versus 32768 on the full cube. There are exactly 561196350 optimal named codes; 71833132800 marked sign holonomies. These are not isometry counts.
- c=6,d=35: N=262144, versus 34359738368 on the full cube.
This is a family of lattices of controlled basis spectrum; minimum norms and geometric applications beyond the E8 case are not claimed.

Explicit d=15 code: decimal generators [240,204,170,255,3840,13056,21760]. It is extended Hamming H8 direct sum shortened H7. The odd-weight allowed d=11 seed [1328,299,692,1802,936] has dimension5 and no unit vector; three disjoint H8 blocks added to this seed give d=35 and dimension17. Each H8 block is even and orthogonal to the others under B. This exhibits actual rank compression also where restricting to doubly even codes loses a factor two.

## Archive inputs
- [June oriented cut-cycle presymplectic rank](https://github.com/eliottcassidy2000/math/commit/ffecbdc7f88ae19111e8cf8f399b0c11022ce207): the old directed-cycle form is degenerate, and merely orthogonal subspaces are not Lagrangian. Here one must remove the all-ones radical before counting Lagrangians; q(r)=1 is decisive.
- [July even-graph flip-rank quotient](https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15): the same tile cube carries different quotient invariants. Here code quotients preserve anticommutation exactly but change physical dimension, and retaining signed stabilizer holonomy is necessary.
- [March band-limited Hamilton path spectrum](https://github.com/eliottcassidy2000/math/commit/eaca2483b5fcd9f4fcf2d3f540b748477979695f): Krawtchouk mode reduction motivates asking which physical quotient preserves the spectral levels; here the two eigenvalues survive by the operator identity, not a similarity of Hamilton path counts.

## Exact executable signed quotient replay
```js
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
function replay(d,gs){
 const n=1<<d;
 const sign=(x,y)=>{let t=0;for(let j=0;j<d;j++)if(y>>j&1)t^=pop(x>>(j+1))&1;return t?-1:1};
 let rep=new Int32Array(n).fill(-1),s=new Int8Array(n),rs=[];
 for(let r=0;r<n;r++){if(rep[r]>=0)continue;let k=rs.length;rs.push(r);rep[r]=k;s[r]=1;let orb=[r];
  for(let g of gs)for(let x of [...orb]){let y=x^g;if(rep[y]!==-1)throw Error("overlap");rep[y]=k;s[y]=s[x]*sign(x,g);orb.push(y)}}
 let ct=0;let step=(i,k)=>[rep[rs[k]^(1<<i)],s[rs[k]^(1<<i)]*sign(1<<i,rs[k])];
 for(let k=0;k<rs.length;k++){let seen=new Set([k]);for(let i=0;i<d;i++){let [a,si]=step(i,k);if(seen.has(a))throw Error("loops/parallel");seen.add(a);let [b,sj]=step(i,a);if(b!==k||si!==sj)throw Error("involution");
  for(let j=i+1;j<d;j++){let [c,sk]=step(j,k),[u,su]=step(j,a),[v,sv]=step(i,c);if(u!==v||si*su!==-sk*sv)throw Error("anticommute");ct++}}}
 return [d,rs.length,ct];
}
console.log(replay(3,[]),replay(11,[1328,299,692,1802,936]),replay(15,[240,204,170,255,3840,13056,21760]));
// [3,8,24], [11,64,3520], [15,256,26880]
```
The proof applies to arbitrary ranks; the 30,424 signed square checks are finite independent witness replays. 
