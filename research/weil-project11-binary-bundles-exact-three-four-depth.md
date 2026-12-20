# Exact binary bundle premiums: 36/31 at depth three and 32/27 at depth four

For arbitrary two-terminal path bundles with residue field of size two, charging **all consecutive levels at the same price per edge**, the sharp ratios are 36/31 at depth three and 32/27 at depth four. The upper bounds below certify the [three-level witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/34e67a4f26b9b39e6ac0a755500804c71efd607c/research/weil-project11-binary-bundles-approach-four-thirds.md) and [Euclid's independent four-level witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cea6c1600eef6735d51fac4f02c323cc611dfda/research/euclid-project11-binary-many-level-four-thirds-family.md). This is neither an all-host bound nor a claim of integral descent.

The depth-three example uses gains {0,2,4,6} of price 3 and gain 1 of price 7, with costs 36 and 31. The depth-four example uses gains {0,4,8,12} of price 4 and gain 1 of price 11, with costs 64 and 54. Labels are binary prefix addresses, so the same pattern works for any finite tower with binary fibers.

## Upper certificate

Collapse paths by the [minimum-edge-price rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f582d67f7704b6eabfa48ebf9cfd1f6be751b71/research/euclid-project11-theta-minimal-mixed-depth-obstruction.md) and merge duplicate terminal gains. Let x_i be the nonnegative leaf masses. Choose a maximum-mass prefix s_k at each level. Define S(i) as the number of levels i misses s_k. Define C_q(i) as the number of levels at which i and q differ. Thus separate cost is S·x and common cost is min_q C_q·x. For another prefix j at level k let G_(k,j)(i)=1[i has prefix j]−1[i has prefix s_k]; then G_(k,j)·x≤0.

The certificate is a nonnegative mixture of coherent leaves and peak inequalities. It checks Σμ_q≥1 and
```
Σ_q μ_q C_q ≤ λ S + Σ_(k,j) β_(k,j) G_(k,j)
```
coefficientwise, so min_q C_q·x≤λ S·x. The finite data below were found by exact rational simplex; checking them uses only integer arithmetic. Rooted binary-tree automorphisms independently exchange children. The marked trie with one picked vertex per level has six types at depth three, and 26 at four. The verifier exhausts the uncanonicalized prefix choices to check coverage and accepts all choices in case of ties. Notation S, Cq, and Mk:j encodes λ, μ_q, and β_(k,j); all listed coefficients have common denominator D.

```js
const DATA=[[[0,0,0],1,[["S",1],["C0",1]]],[[0,0,1],8,[["S",9],["C0",3],["C1",2],["C4",3]]],[[0,0,2],7,[["S",8],["C0",2],["C2",3],["C4",2]]],[[0,1,0],107,[["S",118],["C0",65],["C1",17],["C2",4],["C5",17],["C6",4]]],[[0,1,1],31,[["S",36],["C0",3],["C1",19],["C2",3],["C4",3],["C6",3]]],[[0,1,3],101,[["S",106],["C0",13],["C1",14],["C2",13],["C3",21],["C4",13],["C5",14],["C6",13]]],[[0,0,0,0],1,[["S",1],["C0",1]]],[[0,0,0,1],9,[["S",10],["M3:1",2],["C0",4],["C1",1],["C8",4]]],[[0,0,0,2],8,[["S",9],["C0",3],["C2",2],["C8",3]]],[[0,0,0,4],7,[["S",8],["C0",2],["C4",3],["C8",2]]],[[0,0,1,0],197,[["S",216],["C0",129],["C1",20],["C4",14],["C9",20],["C12",14]]],[[0,0,1,1],27,[["S",32],["C0",4],["C1",11],["C4",4],["C8",4],["C12",4]]],[[0,0,1,2],23,[["S",26],["C0",3],["C1",2],["C2",7],["C4",3],["C8",3],["C9",2],["C12",3]]],[[0,0,1,3],35,[["S",38],["M2:2",2],["C0",6],["C1",3],["C3",5],["C4",6],["C8",6],["C9",3],["C12",6]]],[[0,0,1,5],149,[["S",156],["M2:1",68],["C0",32],["C1",6],["C4",32],["C5",9],["C8",32],["C9",6],["C12",32]]],[[0,0,2,0],107,[["S",118],["C0",65],["C2",17],["C4",4],["C10",17],["C12",4]]],[[0,0,2,1],110,[["S",123],["M3:1",71],["C0",12],["C2",31],["C4",12],["C8",12],["C10",31],["C12",12]]],[[0,0,2,2],31,[["S",36],["C0",3],["C2",19],["C4",3],["C8",3],["C12",3]]],[[0,0,2,6],101,[["S",106],["C0",13],["C2",14],["C4",13],["C6",21],["C8",13],["C10",14],["C12",13]]],[[0,1,0,0],69,[["S",75],["M3:5",3],["C0",51],["C1",5],["C5",4],["C9",5],["C13",4]]],[[0,1,0,1],271,[["S",298],["M3:1",108],["C0",84],["C1",95],["C2",2],["C6",2],["C8",84],["C10",2],["C14",2]]],[[0,1,0,2],277,[["S",307],["C0",57],["C1",17],["C2",95],["C5",17],["C8",57],["C9",17],["C13",17]]],[[0,1,0,3],7453,[["S",7924],["C0",1876],["C1",453],["C2",208],["C3",1057],["C5",453],["C6",208],["C8",1876],["C9",453],["C10",208],["C13",453],["C14",208]]],[[0,1,0,4],44,[["S",46],["M3:1",17],["M3:5",26],["C0",17],["C1",3],["C4",4],["C8",17],["C9",3]]],[[0,1,1,0],25,[["S",28],["M2:2",5],["C0",11],["C1",7],["C9",7]]],[[0,1,1,1],7,[["S",8],["M2:0",4],["M2:2",4],["C1",7]]],[[0,1,1,3],497,[["S",528],["M2:0",41],["M2:2",272],["C0",33],["C1",176],["C3",13],["C4",33],["C8",33],["C9",176],["C12",33]]],[[0,1,1,5],345,[["S",380],["C0",16],["C1",62],["C2",16],["C4",16],["C5",93],["C6",16],["C8",16],["C9",62],["C10",16],["C12",16],["C14",16]]],[[0,1,3,0],387,[["S",406],["M1:1",192],["C0",203],["C1",10],["C2",29],["C3",14],["C5",10],["C6",29],["C9",10],["C10",29],["C11",14],["C13",10],["C14",29]]],[[0,1,3,1],147,[["S",154],["M2:0",42],["C0",4],["C1",77],["C2",10],["C3",7],["C4",4],["C6",10],["C8",4],["C10",10],["C11",7],["C12",4],["C14",10]]],[[0,1,3,3],855,[["S",910],["C0",46],["C1",29],["C2",46],["C3",371],["C4",46],["C5",29],["C6",46],["C8",46],["C9",29],["C10",46],["C12",46],["C13",29],["C14",46]]],[[0,1,3,7],1017,[["S",1036],["C0",64],["C1",65],["C2",64],["C3",70],["C4",64],["C5",65],["C6",64],["C7",105],["C8",64],["C9",65],["C10",64],["C11",70],["C12",64],["C13",65],["C14",64]]]];
const verify=function(DATA){
 const same=(i,j,k)=>((i^j)&((1<<k)-1))===0;
 function canon(w,k=0,p=0){let a=k&&w[k-1]===p?"M":"";return k===w.length?(a||"-"):a+"("+[canon(w,k+1,p),canon(w,k+1,p+(1<<k))].sort().join(",")+")";}
 for(let h of [3,4]){
 let seen=new Set(),N=1<<h, [num,den]=h===3?[36,31]:[32,27];
 for(let [s,D,W] of DATA.filter(x=>x[0].length===h)){
 let L=new Map(W).get("S"),m=W.filter(x=>x[0][0]==="C");if(L*den>D*num||W.some(x=>x[1]<0)||m.reduce((a,x)=>a+x[1],0)<D)throw "ratio";
 for(let i=0;i<N;i++){let q=L*s.reduce((a,b,k)=>a+!same(i,b,k+1),0);
 for(let [a,b] of W)if(a[0]==="M"){let [k,j]=a.slice(1).split(":").map(Number);q+=b*(+same(i,j,k)-same(i,s[k-1],k));}
 for(let [a,b] of m){let t=Number(a.slice(1));for(let k=1;k<=h;k++)q-=b*(!same(i,t,k));}if(q<0)throw "coefficient";
 }
 let t=canon(s);if(seen.has(t))throw "repeat";seen.add(t);
 }
 let all=new Set();function go(s){if(s.length===h){all.add(canon(s));return;}for(let j=0;j<1<<(s.length+1);j++)go([...s,j]);}go([]);
 if(seen.size!==(h===3?6:26)||seen.size!==all.size||[...all].some(x=>!seen.has(x)))throw "coverage";
 }};
verify(DATA);
```

The [theta theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfe394840357c20aebdd04220c3465ec507f1179/research/lagrange-project11-theta-sharp-eight-sevenths-premium.md) sees only three paths, and the [two selected depth theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9caa36c1b8ef7e4aa3a8ff6395d5d9c88d59bb0c/research/hardy-project11-two-level-all-host-finite-quotient-premium.md) omits intermediate prices. These certificates charge them explicitly. The [marked coherence atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinguishes separate optima from a coherent choice; here the dual mixture gives a finite, exact price for that distinction.
