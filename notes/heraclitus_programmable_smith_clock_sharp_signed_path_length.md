# Exact edge length for programmable winding profiles

[Erdős's parallel-path construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5660dfaff2375a70df9fde70e96b87c38f6dee26/notes/fixed-low-precision-clock-programmable-smith-gcds.md) puts two paths in each winding residue j modulo an observation modulus B and prescribes the surviving winding gcd g_j for that minimum deletion bank. The original realization uses only forward motion and then zero steps. Allowing signed clock steps gives a sharp common physical length; remarkably, imposing initial integer saturation costs **no** additional steps.

Fix B≥2, geometric phase modulus M≥3, and nonnegative multiples g_j of B. Windings in residue j may be x_j and x_j+g_j, x_j≡j mod B. A length-L path between the common phase-zero terminals has |winding| ≤floor(L/M), as each edge can carry at most one signed unit step. This bound is sufficient, using M|winding| signed steps of the correct direction, then zero steps. Keep physical vertices distinct. Let
```
W = max_j [g_j/2 + dist(j+g_j/2, B Z)] .
```
The quantity inside brackets is the minimum of max(|x|,|x+g_j|) over x≡j mod B; it is an integer even when g_j is odd. Thus the sharp physical length is M W, rounded up to even if a bipartite realization is required. W≥1 automatically, since residue 1 has nonzero winding somewhere. The same lower bound applies to a simultaneous comparison of several lists by taking the maximum W across those lists.

**Saturation at the same bound.** Set G=max g_j. If [−W,W−G] contains B consecutive integers, use them as one representative per residue. Then two base paths differ in winding by 1. If the interval contains fewer than B integers, not every residue can have g_j=G. Pick a maximal-g residue j whose cyclic successor is nonmaximal, and let x_j be any allowed representative. The successor has g_(j+1)≤G−B, so x_j+1 lies in its allowed interval [−W,W−g_(j+1)]; this again gives winding difference 1. Fill the other residue choices individually. The original graph therefore has winding lattice Z at the minimum length.

All original conclusions persist: each minimum bank retains exactly the two intact paths in one residue, and matching residues on each named path give identical full edge codes modulo any divisor of B before or after puncturing. This follows by integrating the difference carry along each private path from the first terminal; every path assigns zero to the second terminal modulo B. A forward-only size bound or independent centered choices without the adjacency check need not reveal saturation. For example B=5 and profile (0,15,0,5,0) needs W=9, not the forward-only bound 19; one can take x_1=−9 and x_2=−8, which differ by 1.

## Replay
```js
const mod=(x,p)=>(x%p+p)%p;
let cases=0;
for(let B=2;B<=8;B++)for(let mask=0;mask<3**B;mask++){
 let code=mask;const g=Array.from({length:B},()=>{const x=code%3;code=Math.floor(code/3);return B*x;});
 const W=Math.max(...g.map((z,j)=>Math.ceil(z/2+Math.min(mod(j+z/2,B),mod(-j-z/2,B)))));
 const allowed=g.map((z,j)=>Array.from({length:Math.max(0,2*W-z+1)},(_,t)=>t-W).filter(x=>mod(x,B)===j));
 if(allowed.some(a=>!a.length)||g.every((z,j)=>{for(let x=1-W;x<=W-1-z;x++)if(mod(x,B)===j)return true;return false;}))throw Error("not sharp");
 if(!allowed.some((a,j)=>a.some(x=>allowed[(j+1)%B].includes(x+1))))throw Error("not saturated");
 cases++;
}
if(cases!==9837)throw Error("cases");
```
This classifies the named parallel-path realization, not arbitrary graphs or geometric descent.
