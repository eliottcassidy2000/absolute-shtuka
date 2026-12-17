# How many roots in the 415-root split witness need a second digit?

In the [sharp p=23 census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md), the 22 minimum inventories are one dilation orbit, all with one spare residue-zero root. At each minimum inventory measure one further, **chart-dependent** cost: use representatives u=0,…,22, write every normalized root as u+23δ modulo 23², and count roots with δ≠0. Repeated roots count with multiplicity. The sharp global cost is **20 when e=1, and 21 for every e≥2**, among the 415-root witnesses of that source. It is not a height bound or a terminal Witt witness.

| Depth | Minimum moved roots within a given inventory | Number of inventories |
|---|---|---|
| e=1 | 20,21,22 | 1,20,1 |
| e≥2 | 21,22 | 3,19 |

The first minimum occurs at dilation 22 of the named representative. The deeper minimum occurs at dilations 8, 15, 17. Although dilation preserves the original root-budget question, it does not preserve the second digit relative to the canonical integer representatives.

## Sharp mass versus second-digit sparsity, for e≥3

The [independent mass bound and balancing construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a4fb289dec3bedcdd1dc018d3c1327ec0bd59aa4/sources/project11-split-wild-sharp-root-mass-and-height-trade.md) give an exact tradeoff when this mark is retained. Among the 415-root witnesses at depth e≥3:

- At the minimum movement count **21**, the least total absolute root mass is **6·23^(23e)**.
- Allowing one more movement, to **22**, gives the unrestricted optimum **23^(23e)**.

Indeed it is only dilations 8,15,17 that permit 21 movements. The representative has g=1, so their actual root sums are respectively congruent to −8,−15,−17 times 23^(23e) modulo 23^(23e+1). The least absolute multiple on these three classes is 6 times, attained at dilation 17 with positive sign. At dilation 22 the target multiplier is +1 and the exact movement budget is 22. In both cases the cited slot-by-slot balancing uses changes of the normalized roots by multiples of 23^(e(23−2)+1), which leave every second digit fixed. Since 23^(e−1)≥415 for e≥3, its positivity argument applies at either target sum. This gives the two sharp mass values, not merely a lower bound. At e=2 the digit bound still holds but this positivity argument is not asserted.

## Repair cost on the third digit

The 17 occupied nonzero residues have unique displacement sums S_u modulo 23: the rows j=2,…,22 contain a weighted Vandermonde with rank 17. All S_u and the spare displacement S₀ are nonzero in the representative. On dilation by t these sums multiply by t in the field: the change in choice of representative adds a common carry to all 23m_u roots at u and so vanishes in the sum. At least 18 movements are therefore mandatory before imposing the next digit.

Take the baseline at each u to have just one displaced root with δ=S_u; the spare has its required displacement S₀. Compute the normalized moments modulo 23³ and divide their active residuals by 23². The active rows are 1,…,21 for e=1 and 1,…,22 otherwise. The target first moment has valuation far above 3, so is zero in this computation. A change Q_u−S_u² in the square sum of the first displacements gives coefficient binom(j,2) u^(j−2) at this digit; the carry in the sum and changes of the next digits are arbitrary first-derivative columns j u^(j−1). These are the same two columns as in the [named-pair lifting theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md).

Let A(X)=∏(X−u) over the occupied nonzero residues. A basis of the left kernel of all first-derivative columns is obtained by integrating X^h A(X) for 0≤h<J−17, with J the last active row. Evaluating those relations on the square-sum adjustment column gives A′(u)u^h/2. Thus a small weighted Vandermonde system records exactly the projected third-digit bill, with four or five rows. Every choice of at most that many columns is independent.

For a prescribed S≠0, one moved root realizes Q=S². Two moved roots realize Q exactly when there are nonzero x,y with x+y=S and x²+y²=Q; enumerate x in F₂₃. If neither works, three suffice: fixing the sum leaves a translate of a nondegenerate binary quadratic form, which represents every field element. No choice with Q≠S² costs less than one extra moved root. The integer replay tests by increasing support and stops when a larger support cannot improve the best extra cost. For e=1, dilation 22 changes the square sums at residues 19 and 5 to 14 each, with displacement sums 2 and 1. For e≥2, dilation 8 is attained by two displaced roots each at residues 8,4,12, with square sums 15,16,22 respectively. These repairs add two or three movements to the 18 mandatory ones.

There are still many roots with zero first displacement at each occupied residue; keep a named pair with one zero and one nonzero displacement. The higher-digit adjustments of the cited theorem apply to that pair, do not change displacements modulo 23, and span every remaining active row. Thus the third-digit lower bound is also exact at all deeper precisions. The only role of point-probe aliasing here is the owner's fixed split-product research sector. It does not supply the auxiliary-polynomial theorem.

