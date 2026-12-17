# One nested physical column bank attains every local wild-jet Smith sum

The [complete Smith formula for a split branch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/16d993c72526218748ad9afc370979c5c8a57670/sources/project03-single-wild-jet-complete-smith-via-weighted-p-ordering.md) minimizes a seeded Vandermonde valuation separately for each size. The optimizing **physical labels can instead be chosen as one nested chain**. Moreover one residue tree, with a single seed release and a single label insertion per stage, computes all of them in O(N log²(N+2)) tree operations for a length N+1 branch. This speeds up the split-bank Smith calculation; it does not identify a marked inclusion of unsplit banks, or give cross-prime gluing.

## Nested minimizing minors over any DVR

Let M be any nonsingular square matrix over the fraction field of a DVR. For each r, look only at its last r rows, and among r-column sets minimize the valuation of a nonzero determinant. Given **any** optimal column set J for r−1, it extends to an optimal set for r.

In fact the selected columns in the last r−1 rows generate the entire column lattice of those rows. By Cramer's rule, the coefficients expressing any other column in the selected basis are integral: replacing a basis column cannot have a lower determinant valuation than the optimal one. Apply these subtractions as integral unimodular column operations to the matrix of the last r rows. All nonselected columns now vanish in the last r−1 rows. Every nonzero r-minor in the transformed matrix must use all r−1 selected columns plus one other column. The ideal of r-minors is unchanged, and each such minor equals the original determinant on the same column set. This proves the claim and shows that any minimum at each step is safe, not just a specially chosen tie break.

## Specialization to the physical monomial labels

Use the matrix from the pinned inverse proof whose entry at row i, physical column j is binom(j/d,i), 0≤i,j≤N. The minimum on its last r rows, with a=N−r+1, gives the r largest Smith exponents of the forward bank, using the row normalization there. In the seeded formula, the cost of adding j to the already selected J is simply

    c_a(j) = Σ_(0≤k<a) v_p(j−dk) + Σ_(i∈J) v_p(j−i).

The term dependent only on J does not affect the minimizer. Thus choose the least score over available labels for the next column, and never discard a chosen label. After choosing it, release seed d(a−1) if there is a next stage. When computing the optimal total cost e_r, also subtract that seed's interaction with the **previously chosen** labels from the prior value before adding the new winning score. Equivalently one can release it just after recording e_r, and include the newly selected label in the decrement for the next stage. Seed labels coinciding with physical labels are suspended only while they are seeds; selected labels are suspended permanently.

For d=6, p=3, N=12, one chain is 1,2,4,5,7,8,10,11,3,9,12,6,0. Each prefix is optimal for its own set of last rows, even though the seed set changes at every step. Reversing the differences of the cumulative largest-factor values gives the complete increasing profile. The order is a local optimum and need not coincide at different primes.

## Residue tree implementation

List physical labels in low-digit-first order so each residue class modulo p^h is an interval. For each seed or selected label z, a score update of ±v_p(j−z) equals ±1 on every residue interval matching z, at each depth 1 through floor(log_p N). Beyond that depth there is at most one matching physical label: use one extra point update for the remaining valuation unless it equals z, in which case the label is suspended. The shallow self-contribution used by the implementation is harmless: it is subtracted before a released seed label becomes available. Keep active minima with a lazy segment tree and selected population counts in the same residue intervals. The counts compute the removed seed's total interaction with the chosen set during the same traversal. A winning label is read from the segment tree root. Initial seed additions, insertions, releases and all row-normalization sums require O(N log²(N+2)) tree operations and O(N) stored tree entries; integer remainder and valuation costs are separate. Large strides do not require growing the residue tree past the physical label range.

The [marked-lattice principle](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) is retained: a numerical profile is not a marked lattice comparison. This algorithm additionally returns a single, physically named witness for each determinantal divisor. That is still only a local witness.

## Replay

Compares 3,360 cumulative values with direct modular Smith elimination, and executes the same nested algorithm at stride 3^1000 without constructing the enormous matrix coefficient bank.

