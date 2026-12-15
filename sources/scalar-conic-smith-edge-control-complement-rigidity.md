# Conic Smith edge banks are dual to planar rigidity

The [multipartite edge-bank result](https://github.com/eliottcassidy2000/absolute-shtuka/commit/beeb6b8a0734d8ce3c1d36ff54d8bf950a1a4f88) admits an exact test for **arbitrary patterns of available edges**. Let t₁,…,tₙ be distinct scalars in an odd prime field and take the hollow Gram matrix Sᵢⱼ=(tᵢ−tⱼ)², with n≥4. Its radical K is the kernel of the three moments against 1,t,t². Let E be the Gram edges available to adjust, and H the complementary graph of fixed edges. Draw H on the parabola at Pᵢ=(tᵢ,tᵢ²). Then
```
codimension of the controllable symmetric block on K
    = |H| − rank of the planar rigidity matrix of (H,P).
```
In particular E controls every first-digit direction iff the **fixed edges have no self-stress**, and a minimum-sized E does so iff H is infinitesimally rigid. This is the rigidity of the specified finite-field embedding, not a generic combinatorial sparsity test. For lifting the residual symmetric block with a full bank, apply the [digitwise control criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/69d6380cd9bbb1f10111999cecf51d944f3a0db1) only in its usual fixed-chart setting; the present identity is a first-digit rank identity.

## Exact complementary ranks

Let V have columns 1,t,t². Restricting a symmetric perturbation D to K has kernel precisely D=VAᵀ+AVᵀ for an n×3 matrix A: in coordinates adapted to K this is the space with zero radical-to-radical block, and V spans the annihilator of K. The presentation has three redundancies A=VC with C skew. The hollow condition, in odd characteristic, is Aᵢ·Vᵢ=0 at each vertex. Write
```
Aᵢ = (−tᵢuᵢ−tᵢ²vᵢ, uᵢ, vᵢ).
```
On an edge, Dᵢⱼ=(tⱼ−tᵢ)[uᵢ−uⱼ+(tᵢ+tⱼ)(vᵢ−vⱼ)]. Since the leading factor is a unit, the restrictions Dᵢⱼ=0 for fixed edges are exactly the rigidity conditions (Pᵢ−Pⱼ)·((uᵢ,vᵢ)−(uⱼ,vⱼ))=0, with another nonzero row scaling. The kernel dimension on available edges E is therefore 2n−3−rank R_H. Subtract it from |E| and use dim Sym(K)=binom(n−2,2)=binom(n,2)−(2n−3). This also gives the exact rank loss when the bank is not full.

## What K₅, K₃,₃, and the prism actually do

* The K₅ available bank on seven marks leaves two fixed anchors joined to one another and to every other vertex. Each anchored triangle has three distinct points on the parabola and is noncollinear. Glue the triangles at their common edge: the fixed graph is rigid with 11 edges, so the ten K₅ edges give full control.
* A **fixed** K₃,₃ on six parabola points has a nontrivial flex: use (uᵢ,vᵢ)=(−2tᵢ,1) on its first part, and (2tᵢ,−1) on its second. This kills every cross edge and cannot be a rigid translation or rotation. The complementary available bank (two triangles) loses a direction. The **available** K₃,₃ in the earlier result is the opposite experiment: its fixed complement is two triangles, which have no stress even though their union is flexible.
* For a fixed triangular prism, pin one triangle. The other triangle can only translate and rotate, so the three matching edges (aᵢ,bᵢ) test a 3×3 matrix with rows (1,aᵢ+bᵢ,aᵢbᵢ). In fact its velocity is (U−ω bᵢ²,V+ω bᵢ), and each matching edge tests U+(aᵢ+bᵢ)V+aᵢbᵢω. Thus the prism fails exactly when all three pairs come from one projective involution: a null vector gives α+β(a+b)+γab=0, or b=(−βa−α)/(γa+β). Its matrix has trace zero and is invertible; otherwise the bilinear polynomial factors as a scalar times (a−r)(b−r), which cannot vanish on three disjoint pairs (the constant degeneracy is equally impossible). Over F₁₁ the pairs (0,3),(1,4),(2,6) are rigid, whereas (1,−1),(2,−2),(3,−3) have a flex. Same abstract graph, different Smith control.

The obstruction is not planarity: the rigid prism can be drawn planar, and the flexible prism is the same abstract graph. It is the actual placement of the marked points. This gives a geometric dictionary for the K₅ and K₃,₃ comparison without identifying it with the Kuratowski theorem or a projective Lean lift.

## Replay

The code compares the two ranks for every one of the 65,536 complementary pairs of banks in the two six-point charts and checks the seven-point K₅ case separately.

```js
function compare(p,t,all,extra){
 const n=t.length,r=n-3,mod=x=>(x%p+p)%p, inv=x=>{for(let y=1;y<p;y++)if(mod(y*x)===1)return y;throw Error("zero");};
 const rk=A=>{A=A.map(v=>v.map(mod));let k=0;for(let j=0;j<(A[0]?.length??0)&&k<A.length;j++){const i=A.findIndex((v,l)=>l>=k&&v[j]);if(i<0)continue;[A[i],A[k]]=[A[k],A[i]];const a=inv(A[k][j]);for(let l=k+1;l<A.length;l++){const c=mod(A[l][j]*a);if(c)for(let x=j;x<A[l].length;x++)A[l][x]=mod(A[l][x]-c*A[k][x]);}k++}return k};
 const E=[],R=[],B=[];
 const V=t.map((x,i)=>Array.from({length:r},(_,k)=>{
   if(i>=3)return Number(i===k+3);
   let l=1;for(let j=0;j<3;j++)if(i!==j)l=mod(l*(t[k+3]-t[j])*inv(t[i]-t[j]));return mod(-l);
 }));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   E.push([i,j]);
   const a=Array(2*n).fill(0),s=t[i]+t[j];a[2*i]=1;a[2*i+1]=s;a[2*j]=-1;a[2*j+1]=-s;R.push(a);
   const b=[];for(let x=0;x<r;x++)for(let y=x;y<r;y++)b.push(V[i][x]*V[j][y]+V[j][x]*V[i][y]);B.push(b);
 }
 function evalMask(H){const m=E.filter((_,k)=>H>>k&1).length,u=rk(R.filter((_,k)=>H>>k&1)),v=rk(B.filter((_,k)=>!(H>>k&1)));if(r*(r+1)/2-m+u!==v)throw Error("rank identity");return [u,v];}
 if(all)for(let h=0;h<1<<E.length;h++)evalMask(h);
 return extra.map(fn=>evalMask(E.reduce((z,[a,b],i)=>z+(fn(a,b)?1<<i:0),0)));
}
const prism=(a,b)=>(a>=3)===(b>=3)||b===a+3;
const b33=(a,b)=>a<3&&b>=3;
const a=compare(11,[0,1,2,3,4,6],true,[prism,b33]);
const b=compare(11,[1,2,3,10,9,8],true,[prism,b33]);
const c=compare(11,[0,1,2,3,4,5,6],false,[(a,b)=>a<2]);
if(String(a)!=="9,6,8,5"||String(b)!=="8,5,8,5"||String(c)!=="11,10")throw Error(JSON.stringify([a,b,c]));

```
