# Exact conditioning-3 frontier for the mixed 7/349 kernel

The [single-doubling construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/67c8dde3c28b2bfc92a183093bcd62d0997d775d/sources/three-point-eisenstein-mixed-branches-conditioning-one-doubling.md) always reaches condition number at most 3. It minimizes operator height, but sometimes spends unnecessary determinant. Here is the exact frontier when the named image and opposite kernel jets are fixed and the determinant can grow.

Use L=max(7^n,349^m), S=min(7^n,349^m), N=LS and x=L/S, with both depths positive. Let (a,b) be the Eisenstein norms of the multipliers on the L and S coefficients. In the same Euclidean complex frame, the cost pair is
```
operator height = √(N/3) · (√(aL)+√(bS)),
determinant magnitude = (N/3) · |aL−bS|.
```
The condition number is at most three exactly when max(aL,bS) ≥ 4 min(aL,bS).

## Which norm pairs are actually legal

In the [marked two-coefficient representation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90409640eb36c256c3272a224919d826da612810/sources/three-point-eisenstein-mixed-kernel-smallest-growing-determinant-repair.md), neither multiplier can vanish. Integrality is the one condition that A+B vanish modulo the ramified Eisenstein prime θ=1+2ω. The residue field is F₃ and both rails have norm 1 mod 3. Hence this can be imposed by signs exactly when a≡b mod 3: both vanish there, or both are units and the signs can be matched. The other required condition is being a unit at the named conjugate place on the opposite rail. A multiplier of any permitted norm can meet it: if its norm includes that split rational prime, put all its factors over the other one of the conjugate primes. Eisenstein factorization preserves the norm and the needed ramified zero/nonzero status. Thus all positive Eisenstein norm pairs with the same residue modulo 3 are realizable here. No determinant constraint beyond admissibility is added.

## The frontier

- **1 < x < 4.** The unique operator-height minimum in norm-pair coordinates is (a,b)=(4,1). Let m be the smallest number in {7,13,16} with m≥4x. A second Pareto point, (a,b)=(1,m), appears exactly when (m+1)/5 < x ≤ m/4. It has larger operator height but smaller determinant. Concretely these reversal windows are (8/5,7/4], (14/5,13/4], and (17/5,4). Everywhere else one doubling minimizes both objectives. In particular L=349,S=343 gives the true minimum *351N* among comparisons with condition number at most 3, not just an attainable bound.
- **x ≥ 4.** The whole frontier is (a,b)=(1,b), with b any Eisenstein norm congruent to 1 mod 3 and b≤x/4. Along it, increasing b buys a smaller determinant at strictly larger operator height. Thus b=1 minimizes operator height, while the largest allowed shell minimizes determinant.

An actual reversal on the named rails occurs at depths (84,28), where x≈1.62509 and moving from the doubling to the reversed norm-7 shell lowers determinant by about 2.28%. The other two reversal windows are realized at (136,45) and (100,33). These are not independent angle choices: each norm pair is attained on the same named jets.

## Proof of dominance

Normalize by S (for squared amplitudes and determinant) and drop common constants. If x≥4, the unit pair is feasible. Every reverse orientation (bS the larger amplitude squared) has determinant difference at least 3aL≥3L, and every forward orientation with a>1 has difference at least 3aL/4≥9L/4. Both are worse than the unit pair in both costs. With a=1 the condition and congruence give exactly the displayed list.

For x<4, the forward orientation with b=1 needs a≥4/x and a≡1 mod 3, so the first feasible shell is 4. For the reverse orientation with a=1, the least shell is m from {7,13,16}; that list comes from the norm-one-residue norms between 4 and 16. All higher shells of those orientations worsen both costs. In the reverse candidate the sum of square roots is at least 3√x, strictly larger than 2√x+1 for the doubling. If both multipliers are nonunit, the sum is at least 3√3>5>2√x+1. For determinant in reverse orientation with a>1, the difference is at least 9x, worse than 4x−1. In forward orientation with b>1:
- b=3 forces a≥9 because a≡0 mod 3 and a=3 does not meet conditioning. Then ax−b≥9x−3.
- b=4 forces a≥7 because it has residue 1 and a≤4 does not meet conditioning. Then ax−b≥7x−4.
- b≥7 gives ax−b≥3b≥21.
There are no other nonunit Eisenstein norms below 7. Each difference is greater than 4x−1 for 1<x<4. The only two candidates left have differences 4x−1 and m−x, which gives precisely the three windows.

This is about conditioning in the fixed complex frame and does not assert the same numerical condition threshold in the original max-entry matrix coordinates. It does not recover determinant N near cancellation, the pinned affine coefficient, or a global shtuka.

## Integer replay

```js
function rootSumCmp(x,y,u,v){
 x=BigInt(x);y=BigInt(y);u=BigInt(u);v=BigInt(v);
 const A=x+y-u-v;if(A<0n)return -rootSumCmp(u,v,x,y);
 const B=x*y,C=u*v,z=4n*(C-B)-A*A;
 if(z<0n)return 1;
 const d=16n*A*A*B-z*z;
 return d<0n?-1:d>0n?1:0;
}
const norms=new Set();for(let a=-25;a<=25;a++)for(let b=-25;b<=25;b++){const z=a*a-a*b+b*b;if(z>0&&z<=240)norms.add(z);}
const shells=[...norms].sort((a,b)=>a-b);
const formula=(L,S)=>{
 if(L>=4*S)return shells.filter(b=>b%3===1&&4*b*S<=L).map(b=>[1,b]);
 const m=[7,13,16].find(b=>b*S>=4*L);
 return 4*L-S>m*S-L?[[4,1],[1,m]]:[[4,1]];
};
function check(){
 let cases=0;
 for(let L=2;L<=100;L++)for(let s=1;s<L;s++){
 const data=formula(L,s), full=data.map(([a,b])=>[a*L,b*s]);
 for(const a of shells){if(a>20)break;for(const b of shells){if(b>Math.max(20,L))break;
 if(a%3!==b%3||Math.max(a*L,b*s)<4*Math.min(a*L,b*s))continue;
 const x=a*L,y=b*s,d=Math.abs(x-y);
 if(!full.some(([u,v])=>Math.abs(u-v)<=d&&rootSumCmp(u,v,x,y)<=0))throw Error([L,s,a,b]);
 }}
 for(let j=1;j<full.length;j++){
 const [a,b]=full[j-1],[c,d]=full[j];
 if(Math.abs(c-d)>=Math.abs(a-b)||rootSumCmp(a,b,c,d)>=0)throw Error("nonfrontier");
 }
 cases++;
 }
 for(const [n,m,v] of [[84,28,7],[136,45,13],[100,33,16]]){
 const p=7n**BigInt(n),q=349n**BigInt(m),L=p>q?p:q,S=p>q?q:p;
 const b=BigInt(v);
 if(b*S<4n*L||b*S-L>=4n*L-S)throw Error('rail');
 }
 return cases;
}
console.log(check()); // 4950 rational amplitude ratios plus three named rails
```