```js
console.log((()=>{

function choose(n,k){if(k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x}
function inv(a,N){let x=1n,y=0n,b=N;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("unit");return (x%N+N)%N}
function vals(A,P,L,N){let d=A.length,ans=[];const v=x=>{if(!x)return L;let i=0;while(x%P===0n){i++;x/=P}return i};
 for(let j=0;j<d;j++){let t=L,ix=-1,iy=-1;
  for(let i=j;i<d;i++)for(let k=j;k<d;k++){const h=v(A[i][k]);if(h<t){t=h;ix=i;iy=k}}
  if(ix<0)throw Error("precision");ans.push(t);
  [A[j],A[ix]]=[A[ix],A[j]];for(const row of A)[row[j],row[iy]]=[row[iy],row[j]];
  const b=P**BigInt(t),u=inv(A[j][j]/b,N);
  for(let i=j+1;i<d;i++){const c=(A[i][j]/b)*u%N;
   for(let k=j+1;k<d;k++)A[i][k]=((A[i][k]-c*A[j][k])%N+N)%N}
 }return ans;
}

function vf(p,n){let z=0;for(let q=p;q<=n;q*=p)z+=Math.floor(n/q);return z}
function nested(p,d,N){
 const mod=[1];while(mod.at(-1)<=N)mod.push(mod.at(-1)*p);
 const dep=Math.max(0,mod.length-2),deep=mod.at(-1),P=BigInt(p);
 const dj=BigInt(d),ord=Array.from({length:N+1},(_,j)=>j);
 function rev(j){let r=0;for(let q=1;q<deep;q*=p){r=r*p+j%p;j=Math.floor(j/p)}return r}
 ord.sort((i,j)=>rev(i)-rev(j));
 const loc=[],R=mod.map(()=>new Map),S=new Set;
 ord.forEach((j,i)=>{loc[j]=i;for(let k=1;k<=dep;k++){
   const r=j%mod[k],m=R[k];if(!m.has(r))m.set(r,[i,i+1,0]);else m.get(r)[1]=i+1;
 }});
 const size=2**Math.ceil(Math.log2(N+1)),L=new Float64Array(2*size),V=new Float64Array(2*size),J=new Int32Array(2*size);
 for(let i=0;i<size;i++){V[size+i]=i<=N?0:Infinity;J[size+i]=i}
 const pull=h=>{const c=V[h*2]<=V[h*2+1]?h*2:h*2+1;V[h]=L[h]+V[c];J[h]=J[c]};
 for(let h=size-1;h>0;h--)pull(h);
 function add(a,b,z,h=1,l=0,r=size){
  if(a>=r||b<=l)return;
  if(a<=l&&r<=b){L[h]+=z;V[h]+=z;return}
  const m=(l+r)/2;add(a,b,z,h*2,l,m);add(a,b,z,h*2+1,m,r);pull(h);
 }
 function toggle(j,live){
  const h=size+loc[j];V[h]=live?L[h]:Infinity;
  for(let f=h>>1;f>0;f>>=1)pull(f);
 }
 function update(z,sign){
  let cov=0;
  for(let h=1;h<=dep;h++){
   const I=R[h].get(Number(z%BigInt(mod[h])));if(I){add(I[0],I[1],sign);cov+=I[2]}
  }
  const j=Number(z%BigInt(deep));if(j<=N&&BigInt(j)!==z){
   let h=(BigInt(j)-z)/BigInt(deep),e=1;while(h%P===0n){e++;h/=P}
   add(loc[j],loc[j]+1,sign*e);if(S.has(j))cov+=e;
  }
  return cov;
 }
 for(let k=0;k<N;k++){const z=dj*BigInt(k);update(z,1);if(z<=N)toggle(Number(z),false)}
 const labels=[],e=[],smith=[];let E=0,T=0;
 for(let a=N;a>=0;a--){
  const j=ord[J[1]];
  if(!Number.isFinite(V[1])||S.has(j))throw Error("candidate");
  E+=V[1];e.push(E);labels.push(j);
  T+=vf(p,a)+a*vp(dj,P);smith.push(T-E);
  if(a===0)break;
  toggle(j,false);update(BigInt(j),1);S.add(j);
  for(let h=1;h<=dep;h++)R[h].get(j%mod[h])[2]++;
  const z=dj*BigInt(a-1);E-=update(z,-1);
  if(z<=N&&!S.has(Number(z)))toggle(Number(z),true);
 }
 return {labels,e,smith};
}
function vp(x,p){let k=0;while(x%p===0n){x/=p;k++}return k}
let count=0;
for(const p of [2,3,5,7])for(const d of [1,2,3,4,6,9,18])for(let N=0;N<=14;N++){
 const P=BigInt(p),L=180,M=P**BigInt(L),z=nested(p,d,N);
 const A=Array.from({length:N+1},(_,i)=>Array.from({length:N+1},(_,j)=>choose(d*j,i)%M));
 const V=vals(A,P,L,M);let t=0;
 for(let k=0;k<V.length;k++){
  t+=V[V.length-1-k];if(z.smith[k]!==t)throw Error([p,d,N,k,z,V]);count++;
 }
}
return {count,fixture:nested(3,6,12),massiveStride:nested(3,3n**1000n,31).labels};
})())
```
