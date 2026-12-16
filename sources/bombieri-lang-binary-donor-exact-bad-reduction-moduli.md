# Exact exceptional moduli for binary donor gluing

The [binary rational classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5fabb1abaeeeac7e23dcfac12ef21d860115b3df/sources/bombieri-lang-binary-donor-pure-endpoint-classification.md) has a finite-characteristic counterpart. Let B≥3 and let n≥4, with an equation z_v=B(z_u+ε_uv) on each tournament arrow and ε_uv in {0,1}. Work modulo q≥2 with gcd(q,B(B−1))=1. A rationally inconsistent chart can become consistent modulo q **only if q divides at least one of**

$ B+1,\qquad B^2+1,\qquad B^2+B+1. $

Conversely every such modulus is realized by a rationally inconsistent chart on four vertices. Thus this is a sharp bad-reduction menu, not just a polynomial upper bound for the exceptional primes. The exclusion of primes dividing B(B−1) is essential to the statement.

## Four vertices suffice

Over any ring with B and B−1 units, a transitive triangle forces its scalar at the top vertex by (B−1)z_a=ε_ac−Bε_ab−ε_bc. All three triangle values are unique. Fix one such triangle A in the full tournament. If every induced four-vertex system is soluble, its union with each extra vertex supplies that vertex's unique scalar, using one edge from A. For two extra vertices x,y, choose two vertices a,b in A such that {a,b,x} is transitive. Such a pair exists because a vertex adjoined to a transitive triple cannot make all three of its triangles cyclic: cyclicity at two consecutive pairs requires their shared vertex both to beat and to lose to x. The four-vertex system {a,b,x,y} has the same prescribed values on a,b,x by triangle uniqueness. Its value on y then agrees by the single a–y edge. Hence the x–y relation is satisfied. Necessity is restriction. In particular, an inconsistent rational chart has a rationally inconsistent four-vertex subsystem, and imposing more arrows cannot add moduli to that subsystem's menu.

## Exact four-vertex calculation

Use a transitive triangle (a,b,c), put T=ε_ac−Bε_ab−ε_bc, and scale the candidate values by B(B−1). The scaled values are N_a=BT; N_v=B²(T+(B−1)ε_av) for a→v, and N_v=T−B(B−1)ε_va for v→a. The residual check for each edge is the vanishing of N_v−BN_u−B²(B−1)ε_uv. The following replay enumerates the 64 labeled orientations and 64 binary labelings symbolically over Z[B]. Discard zero polynomials and divide the others by their largest B-power, by B−1, and by a sign. These are all units in the rings under consideration.

Each nonempty residual list contains a divisor of one of the three displayed factors, or a unit, with five exceptional pair types up to order:
- {1+2B+2B², 1+2B}: difference 2B²;
- {1+2B+2B², 1+2B+2B²+B³}: difference B³;
- {1+B+2B², 1+B+2B²+B³}: difference B³;
- {1+B+2B², 1+B+B²+B³}: difference B²(B−1);
- {1+2B+2B², 1+2B+B²+B³}: difference B²(B−1).

Each difference is a unit: 2 is invertible under the coprimality hypothesis, since B(B−1) is even. The empty residual list is exactly rational consistency for B≥3: every listed type either has a nonzero evaluated divisor or a nonzero difference. This proves the necessity, including prime-power moduli. For sharpness, give each arc as (tail,head,label). The rows below, after normalization, consist solely of the indicated polynomial, possibly repeated:

- B+1: (0,1,1), (0,2,0), (0,3,1), (1,2,0), (1,3,1), (2,3,0).
- B²+1: (0,1,0), (0,2,0), (3,0,1), (1,2,1), (1,3,0), (2,3,0).
- B²+B+1: same as the preceding list with (3,0,0).

The finite search is only four vertices; the reduction to that search and its use over every allowed modulus are exact. This supplies a uniform cross-prime compatibility screen in the bounded affine sector without assuming that local consistency guarantees descent in the full shtuka problem.

```js

const h=(() => {
const add=(a,b,s=1)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+s*(b[i]||0));
const X=a=>[0,...a], W=[-1,1], Z=[0], mul=(a,e)=>a.map(x=>x*e);
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a};
let hist={};
for(let m=0;m<64;m++)for(let t=0;t<64;t++){
 let es=[],f=0;let E=Array.from({length:4},()=>Array(4).fill(null));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++,f++){let [u,v]=(m>>f)&1?[j,i]:[i,j]; E[u][v]=(t>>f)&1;es.push([u,v,E[u][v]])}
 let a,b,c;outer:for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)if(E[i][j]!==null&&E[j][k]!==null&&E[i][k]!==null){[a,b,c]=[i,j,k];break outer}
 let T=[E[a][c]-E[b][c],-E[a][b]],N=Array(4);N[a]=X(T);
 for(let v=0;v<4;v++)if(v!==a)N[v]=E[a][v]!==null?X(X(add(T,mul(W,E[a][v])))):add(T,X(mul(W,E[v][a])),-1);
 let rows=es.map(([u,v,e])=>trim(add(add(N[v],X(N[u]),-1),X(X(mul(W,e))),-1))).filter(x=>x.length).map(a=>{while(a[0]===0)a.shift();return a.at(-1)<0?mul(a,-1):a});
 let key=JSON.stringify(rows);hist[key]=(hist[key]||0)+1;
}
return hist;
})();
const normalize = a => {
 const r=[];
 for(let i=a.length-1;i>=1;i--) r[i-1]=a[i]+(r[i]||0);
 if(a[0]!==-r[0])throw Error("B-1 not a factor");
 return JSON.stringify(r);
};
const easy=new Set(["[1]","[1,1]","[2]","[-1,1]","[1,1,1]","[1,2,1]","[1,0,1]"]);
const pairs=new Set([
 ["[1,2,2]","[1,2]"],["[1,2,2]","[1,2,2,1]"],
 ["[1,1,2]","[1,1,2,1]"],["[1,1,2]","[1,1,1,1]"],
 ["[1,2,2]","[1,2,1,1]"]
].map(p=>p.sort().join(" ")));
let n=0;
for(const [s,c] of Object.entries(h)){
 const r=JSON.parse(s).map(normalize);n+=c;
 if(r.length&&!r.some(x=>easy.has(x))&&!pairs.has(r.sort().join(" ")))throw Error(s);
}
if(n!==4096)throw Error("wrong census");
console.log(n);

```