The proof retains [marked consecutive digits](https://github.com/eliottcassidy2000/math/blob/1a3f5215f1c7fc27dbbcfb950efa168c44f96787/research/mondrian-valuation-stripping-exact-stationary-law.md), [a derivative lattice rather than a pooled total](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d1b9c1e6c0ae4aa27f2b47a809fafc634a1314d/sources/project11-directional-shift-stabilizer-hankel-smith.md), and [physical moved positions versus report count](https://github.com/eliottcassidy2000/math/blob/a1f1e729da4287f3b9ff601239c7577e1544ced6/research/gilbreath-seven-cells-six-xors-full-mixed-fault-frontier.md). These are analogies of the observer, not transfers of bounds.

```js
console.log((()=>{
const p=23, mod=x=>((x%p)+p)%p, inv=Array.from({length:p},(_,x)=>{for(let j=1;j<p;j++)if(x*j%p===1)return j;return 0});
const u0=[1,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19];
const s0=[21,11,21,22,21,10,6,20,7,2,16,15,21,13,22,22,9];
const pow=(x,j,n=p)=>{let y=1;while(j--)y=x*y%n;return y;};
function one(t,e){
 const U=u0.map((u,i)=>[mod(u*t),mod(s0[i]*t),u===8?2:1]), S0=mod(16*t), L=U.length, J=e===1?21:22,D=J-L,M3=p**3;
 let A=[1];for(const [u] of U){const B=Array(A.length+1).fill(0);for(let i=0;i<A.length;i++){B[i]=mod(B[i]-u*A[i]);B[i+1]=mod(B[i+1]+A[i]);}A=B;}
 const R=Array(J+1).fill(0);
 for(let j=1;j<=J;j++){
   let r=pow(p*S0,j,M3);for(const [u,s,m] of U)r=(r+(p*m-1)*pow(u,j,M3)+pow(u+p*s,j,M3))%M3;
   if(r%(p*p))throw Error('early'); R[j]=r/(p*p);
 }
 const Y=Array.from({length:D},(_,h)=>mod(-A.reduce((z,a,i)=>z+a*inv[i+h+1]*R[i+h+1],0)));
 const C=Array.from({length:D},(_,h)=>U.map(([u])=>mod(inv[2]*pow(u,h)*U.reduce((z,[v])=>v===u?z:mod(z*(u-v)),1))));
 const kcost=U.map(([,s])=>{
   const c=Array(p).fill(3);
   for(let a=1;a<p;a++){const b=mod(s-a);if(b)c[mod(a*a+b*b)]=2;}
   c[mod(s*s)]=1;return c;
 });
 let best=2*D+1,sol=null, by={};
 function submit(cols){
   const A=C.map((r,i)=>[...cols.map(j=>r[j]),Y[i]]), K=cols.length;
   for(let j=0;j<K;j++){
      let i=j;while(i<D&&!A[i][j])i++;if(i===D)throw Error('unexpected dependence');
      [A[i],A[j]]=[A[j],A[i]];const m=inv[A[j][j]];A[j]=A[j].map(x=>mod(x*m));
      for(i=0;i<D;i++)if(i!==j){const a=A[i][j];A[i]=A[i].map((x,c)=>mod(x-a*A[j][c]));}
   }
   if(A.slice(K).some(r=>r[K]))return;
   let cost=0;const q=cols.map((j,i)=>{const s=U[j][1],x=mod(A[i][K]+s*s);cost+=kcost[j][x]-1;return x});
   if(cost<best){best=cost;sol=cols.map((j,i)=>[U[j][0],U[j][1],q[i],kcost[j][q[i]]]);}
 }
 function subsets(n,k,cols=[]){if(!k)return submit(cols);for(let j=n;j<=L-k;j++)subsets(j+1,k-1,[...cols,j]);}
 for(let k=0;k<=D;k++){if(k>=best)break;subsets(0,k);}
 if(best>D)throw Error('need check larger subsets');
 return [t,e,best,sol];
}
const out=[];for(let e=1;e<=2;e++)for(let t=1;t<p;t++)out.push(one(t,e));const H=[1,2].map(e=>out.filter(x=>x[1]===e).reduce((z,x)=>(z[x[2]]=(z[x[2]]??0)+1,z),{}));
if(JSON.stringify(H)!=='[{"2":1,"3":20,"4":1},{"3":3,"4":19}]')throw Error(JSON.stringify(H));
return H;
})());
```
