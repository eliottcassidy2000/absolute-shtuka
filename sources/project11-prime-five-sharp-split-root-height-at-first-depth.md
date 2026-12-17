# The sixteen-root split witness at five needs peak height only 225

The [sharp p=5 root count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b6857b627764e6896a8b5053028db99b5be4d7f/sources/project11-fully-split-wild-determinant-minimum-at-five.md) is 16 for the first-wild fully split fixed-product test. Here is the **exact finite-depth peak**, not just a large-depth bound: at cluster depth e=1, the least possible maximum absolute actual root at that count is **225**. The optimum also simultaneously minimizes root mass, **3,125**, and can use positive roots only. Compare the [23-root-height asymptotic method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a4fb289dec3bedcdd1dc018d3c1327ec0bd59aa4/sources/project11-split-wild-sharp-root-mass-and-height-trade.md), where peak at a fixed finite e was not decided.

## Reduced problem and witness

The actual integer roots are five times the normalized roots u. At normalized peak H≤45 the absolute total is at most 16·45=720. A nonzero hidden linear coefficient forces the normalized sum to be nonzero and divisible by 625. After negation if necessary, it must be +625. Thus the top mark is g=−1 mod 5. The sixteen-root census forces five roots in each of three nonzero classes and exactly one nonzero root in the zero class. The missing nonzero residue is 1: g is the negative of that missing residue. This leaves the normalized residue populations 5,5,5 on 2,3,4 and one nonzero multiple of 5.

The exact remaining tests are the second, third, and fourth power sums modulo 625,125,25, respectively. The degree-five coefficient is already forced by g, and higher coefficients vanish at the target precision. One optimum:
```
42 42 37 32 32   43 43 43 43 43   44 44 44 39 9   45
```
All entries are normalized. Their sum is 625 and they satisfy the three moment tests, so the actual mass is 5·625=3125, the forced lower bound. Direct multiplication gives F(z)=1+5⁵(z⁵−z) mod 5⁶. This witness has no root outside the interval [45,225] in actual coordinates except zero filler.

## Exhaustive signed check at the peak threshold

For H=44 and H=45, include **negative** normalized representatives in every residue class, exclude the actual zero from the moving slots, and quotient only by reordering repeated roots. Fix the positive sum as above. The replay gives zero solutions at 44, six at 45. Smaller H are automatically excluded by monotonicity. Within a residue class generate the weakly decreasing root tuples, pruning their total deficit from that class's maximal root. Match two groups against the other two using the exact sum and three moment remainders.

```js
function census(H){
 const mod=(x,p)=>(x%p+p)%p;
 const top=r=>{for(let x=H;x>=-H;x--)if(x&&mod(x,5)===r)return x;};
 const hi=[2,3,4,0].map(top),room=5*(hi[0]+hi[1]+hi[2])+hi[3]-625;
 const key=(s,q,c,z)=>(((s*625+q)*125+c)*25+z);
 function group(max,n){
  const T=[];
  function f(l,k,d,s,q,c,z,W){
   if(!k){T.push([s,mod(q,625),mod(c,125),mod(z,25),W]);return;}
   for(let h=l;h>=-H;h-=5){
    if(d+k*(max-h)>room)break;
    if(h)f(h,k-1,d+max-h,s+h,q+h*h,c+h**3,z+h**4,[...W,h]);
   }
  }
  f(max,n,0,0,0,0,0,[]);return T;
 }
 if(room<0)return 0;
 const [A,B,C,Z]=hi.map((h,i)=>group(h,i===3?1:5)),M=new Map();
 for(const a of A)for(const z of Z){
  const s=a[0]+z[0];
  if(s+5*(hi[1]+hi[2])<625)continue;
  const k=key(s,(a[1]+z[1])%625,(a[2]+z[2])%125,(a[3]+z[3])%25);
  M.set(k,(M.get(k)??0)+1);
 }
 let n=0;
 for(const b of B)for(const c of C){
  const s=625-b[0]-c[0];
  if(s>5*hi[0]+hi[3])continue;
  n+=M.get(key(s,mod(-b[1]-c[1],625),mod(-b[2]-c[2],125),mod(-b[3]-c[3],25)))??0;
 }
 return n;
}
const W=[42,42,37,32,32,43,43,43,43,43,44,44,44,39,9,45];
if(census(44)!==0||census(45)!==6||W.reduce((s,u)=>s+u,0)!==625||
 [2,3,4].some(j=>W.reduce((s,u)=>s+u**j,0)%5**(6-j)))throw Error("peak");
```

The [shallow-depth balancing proof at 23](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f192de2646cdd6f006dc6ce267eb605a62fd589/sources/project11-wild-twenty-three-sharp-root-mass-all-depths.md) establishes total size, but not the finite-depth peak. The [fixed-gap Mondrian frontier](https://github.com/eliottcassidy2000/math/blob/5b3a40e9d875ff184d9f2b42f1525e885140024c/research/mondrian-24-affine-collision-walls-and-first-aspect-improvement.md) similarly distinguishes an additive gap from its best coordinatewise bound. The [two-digit wild criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md) controls count and existence; the additional cap here imposes a real integer optimization after residue solvability. This is not a terminal witness result.
