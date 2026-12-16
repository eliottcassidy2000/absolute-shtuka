# A null Ferrers reserve can asymptotically halve peak height with three labels

This extends the [exact Ferrers carry fiber](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3fab79529eeeb63dafbdc2ec50e44d7e9397665/sources/ferrers-carry-exact-height-with-null-local-reserve.md), not the released Lean size predicate. For three pairwise coprime odd labels, the ratio of the least peak coefficient without the canonical reserve to the least peak with the reserve has **supremum two**. The label family below is allowed to contain composite labels; no simultaneous-prime assertion is used.

## Uniform upper bound

Let M be the product of the m labels n_i, c_i the centered inverse of M/n_i modulo n_i, B=max |c_i|, and τ=Σ c_i/n_i−1/M. Peak height with the reserve is at least B. For m≥3, peak height without it is at most (m−1)B. For m=2 the centered sum forces τ=0, so the reserve cannot help.

For τ≠0 put T=|τ|, s_i=sign(τ)c_i. The sum of s_i/n_i differs from T by exactly 1/M. A one-step correction on coordinate i has peak n_i−s_i. Call this step cheap when that is at most (m−1)B. Every cheap coordinate has s_i/n_i<1/2. Every noncheap coordinate has s_i/n_i≤B/(mB+1): this is automatic for s_i≤0; otherwise n_i≥(m−1)B+s_i+1 and the ratio grows with s_i≤B. If fewer than T coordinates are cheap, the sum of s_i/n_i is at most (T−1)/2+(m−T+1)B/(mB+1). Here T≤m since each summand has magnitude below 1/2. For T≥2 the bound is at most (T+1)/2≤T−1/2. For T=1 it equals 1−1/(mB+1), which is below 1−1/M. Indeed M≥3^(m−1)(2B+1)>mB+1. Both contradict the carry. Correct once on each of T cheap coordinates to get the claimed bound, without changing support.

## A sharp three-label family

Choose d a positive multiple of six, t=8d²/3+1, and n=(t,t+d,t+2d). The three odd labels are pairwise coprime since every common divisor divides d or 2d and t is coprime to 2d. The cofactors modulo their respective labels are (2d²,−d²,2d²). The centered inverses satisfy

    2d² c_0 = (2d²/3−1)n_0 + 1
      d² c_1 = (d²/3+1−d)n_1 − 1
    2d² c_2 = (2d²/3−1+2d)n_2 + 1.

To derive the three multipliers, t has inverse u=4d²/3+1 modulo 2d². Expand the inverse of t+jd as u−jd u²+j²d²u³ modulo 2d²; the omitted powers of d vanish because d is even. Reduce the middle formula modulo d² and use u≡1 mod d. The displayed representatives are positive and below n_i/2 already for d≥6, and their sum after division by the labels is 1+1/M. The latter follows from 1/(2d² n_0)−1/(d² n_1)+1/(2d² n_2)=1/M. Thus the carry is exactly one.

With reserve the peak is B. Without reserve some coordinate must take at least one negative step; one step on the cheapest coordinate attains peak max(B,min_i(n_i−c_i)). As d grows, all n_i/t tend to one and all c_i/n_i tend to one third, so the ratio tends to two. For d=6000 the exact peaks are 32,020,001 with reserve and 63,992,000 without.

```js
const abs=x=>x<0n?-x:x, mod=(a,n)=>(a%n+n)%n;
function inv(a,n){let b=n,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}if(a!==1n)throw Error('not coprime');return mod(u,n);}
function check(d){
 const z=2n*d*d,u=4n*d*d/3n+1n,t=z+inv(u,z);
 const n=[t,t+d,t+2n*d],M=n.reduce((s,x)=>s*x,1n);
 const c=n.map(x=>inv(M/x,x)),q=c.reduce((s,x,i)=>s+x*(M/n[i]),0n);
 if(c.some((x,i)=>x<=0n||2n*x>=n[i])||q!==M+1n)throw Error('not centered or carry');
 const K=[2n*d*d/3n-1n,d*d/3n+1n-d,2n*d*d/3n-1n+2n*d],D=[z,d*d,z];
 if(c.some((x,i)=>x*D[i]!==K[i]*n[i]+(i===1?-1n:1n)))throw Error('formulas');
 const B=c.reduce((x,y)=>x>y?x:y), R=n.map((x,i)=>x-c[i]).reduce((x,y)=>x<y?x:y);
 return [n,c,B,R>B?R:B].map(x=>String(x));
}
for(let d=6n;d<=6000n;d+=6n)check(d);
if(String(check(6000n).slice(2))!=="32020001,63992000")throw Error("example");
```
