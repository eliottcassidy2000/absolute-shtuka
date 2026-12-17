# The 89-root split inventory does not preserve its sparse lift under change of origin

For the named [89-root witness at prime 11](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01192adf73fb095f2e3ba644a16aae3ace4666ff/sources/project11-fully-split-wild-determinant-minimum-at-eleven.md), the canonical representatives 0,…,10 give an exact minimum of **eight nonzero second digits at every depth**. Moving the origin to 1 raises this to nine at every depth. Moving it to 5 changes the answer to **seven at depth one and nine at every greater depth**. The latter origin uses 111 roots rather than 89. In this completed inventory the first origin change in packet budget is to 100 roots at origin 9, with eight moves at depth one and nine thereafter.

The task at each origin is to realize the passing packet populations with **exactly** the prescribed root count, using canonical second digits at that origin. The count includes the spare if present. This is an integer-root construction, not a statement about translating a finished root list, the other minimum dilation orbit at 11, or the terminal auxiliary polynomial.

## Exact origin and dilation census

Complete the original populations with m(0)=3, giving total 11. Hole positions are {7,8,10}. Write G for the primitive of the population polynomial, with G(0)=0. Its constant value at the holes is λ, and after moving the origin to a the new primitive is G(X+a)−G(a). Thus new spare displacement is G(a)−λ, and budget W=11−m(a). This is the [moving-origin law](https://github.com/eliottcassidy2000/math/blob/c67a06f2779723d6752cd580b5dffabe2154b265/research/littlewood-wild-packet-origin-budget-spectrum.md).

| Origin a | Packets | Spare | Nonzero roots | Exact moved digits, e=1 and e≥2 | Minimum over all ten dilations, e=1 and e≥2 |
|---:|---:|---:|---:|---:|---:|
|0|8|1|89|8, 8|7, 7|
|1|10|0|110|9, 9|8, 9|
|2|10|1|111|8, 9|7, 8|
|3|10|1|111|8, 8|8, 8|
|4|10|1|111|8, 8|8, 8|
|5|10|1|111|7, 9|7, 8|
|6|10|1|111|8, 9|8, 8|
|7|11|0|121|8, 9|7, 7|
|8|11|0|121|8, 8|8, 8|
|9|9|1|100|8, 9|7, 8|
|10|11|0|121|8, 9|8, 8|

## Exact minimization of the next digit

At each origin, solve the ordinary Vandermonde submatrix of rows j=2,…,p−1 for unique cluster displacement sums S_u. Include the residue-zero root only if its required S_0 is nonzero. Directly check every second-digit equation.

As in the [prime-23 second-digit projection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e670c942b5c309bb8bcdcf1fcb2695dd0db97fe4/sources/project11-minimum-23-wild-packet-second-digit-sparsity.md), write a normalized root as u+pδ+p²η. At the next digit the active moment rows are j=1,…,J with J=9 at e=1 and J=10 thereafter. Eliminate free η-sums. If A is the polynomial of occupied residues including zero precisely when there is a spare, the left kernel is given by integrating X^h A(X), 0≤h<J−deg A. For each cluster the Q_u=Σδ² column in the projected system has entries A′(u)u^h/2. A spare is a single root and its Q_0 is fixed. Use the baseline of one displacement S_u, or none for S_u=0; the target syndrome is the negative projected next-digit residual. Hence cluster u contributes (Q_u−S_u²) times its column, independently of the other clusters.

To price Q when S may vanish, use a shortest path on the p² states (sum, square-sum). Start at (0,0), and one moved digit x≠0 adds (x,x²). The minimum path length to (S_u,Q_u) is exactly the minimum number of moved roots in that cluster provided it fits its population. Every selected minimizer below leaves an additional zero-displacement root in each nonzero cluster. A second finite dynamic program adds the independent syndrome contributions and minimizes the sum of these costs. This pricing allows S_u=0 with Q_u≠0; charging one movement to every occupied cluster would miss some optima.

Finally, the chosen minimizers have enough heterogeneous clusters to lift without disturbing second digits. If d consists of all occupied residue slots (including the spare) and r counts nonzero clusters with distinct first displacements, then d+r≥J in every replayed optimum. Any left relation among the freely adjustable first derivative columns and the r paired second derivative columns yields a derivative of degree ≤J−1 vanishing at all d residues and doubly at the r heterogeneous ones, so it vanishes identically. The [named-pair lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md) now fixes all remaining digits, including the eventual nonzero target of the first moment, while leaving the counted digit positions unchanged. There are never more than J active rows after the initial projection.

## Exact replay

```js
function originCosts(t=1){
 const p=11,M=x=>(x%p+p)%p, I=[0], ell=Array(p).fill(0);
 const pow=(x,k,n=p)=>{let a=1;while(k-->0)a=a*x%n;return a};
 for(let x=1;x<p;x++)I[x]=pow(x,p-2);
 for(let x=1;x<p;x++)for(let j=1;j<p;j++)ell[x]=M(ell[x]+pow(x,j)*I[j]);
 const base=[3,1,1,1,1,1,1,0,0,2,0], orig=base.map((_,u)=>base[u*I[t]%p]), H=[7,8,10].map(u=>M(u*t));
 const G=a=>a?M(a*orig.reduce((z,m,u)=>z+m*ell[u*I[a]%p],0)):0;
 const charge=G(H[0]), out=[];
 for(let a=0;a<p;a++){
   const U=[], h=[];
   for(let u=1;u<p;u++){const m=orig[M(a+u)];if(m)U.push({u,m});else h.push(u);}
   const W=U.reduce((z,r)=>z+r.m,0), g=M(U.reduce((z,r)=>z+r.u*r.m,0));
   const S0=M(G(a)-charge), d=U.length;
   const R=Array.from({length:d},(_,i)=>U.map(({u})=>(i+2)*pow(u,i+1)%p).concat(M(-U.reduce((s,{u,m})=>s+m*pow(u,i+2),0))));
   for(let j=0;j<d;j++){const k=R.findIndex((r,i)=>i>=j&&r[j]);if(k<0)throw Error('rank');
     [R[k],R[j]]=[R[j],R[k]];R[j]=R[j].map(x=>x*I[R[j][j]]%p);
     for(let i=0;i<d;i++)if(i!==j){const q=R[i][j];R[i]=R[i].map((x,k)=>M(x-q*R[j][k]));}
   }
   U.forEach((r,i)=>r.S=R[i][d]);
   for(let j=1;j<p;j++)if(M(U.reduce((z,{u,m,S})=>z+m*pow(u,j)+j*S*pow(u,j-1),0)+(j===1?S0:0)))throw Error('second digit');
   if(!g)throw Error('top');
   let A=[1];for(const u of U.map(r=>r.u).concat(S0?[0]:[])){A.push(0);for(let i=A.length-1;i>=0;i--)A[i]=M((A[i-1]??0)-u*A[i]);}
   const target=[], depths=[1,2];let mandatory=U.filter(r=>r.S).length+Number(!!S0);
   for(const e of depths){
     const J=e===1?p-2:p-1,D=J+1-A.length, R=Array(J+1).fill(0), modulus=p**3;
     for(let j=1;j<=J;j++){
       const v=(pow(p*S0,j,modulus)+U.reduce((z,{u,m,S})=>z+(p*m-1)*pow(u,j,modulus)+pow(u+p*S,j,modulus),0))%modulus;
       if(v%p**2)throw Error('premature');R[j]=v/p**2;
     }
     const rhs=Array.from({length:D},(_,h)=>M(-A.reduce((z,c,i)=>z+c*I[i+h+1]*R[i+h+1],0)));
     let bank=new Map([['0,'.repeat(D).slice(0,-1),{v:Array(D).fill(0),w:!!S0?1:0, Q:[]}]]);
     for(const {u,m,S} of U){
       const col=rhs.map((_,h)=>M(I[2]*pow(u,h)*A.reduce((z,b,k)=>k?z+k*b*pow(u,k-1):z,0)));
       const dist=Array(p*p).fill(Infinity), seq=['0,0'];dist[0]=0;
       for(let ii=0;ii<seq.length;ii++){const [s,q]=seq[ii].split(',').map(Number);
         for(let x=1;x<p;x++){const v=M(s+x),w=M(q+x*x), id=v*p+w;
           if(dist[id]===Infinity){dist[id]=dist[s*p+q]+1;seq.push(v+','+w);}
         }
       }
       const B=new Map();for(const {v,w,Q} of bank.values())for(let q=0;q<p;q++)if(dist[S*p+q]<p*m){
         const y=v.map((val,i)=>M(val+(q-S*S)*col[i])),k=y.join(','),weight=w+dist[S*p+q];
         if(weight<(B.get(k)?.w??Infinity))B.set(k,{v:y,w:weight,Q:[...Q,q]});
       }bank=B;
     }
     const best=bank.get(rhs.join(','));if(!best)throw Error('DP');
     const hetero=best.Q.reduce((z,q,i)=>z+Number(q!==0||U[i].S!==0),0);
     if(d+Number(!!S0)+hetero<J)throw Error('not enough named pairs');
     target.push(best.w);
   }
   out.push({a:M(a*I[t]),W,spare:+!!S0,mandatory,cost:target});
 }return out.sort((a,b)=>a.a-b.a);
}
const xs=Array.from({length:10},(_,i)=>originCosts(i+1));
const y=xs[0].map(x=>x.cost.join("/")).join(" ");
if(y!=="8/8 9/9 8/9 8/8 8/8 7/9 8/9 8/9 8/8 8/9 8/9") throw Error(y);
const z=xs[0].map((_,i)=>[0,1].map(j=>Math.min(...xs.map(x=>x[i].cost[j]))).join("/")).join(" ");
if(z!=="7/7 8/9 7/8 8/8 8/8 7/8 8/8 7/7 8/8 7/8 8/8") throw Error(z);
console.log(xs[0]);
```
