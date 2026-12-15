# Degree-five norm banks for three comparison fields, uniformly in the base

Extend the [two-field overlapping norm packet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7ef5fd956ec09d0bb0e233a14a5ea4ac3a15beff/notes/project04-overlapping-norm-bank.md) and the [large-base capacity criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/abf993a2ebf3ceb9f08ddf8c2c7e0fc4f185ee43/notes/project04-shared-norm-rank-cover-for-comparison-fields.md). Over **every** finite F_q, consider norm equations of degree at most five, each on a linear form with coefficients in its norm field. They must jointly cut out the origin in rank r simultaneously over the comparison extensions of degrees 2, 3 and 5.

**Exact optimum:** ceil(r/3), except that r=3 and r=6 require one more equation. In capacity form, one equation handles rank two, two equations rank five, and every m≥3 equations handle rank 3m. The construction does not require enough distinct irreducible polynomials to use coefficient interpolation and works already over F₂.

## Necessary capacities

A norm of degree a over comparison degree b has factors of degree a/gcd(a,b). Its vanishing is the union of the factor kernels. Choose one factor for each equation, so the total chosen linear rank must be at least r. The per-equation caps for b=(2,3,5) are

    a=1: (1,1,1)   a=2: (1,2,2)   a=3: (3,1,3)
    a=4: (2,4,4)   a=5: (5,5,1).

Add the first and last cap: every equation contributes at most six, so r≤3m. The minimum cap for one equation is at most two. For two equations, degrees 1,2 are componentwise dominated by 4; checking the six pairs from {3,4,5} shows that no pair reaches six simultaneously. Pair (4,5) reaches five.

## Uniform overlapping blocks

The rank-nine block has two four-coordinate registers A=(a₀,…,a₃), C=(c₀,…,c₃), and one scalar x. Use the full degree-four power-basis norms on A,C. Use a degree-five power-basis norm on

    (x,a₂,a₃,c₂,c₃).

Here and below a tuple in a degree-d norm means the coefficients of a linear form in the power basis of a degree-d generator. To reach rank twelve or fifteen, add k=1 or k=2 three-coordinate registers (u_j,v_j,w_j), each with its full cubic norm. Add the 2k tail coordinates v_j,w_j to distinct respective slots among (a₂,a₃,c₂,c₃) in the **same** quintic norm. The degree-four and cubic norms otherwise stay unchanged.

- Over comparison degree 2, the cubic norms kill all new coordinates. The quintic norm then kills x and all four old tails. Each remaining quartic norm is supported on the first two power-basis coefficients. All its selected factors have degree two, so each selected factor is injective on those coefficients.
- Over degree 5, the quartic and cubic norms are still field norms and kill their registers. The remaining quintic norm of the scalar x vanishes only when x=0, even though the quintic algebra splits.
- Over degree 3, the quartics and quintic are field norms. The quartics kill A,C. The quintic then kills x and the added 2k tail coordinates. The residual cubic norms now read scalars u_j and kill them.

Thus m=3,4,5 attain ranks 9,12,15. Direct sums give every m≥3. Setting any discarded coordinates to zero gives all smaller ranks up to that capacity. For rank two, put two coefficients in one quartic norm. For rank five use one full quartic on A and a quintic on (x,a₂,a₃); the degree-two comparison kills the quintic first, the degree-five comparison kills the quartic first, and over degree three both are field norms. This fills the small cases.

For a comparison degree divisible by 60 all these degrees split, so a bank of m<r still fails there by the same selected-factor rank argument. The theorem is about the three named comparison fields, not replacement of the [base-change-safe Project 04 coordinate equations](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0983db4e125c897b2e1c1d6f244b938e0340d99/sources/heraclitus-project04-finite-coefficient-descent-profile-20261215.md) or a fresh Lean build.

## Historical mechanism checks

