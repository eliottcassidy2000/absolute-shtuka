# Six-input original-bundle admissibility: all 28,393 minimal degrees closed

2026-12-22. This extends the [four-input classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/142949aa9c95f9fe30cef872b2b59adbe35114b3/research/nemenyi-project03-four-input-reciprocal-admissibility-gram-certificate-cover-frontier.md) and Riemann's observation about Ko's theorem in ranks <=5. No high-power embedding assumption is added.

**Theorem.** For r<=6, every positive integer d with sum 1/d_i<=1 has an integral Gram factorization Q=diag(d)-J=sum vv^T. Thus, for the complete symmetric projectively normal L model of Project03, all these degrees give globally generated exceptional bundles using the original L, and the exact mixed bank criterion remains at least (r-1)g+1 charts in one marked critical type or at least rg+1 charts total. At g=2 the six-input transition is **11 to 13**.

## Rank-five finish and finite reduction

Chao Ko's 1937 theorem provides integral linear-square representations for positive integral Gram matrices of rank at most five; see [Ko's original article](https://doi.org/10.1093/qmath/os-8.1.81) and the authors' explicit statement at the beginning of [Erdos–Ko 1938](https://www.renyi.hu/~p_erdos/1938-04.pdf). For a PSD integer form of rank at most five, split its primitive integer kernel by a unimodular transformation and apply the positive definite theorem. Undoing the transformation preserves integer linear forms.

This proves every r<=5 case and every critical r=6 case directly. For a strict r=6 degree with some d_i=2, subtract the square (x_i - sum_{j!=i} x_j)^2. The residual first row/column vanishes and the residual is PSD by the Schur complement at the unit diagonal. Ko finishes the remaining rank-five form.

For the remaining strict r=6 cases it suffices to inspect the componentwise-minimal sorted degree menu. At a remaining positive reciprocal budget a/b and k slots, a minimal next denominator is between the previous denominator and ceil(k*b/a). Otherwise decreasing the last denominator would preserve admissibility. The last denominator is ceil(b/a). This finite recursion yields exactly 28,393 sorted minimal types:
* 3,462 critical (rank <=5)
* 23,452 strict with a unit diagonal (one pivot)
* 1,479 strict with all d_i>=3 (the only additional computation).

## Exact arithmetic rank-drop certificate

If Q is positive definite with det D and adjugate B, then Q-vv^T is PSD iff h=v^T Bv<=D. At equality its rank is exactly five and Ko finishes. At strict inequality, D'=D-h>0 and B'=(D' B+(Bv)(Bv)^T)/D, an exact integer matrix by the determinant lemma and Sherman–Morrison.

For initial Q let P=prod d_i and A_i=P/d_i. Then D=P-sum A_i and B_ij=(A_i A_j + delta_ij D A_i)/P. The necessary and sufficient initial condition becomes
```
D sum_i A_i v_i^2 + (sum_i A_i v_i)^2 <= D P.
```
Each |v_i|<=floor(sqrt(d_i-1)) because the residual diagonal is nonnegative. Enumerate exactly by a 3+3 meet-in-the-middle on the signed weighted sum. After subtracting any PSD square, no new eligible vector can arise because the residual is <= the original in PSD order.

Choose the eligible vector of largest h at each step (ties retain the deterministic enumeration order). Of 1,479:
* 1,343 drop rank immediately;
* 135 further cases drop within three peels;
* exactly one greedy path stalls at a positive definite determinant-three residue, d=(3,5,7,7,9,15). Its first two rows are (0,1,-2,0,0,1), (0,1,0,0,0,-3), after which no nonzero square from the complete original list can be subtracted.

The one exception is repaired with alternate rows (0,0,1,-1,1,-2), (0,1,1,-1,-1,-1), (0,0,0,1,-1,-1): the exact adjugate test verifies strict inequality twice and equality on the third. Thus all 1,479 positive cases have a rank-drop certificate of length at most three.

The determinant-three dead end is a genuine warning about local greedy choices, not an obstruction to the original form or to global generation. Its residual has even diagonal; we do not need to identify it with E6 to certify the dead end.

Ko's theorem now finishes every residual, and the cube identity converts each integer row to a pullback of L. For larger degrees add coordinate rows. This closes reciprocal admissibility and, by joint rank, the mixed cover frontier for arbitrary symmetric projectively normal L at r=6. It does not imply the same for r>=7 or recover an absolute shtuka.

## Exact reproducible replay

All arithmetic in the determinant and candidate tests is BigInt; integer diagonal bounds use sqrt on the modest enumerated denominator values. The meet-in-middle returns every nonzero eligible mask up to sign. The greedy rank-drop certificate is independently checked by the exact update formula, including exact divisibility of every new adjugate entry.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function menu(k,a=1n,b=1n,lo=2n,pre=[],out=[]){
 if(k===1){let m=(b+a-1n)/a;if(m>=lo&&m>=2n)out.push([...pre,Number(m)]);return out}
 for(let d=lo;d<=(BigInt(k)*b+a-1n)/a;d++){
  let aa=a*d-b,bb=b*d;if(aa<=0n)continue;let g=gcd(aa,bb);
  menu(k-1,aa/g,bb/g,d,[...pre,Number(d)],out)
 }return out
}
function sqrtCeil(n){let l=0n,r=n+1n;while(l+1n<r){let m=(l+r)>>1n;if(m*m<n)l=m;else r=m}return r}
function candidates(d,P,D,A){
 let limit=D*P,R=sqrtCeil(limit),half=d.length>>1;
 function part(l,r){let out=[],v=[];function rec(i,s,c){
  if(i===r){out.push({s,c,v:v.slice()});return}
  let m=Math.floor(Math.sqrt(d[i]-1));
  for(let a=-m;a<=m;a++){let nc=c+D*A[i]*BigInt(a*a);if(nc<=limit){v.push(BigInt(a));rec(i+1,s+A[i]*BigInt(a),nc);v.pop()}}
 }rec(l,0n,0n);return out}
 let X=part(0,half),Y=part(half,d.length).sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:0),out=[];
 function lb(x){let l=0,r=Y.length;while(l<r){let m=(l+r)>>1;if(Y[m].s<x)l=m+1;else r=m}return l}
 for(let x of X)for(let j=lb(-x.s-R);j<Y.length&&Y[j].s<=-x.s+R;j++){
  let y=Y[j],v=x.v.concat(y.v);
  if(v.find(a=>a!==0n)>0n&&(x.s+y.s)**2n+x.c+y.c<=limit)out.push(v)
 }return out
}
function peel(D,A,C){
 let options=[];
 for(let v of C){let av=A.map(row=>row.reduce((s,a,j)=>s+a*v[j],0n)),h=av.reduce((s,a,j)=>s+a*v[j],0n);
  if(h<=D)options.push({v,av,h})}
 options.sort((a,b)=>a.h>b.h?-1:a.h<b.h?1:0);return options
}
function next(D,A,o){let E=D-o.h;return [E,A.map((row,i)=>row.map((a,j)=>{
 let num=a*E+o.av[i]*o.av[j];if(num%D)throw Error("nonintegral adj");return num/D
}))]}
function greedy(D,A,C){let path=[];while(D>0n){let o=peel(D,A,C)[0];if(!o)return {ok:false,path,D};
 path.push(o.v.map(Number));if(o.h===D)return {ok:true,path};[D,A]=next(D,A,o)}throw Error("unreachable")}
let cnt={critical:0,pivot1:0,direct:0,greedy:0,repair:0},max=0,dead=[];
for(let d of menu(6)){let P=d.reduce((s,v)=>s*BigInt(v),1n),A=d.map(v=>P/BigInt(v)),D=P-A.reduce((s,a)=>s+a,0n);
 if(D===0n){cnt.critical++;continue}if(d[0]===2){cnt.pivot1++;continue}
 let B=d.map((u,i)=>d.map((v,j)=>(A[i]*A[j]+(i===j?D*A[i]:0n))/P)),C=candidates(d,P,D,A),r=greedy(D,B,C);
 if(r.ok){cnt[r.path.length===1?"direct":"greedy"]++;max=Math.max(max,r.path.length);continue}
 dead.push({d,path:r.path,det:String(r.D)});let w=[[0,0,1,-1,1,-2],[0,1,1,-1,-1,-1],[0,0,0,1,-1,-1]];
 if(d.join(",")!=="3,5,7,7,9,15")throw Error("unexpected dead end");
 for(let i=0;i<w.length;i++){let o=peel(D,B,C).find(z=>z.v.join(",")===w[i].join(","));if(!o)throw Error("repair");
  if(i===w.length-1){if(o.h!==D)throw Error("no rank drop")}else {if(o.h>=D)throw Error("premature drop");[D,B]=next(D,B,o)}}
 cnt.repair++;max=Math.max(max,w.length)
}
console.log({cnt,max,dead});
```

Output: critical 3462; pivot1 23452; direct 1343; greedy 135; repair 1; maximum 3 peels; unique greedy dead end as listed.

## Three new historical paths

* [March Irving–Omar blue-pair determinant update](https://github.com/eliottcassidy2000/math/commit/fa98429e6a0188f9820e04403e888f53d10d397c) used the determinant ratio for a rank-two arc flip. Here the marked rank-one Gram subtraction is the symmetric version, with the determinant difference certifying actual rank loss rather than merely recording spectral motion.
* [August equianharmonic E6-star marked zero-contact shell](https://github.com/eliottcassidy2000/math/commit/69636bab4af7901e6f1275f66d3bd94ba044370e) isolates marked directions on a rank-six Mordell–Weil height lattice and distinguishes necessary from sufficient boundary information. The new even determinant-three residual is a separate precise Gram failure; the successful alternate path shows why a failed marked route need not obstruct the full carrier.
* [June lonely-runner exact bounded-spread floor](https://github.com/eliottcassidy2000/math/commit/b687a9687cd4d35077662ca9a4ecc9b9eca6ce16) retains exact rational order and crossing boundaries. The reciprocal-budget recursion is an analogous exact boundary-cell enumeration, with the integer weighted-sum interval supplying an actual meet-in-middle rather than a discretized phase sample.

Next: the critical seven-input quotient is rank six and cannot simply appeal to Ko. Search primitive critical tuples for rank-one peelability; the integral quotient determinant and Smith data from Erdős/Riemann give useful filters.
