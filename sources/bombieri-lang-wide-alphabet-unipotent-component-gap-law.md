# Wide-alphabet B−1 lift law: component gaps and the 3m boundary

This extends the [binary valuation classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e252f304fbc27465fe734d477b3d8f326ca7051/sources/bombieri-lang-binary-donor-unipotent-prime-cutoff.md) to digits 0,...,m (m≥1). Take a full tournament of order n≥4 with z_v=B(z_u+ε_uv). Fix a prime p dividing B−1, h=v_p(B−1), and precision k, under the one-width hypothesis p^min(k,h)≥3m.

Let c be the number of strongly connected components, in their unique forward order, and s count pure endpoints. Labelings in the ordered sector are exactly nondecreasing integer heights D on those components, with min D=0 and max D≤m, using ε_uv=D_v−D_u. There are c−1 consecutive gaps. The s gaps adjacent to singleton pure endpoints are unrestricted; the other r=c−1−s are called interior gaps.

- If k≤h, all gaps are unrestricted. The count is binom(m+c−1,c−1). At equality p^k=3m, add one if the board has a cyclic partition into three nonempty shores; its cross labels are all m and its internal labels are zero.
- If k>h, every interior gap must be divisible by P=p^(k−h), with no cyclic exception, even if p^h=3m. Thus the count is the sum over t≥0 with Pt≤m of binom(t+r−1,r−1) binom(m−Pt+s,s); if r=0 the first factor means only t=0. For each admitted labeling the number of scalar lifts is p^min(k,h).

## Why the circular chart unfolds, or has exactly three shores

At the lower modulus q=p^min(k,h), the equations are additive: the clockwise residue difference along every arrow is in [0,m]. Mark one scalar 0. The rest are from [0,b] or [q−a,q−1] with a,b≤m, using the true occupied extremes. The two extremes must lie within circular distance m. If q>3m, then a+b≤2m<q−m, so a+b≤m. The heights therefore unfold into one interval of length m and the directions between distinct heights are forced. At q=3m there is one extra case: a=b=m, with 0,m,2m occupied. Any other residue is too far from one of these three, so the three shores and their labels follow. Uniqueness up to cyclic rotation is the same three-anchor argument as in the binary note. If q=p^h=3m and k>h, this alternative cannot lift: a three-shore directed cycle forces (B³−1)z=−Bm(B²+B+1). Here p=3 and m=3^(h−1); the right side has valuation h and the left side at least h+1.

## Interior heights at higher precision

For h<k≤2h put P=p^(k−h). Modulo P, B=1, so every z_i−D_i has a common residue −d. For each transitive face i→j→l and i→l the exact two-route comparison forces (B−1)(z_i+D_j−D_i)=0 mod p^k. Thus its middle height D_j equals d mod P. Every interior height appears as a middle height: any occupied block strictly between other blocks uses a vertex in each neighboring direction; an extreme block with at least two vertices uses an internal arrow and a vertex from the other side. An exceptional singleton extreme block is a pure endpoint. When only one height is occupied there is nothing to check. Consequently all heights of nonendpoint vertices are congruent modulo P. In particular this is equivalent to the stated interior-gap test on strong components, even if several consecutive components share the same height.

Conversely, choose a common interior residue d. Set z_i=D_i−d for all vertices except a pure sink, for which set z_sink=B(D_sink−d). Then each arc with a non-sink head automatically obeys its required equation by (B−1)(D_head−d)=0, and each arc entering the pure sink obeys it by construction. A pure source may be arbitrary in D because no arrow enters it. The argument is valid at every k when the gap test holds. For k>2h, necessity already at depth 2h forces the interior heights literally equal, since p^h≥3m>m, which is equivalent to the stronger gap test. The number of lifts is the size of the homogeneous kernel: a transitive face pins (B−1)z_i=0, then all coordinates agree; there are exactly p^min(k,h) possible common scalars.

The count follows by distributing t units among the r interior gaps and at most m−Pt units among the s endpoint gaps. The replay checks 704 board/prime/precision cases with m up to 2, across the onset of the lift restriction. The equality case q=3m is a separate exact proof above; the replay uses strict inequality.

```js

const pp=[[9,2,2,3,5],[25,2,2,3,5],[26,5,1,2,4],[122,11,2,1,2]];
const choose=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r};
let cases=0;
for(const [B,p,m,lo,hi] of pp)for(let k=lo;k<=hi;k++){
 let h=0,b=B-1;while(b%p===0){b/=p;h++}
 if(p**Math.min(k,h)<=3*m)continue;
 let q=p**k,inv=1;while(B*inv%q!==1)inv++;
 const md=x=>(x%q+q)%q;
 for(let mask=0;mask<64;mask++){
  let E=Array.from({length:4},()=>Array(4).fill(0)),O=Array(4).fill(0),j=0;
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
    const [u,v]=(mask>>j++)&1?[b,a]:[a,b];E[u][v]=1;O[u]++;
  }
  let cuts=0;
  for(let a=1;a<15;a++)if(E.every((r,u)=>!(a>>u&1)||r.every((x,w)=>(a>>w&1)||x)))cuts++;
  const c=cuts+1,s=O.filter(d=>d===0||d===3).length,r=c-1-s;
  let predicted=0;
  if(k<=h)predicted=q*choose(m+c-1,c-1);
  else{const P=p**(k-h);
   for(let t=0;P*t<=m;t++)if(r||!t)predicted+=p**h*(r?choose(t+r-1,r-1):1)*choose(m-P*t+s,s);
  }
  let count=0;
  for(let a=0;a<q;a++){
    let x=[a,0,0,0];
    const go=i=>{
      if(i===4){count++;return}
      for(let b=0;b<=m;b++){
        x[i]=E[0][i]?md(B*(a+b)):md(inv*a-b);
        if(Array.from({length:i-1},(_,j)=>j+1).every(j=>{
          let d=E[j][i]?md(inv*x[i]-x[j]):md(inv*x[j]-x[i]);return d<=m;
        }))go(i+1)
      }
    };
    go(1);
  }
  if(count!==predicted)throw Error(JSON.stringify({B,p,m,k,mask,count,predicted}));cases++;
 }
}
console.log(cases);

```
