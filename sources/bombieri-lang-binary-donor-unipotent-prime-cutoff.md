# The formerly excluded B≡1 primes: XOR cuts, a cyclic ternary chart, and a sharp lift cutoff

The [modular donor count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7e59f37fd99f03b6cdaa4d97fd13ca7b32d1203/sources/bombieri-lang-binary-donor-modular-backward-seam-classification.md) assumes that B(B−1) is a unit. The primes dividing B−1 instead have their own exact classification. Work on a full tournament of order n≥4 with z_v=B(z_u+ε_uv), ε in {0,1}. Fix p dividing B−1, h=v_p(B−1), and q=p^k. Require h≥2 if p=2. This covers every p dividing B−1 for the literal Lean chart B=(2^g−1)² with g≥2, since such squares are 1 mod 8; primes dividing B itself are outside the chart localized at a=2^g−1.

Write c for the number of strong components and s for the number of pure endpoints. The exact number of compatible *labelings* is:

- q=2: 2^(n−1), the unordered binary cuts.
- q=3 and k≤h: c plus one if there is a partition into three nonempty shores with all cross arrows cyclic.
- q≥4 and k≤h: c.
- k>h: 1+s.

Every labeling in the first three cases has q scalar lifts. Each labeling in the last case has exactly p^h lifts. In particular, over all depths beyond h, the all-zero pattern and the pure one-vertex cuts are the only labels that survive. The all-one rational pattern generally fails here: its rational denominator divides B−1 but need not be invertible at p.

## Low precision

For k≤h the equations are additive: z_v−z_u=ε_uv. After fixing the root value any solution is determined by its labels, and global shifts act freely. At q=2 every vertex-bit assignment gives the XOR cut, modulo simultaneous complement. For q≥3 the occupied scalars must be a clique in the undirected cycle of residues with differences ±1. The two-scalar case is a directed cut (all arcs from low to high in the oriented residue cycle) and distinct labels correspond to the c−1 nontrivial prefixes of the ordered strong components. Include the zero labeling.

At q=3 there is also the three-shore alternative. Its cyclic partition, if it exists, is unique up to cyclic relabeling. Take a triangle crossing all three shores. Relative to a second cyclic partition, this triangle is either contained in one shore or crosses all three. The first is impossible: a vertex in another shore would have uniform arrows to all three anchors, whereas in the first partition its two cross-shore arrows have opposite directions. In the second case the anchors match after a cyclic relabeling, and a vertex's shore is uniquely forced by its comparisons to those three anchors (the comparisons to the two other shores have prescribed opposite directions). Rotating the residue labels makes no new edge labeling.

## Above the cutoff

Reduce to p^h. The assumption on 2 ensures p^h is at least 3. If a two-block directed cut survives, the unit cross transport forces a common scalar on each block. The within-block zero labels force (B−1) times its common scalar to vanish if it has at least two vertices. If both blocks have at least two, writing the high scalar as B(z_low+1) forces p^k to divide B−1, a contradiction. If exactly one block is a singleton, the large block can have any scalar killed by B−1, and the singleton is then uniquely determined; those are precisely the pure endpoints. The all-zero pattern also has p^h lifts: its transitive face forces (B−1)z=0 at one vertex and all others equal it.

The only low-precision three-shore chart to consider here is p^h=3. The cross arrows still force a common scalar inside each block, and three returns along ε=1 force (B³−1)z=−B(B²+B+1). As B≡1 mod 3, B²+B+1 has valuation exactly one, so the right side has valuation one and the left side at least two. It cannot lift even to the second digit. Thus the rational-like endpoint chart reappears beyond the exact valuation cutoff, but with only one constant label and a common root torsion fiber.

The replay independently counts 768 board/ring cases on all four-vertex orientations, across dyadic, ternary and quintic examples on both sides of the cutoff.

```js

const v=(n,p)=>{let h=0;while(n%p===0){n/=p;h++}return h};
let checks=0;
for(const [B,p,K] of [[9,2,4],[4,3,2],[49,3,2],[11,5,2],[121,5,2]])
for(let k=1;k<=K;k++){
const q=p**k, h=v(B-1,p);let inv=1;while(B*inv%q!==1)inv++;
const md=x=>(x%q+q)%q;
for(let m=0;m<64;m++){
  let E=Array.from({length:4},()=>Array(4).fill(0)),O=Array(4).fill(0),j=0;
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
    const [u,w]=(m>>j++)&1?[b,a]:[a,b];E[u][w]=1;O[u]++;
  }
  const s=O.filter(d=>d===0||d===3).length;
  let cuts=0;
  for(let a=1;a<15;a++)if(E.every((r,u)=>!(a>>u&1)||r.every((x,w)=>(a>>w&1)||x)))cuts++;
  let cyc=0;
  if(q===3)for(let z=0;z<27;z++){
    let x=[0],t=z;for(let i=1;i<4;i++){x.push(t%3);t=Math.floor(t/3)}
    if(new Set(x).size===3&&E.every((r,u)=>r.every((on,w)=>!on||md(x[w]-x[u])!==2)))cyc++;
  }
  let count=0;
  for(let a=0;a<q;a++){
    let x=[a,0,0,0];
    const go=i=>{
      if(i===4){count++;return}
      for(let b=0;b<2;b++){
        x[i]=E[0][i]?md(B*(a+b)):md(inv*a-b);
        if(Array.from({length:i-1},(_,k)=>k+1).every(j=>{
          let d=E[j][i]?md(x[i]-B*x[j]):md(x[j]-B*x[i]);return d===0||d===B%q;
        }))go(i+1)
      }
    }
    go(1);
  }
  const expected=k>h?p**h*(1+s):q*(q===2?8:(1+cuts+cyc));
  if(expected!==count)throw Error(JSON.stringify({B,p,k,m,count,expected}));
  checks++;
}
}
console.log(checks);

```