The [September signed norm-five network](https://github.com/eliottcassidy2000/math/blob/a92c9a600d11d46ad13e3d27cebbcd29db43ac86/05-knowledge/results/lrc14_norm_five_overnight_hexagon_sep05.md) distinguishes a network constraint from a physical one; here the same overlap network is read in different valid orders over different fields. The [October rhombus field escape](https://github.com/eliottcassidy2000/math/blob/a92c9a600d11d46ad13e3d27cebbcd29db43ac86/05-knowledge/results/rhombus_overlap_elliptic_20261011.md) warns that adjoining a comparison field can change geometric incidence; here the deliberate change is the rank of a factor projection. The [septimal circle overlap](https://github.com/eliottcassidy2000/math/blob/a92c9a600d11d46ad13e3d27cebbcd29db43ac86/05-knowledge/results/symmetry_growth_fibers_20261201/LRC-OVERLAP.md) conditions on a marked fiber before summing its capacities; here the surviving coordinates are similarly conditioned, but these are exact linear kernels and not asymptotic clock measures.

Replay: over the base F₂, verify rank for all 40 choices of one split factor per equation across the three comparison fields and the three packet sizes.

```js
console.log((()=>{
let checked=0;
for(let b of [2,3,5]){
 const q=1<<b,R={2:7,3:11,5:37}[b],mul=(a,c)=>{let z=0;while(c){if(c&1)z^=a;c>>=1;a<<=1;if(a&q)a^=R;}return z;};
 const inv=x=>{for(let y=1;y<q;y++)if(mul(x,y)===1)return y;throw Error("inverse");};
 const gcd=(a,c)=>c?gcd(c,a%c):a;
 const rem=(f,d)=>{const y=f.slice(),k=d.length-1;for(let i=y.length-1;i>=k;i--)for(let j=0;j<k;j++)y[i-k+j]^=mul(y[i],d[j]);return Array.from({length:k},(_,i)=>y[i]??0);};
 const f={3:[1,1,0,1],4:[1,1,0,0,1],5:[1,0,1,0,0,1]};
 const factor=a=>{const d=a/gcd(a,b);if(d===a)return [f[a]];const L=[];for(let k=0;k<q**d;k++){const y=Array.from({length:d},(_,i)=>Math.floor(k/q**i)%q).concat(1);
 if(rem(f[a],y).every(x=>!x))L.push(y);}if(L.length!==gcd(a,b))throw Error("factor");return L;};
 const rank=(A,n)=>{A=A.map(v=>v.slice());let r=0;for(let j=0;j<n;j++){const p=A.findIndex((row,i)=>i>=r&&row[j]);if(p<0)continue;[A[r],A[p]]=[A[p],A[r]];const c=inv(A[r][j]);A[r]=A[r].map(x=>mul(x,c));for(let i=r+1;i<A.length;i++)if(A[i][j]){const a=A[i][j];A[i]=A[i].map((x,k)=>x^mul(a,A[r][k]));}r++;}return r;};
 for(let k=0;k<=2;k++){
  const eq=[[[0],[1],[2],[3]],[[4],[5],[6],[7]],[[8],[2],[3],[6],[7]]],n=9+3*k;
  for(let j=0;j<k;j++){eq.push([[9+3*j],[10+3*j],[11+3*j]]);eq[2][1+2*j].push(10+3*j);eq[2][2+2*j].push(11+3*j);}
  const go=(i,A)=>{if(i===eq.length){checked++;if(rank(A,n)!==n)throw Error([b,k]);return;}
  for(const g of factor(eq[i].length)){const S=Array.from({length:g.length-1},()=>Array(n).fill(0));eq[i].forEach((cols,j)=>{const p=rem(Array.from({length:j+1},(_,i)=>i===j?1:0),g);cols.forEach(c=>p.forEach((x,h)=>S[h][c]^=x));});go(i+1,A.concat(S));}};
  go(0,[]);
 }
}
return checked;
})());
```
