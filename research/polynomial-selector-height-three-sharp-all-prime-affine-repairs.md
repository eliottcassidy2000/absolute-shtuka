# The height-three selector has sharp all-prime repair budgets

For the [height-three unimodular counterexample](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ecfafe8fab2f561f27a1d827a6f013d3e6f8907a/research/polynomial-selector-height-three-exact-characteristic-rank-law.md), keep every one of the eight original/auxiliary forms. The minimum number of extra integral affine forms that makes the frame universal at all finite places is **two**. Among two-form repairs the minimum coefficient height, including constants, is **two**. If coefficients must lie in \(\{-1,0,1\}\), the minimum number is **three**.

| New forms allowed | Sharp repair |
|---|---|
| Two, height 2 | \(1+2x_1+2x_2-2x_3-x_4\), \(1+x_1+2x_2-2x_3\) |
| Three, height 1 | \(x_1-x_2-x_3-x_4\), \(x_2-x_3-x_4\), \(x_1-x_2+x_3\) |

At each of \((0,1,0,0)\) and \((0,0,1,0)\) in characteristic 2 the old tangent rank is exactly two. A single form cannot repair either point. For the height-one lower bound normalize the sign of each new form by making its first nonzero coefficient positive. A constant alone or two copies of the same normalized form cannot contribute the two missing directions. Plain enumeration now leaves **20 unordered pairs** after the six failures over \(\mathbb F_2\) are repaired, and **zero** after the 14 failures over \(\mathbb F_3\) are tested. The lower bound only needs the two prime fields.

The upper bounds use the [all-dimensional marked minor criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/725aff9d7a2878cc3ee342e8300351d79d2a0b19/research/polynomial-values-all-dimensional-marked-minor-unit-selector.md) in its form for an arbitrary bank. For each proposed set of vanished affine forms, compare the rank of their coefficient matrix to the rank with its constant column appended. Compare this to the gradient rank in the *remaining* forms. An actual point can have even more vanishing forms than proposed, never fewer. Thus a consistent zero system with deficient remaining gradients is an obstruction, and every actual obstruction supplies such a system. The divisibility condition on gcds of minors checks all characteristics, including extension fields, not just the six exceptional prime fields of the old bank. It also checks new primes created by the appended coefficients.

## Replay

```js
const A=[[-2,-2,3,2],[2,3,-3,-1],[3,1,-1,-2],[-3,-1,2,3]];
const base=Array.from({length:4},(_,i)=>[0,...Array.from({length:4},(_,j)=>+(i===j))]).concat(A.map(a=>[1,...a]));
const mod=(x,p)=>(x%p+p)%p;
function rank(M,p){M=M.map(r=>r.map(x=>mod(x,p)));let d=0;for(let j=0;j<(M[0]?.length||0);j++){
  let k=M.findIndex((r,i)=>i>=d&&r[j]);if(k<0)continue;[M[k],M[d]]=[M[d],M[k]];
  const v=M[d][j];for(let i=d+1;i<M.length;i++){let c=M[i][j];if(c)M[i]=M[i].map((x,k)=>mod(v*x-c*M[d][k],p));}d++;}return d;
}
function points(p){const R=[];for(let i=0;i<p**4;i++){let q=i,x=[];for(let j=0;j<4;j++){x.push(q%p);q=Math.floor(q/p);}let g=base.filter(f=>value(f,x,p)).map(f=>f.slice(1)),d=rank(g,p);if(d<4)R.push({x,g,d});}return R;}
function value([c,...g],x,p){return mod(c+g.reduce((a,b,i)=>a+b*x[i],0),p);}
function ok(F,R,p){return R.every(({x,g})=>rank(g.concat(F.filter(f=>value(f,x,p)).map(f=>f.slice(1))),p)===4);}
function bank(h){const W=[];for(let i=0;i<(2*h+1)**5;i++){let q=i,x=[];for(let j=0;j<5;j++){x.push(q%(2*h+1)-h);q=Math.floor(q/(2*h+1));}if(x.slice(1).some(Boolean)&&x.find(Boolean)>0)W.push(x);}return W;}
function det(M){return !M.length?1:M[0].reduce((s,x,i)=>s+(-1)**i*x*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function subs(n,k){const out=[];function f(i,s){if(s.length===k){out.push(s);return}for(let j=i;j<=n-k+s.length;j++)f(j+1,[...s,j]);}f(0,[]);return out;}
function div(M){const n=M.length,m=M[0]?.length||0,t=[1];for(let k=1;k<=Math.min(n,m);k++){let u=0;outer:for(const I of subs(n,k))for(const J of subs(m,k)){u=gcd(u,det(I.map(i=>J.map(j=>M[i][j]))));if(u===1)break outer;}t.push(u);}return t;}
function good(F){const M=base.concat(F),n=M.length;for(let j=0;j<1<<n;j++){
 const off=M.filter((_,i)=>(j>>i)&1),on=M.filter((_,i)=>!((j>>i)&1));
 const a=div(on.map(f=>f.slice(1)))[4]||0;if(a===1)continue;
 const J=div(off.map(f=>f.slice(1))),E=div(off.map(f=>[...f.slice(1),f[0]]));
 for(let r=0;r<J.length;r++){let q=gcd(a,E[r+1]||0),w=J[r];if(w===0)continue;if(q===0)return false;let d;while((d=gcd(q,w))>1)q/=d;if(q!==1)return false;}
 }
 return true;
}

const R2=points(2),R3=points(3),W=bank(1);
if(R2.filter(x=>x.d===2).map(x=>String(x.x)).join(";")!=="0,1,0,0;0,0,1,0")throw Error("rank-two points");
let a=0,b=0;for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)if(ok([W[i],W[j]],R2,2)){a++;if(ok([W[i],W[j]],R3,3))b++;}
if(a!==20||b!==0)throw Error("height one");
for(const F of [[[1,2,2,-2,-1],[1,1,2,-2,0]],[[0,1,-1,-1,-1],[0,0,1,-1,-1],[0,1,-1,1,0]]])if(!good(F))throw Error("all-prime repair");
```

The repaired bank meets the finite-place unit and tangent criterion. No height theorem or shtuka descent is used.

## Sharp sparsity at minimum number and coefficient height

Counting just the gradient entries, the height-two repair above uses seven nonzeros in total. **Seven is optimal for two forms of height at most two.** With totals 2,3,4,5,6 nonzero entries, the numbers of pairs remaining after characteristic 2 are 4,48,240,640,1104. After characteristic 3 only two pairs with six entries survive, and characteristic 5 excludes both. Thus at minimum coefficient height one of the two repaired forms must involve all four variables; no three-plus-three bank works.

```js
const P=[2,3,5],R=P.map(points),V=bank(2),wt=V.map(w=>w.slice(1).filter(Boolean).length);
const C=Array.from({length:5},()=>[0,0,0]);
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
 const k=wt[i]+wt[j];if(k>6)continue;
 for(let l=0;l<P.length&&ok([V[i],V[j]],R[l],P[l]);l++)C[k-2][l]++;
}
if(String(C)!=="4,0,0,48,0,0,240,0,0,640,0,0,1104,2,0")throw Error("sparsity");
```
