# A single shared Witt donor retains all transverse phase directions

This answers the phase-bank question from the [private secant obstruction](https://github.com/eliottcassidy2000/math/blob/54dae85de694f8c62c0e1c2aa0a867bcf3882f92/research/ramanujan_project11_shared_arc_completion_private_witt_secant_obstruction_20261215.md), using the exact chord ratio from [the degree-60 shared donor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b9a96ef2512e691c073491cd631c01cb9c23d64/notes/project11-degree60-witt-line-shared-axis-hensel.md). It detects the transverse directions. It does not lift a second independent face or give a common line through four marks.

Let p be odd, k=F_(p^p), W=W(k), and σ Witt Frobenius. In the Artin–Schreier residue chart choose y with σy=y+1 and let Y' be any lift, including a lift in the above donor family. Set
```
D=σY'−Y',         D≡1 (mod p),
ρ=(σ²Y'−Y')/D=1+σ(D)/D,
E=(D−1)/p mod p,  R=(ρ−2)/p mod p.
```
The subtractions are by named base integers; they are not arbitrary choices of section. Then R=ΔE with Δ=σ−1 on k. The Witt trace of D is exactly zero, so the field trace of E is −1. In characteristic p, Δ^(p−1)=1+σ+…+σ^(p−1). Consequently Δ^(p−1)E=−1, Δ^pE=0, and E,ΔE,…,Δ^(p−1)E form a basis. Indeed, in any nonzero relation apply the largest power of Δ that kills every term except the lowest-index one. In particular the p translates of R span ker(Tr); quotienting out the constants leaves p−2 directions.

## Keep the phase labels: a polynomial read bank

Write V=ker(Tr)/F_p and Q_j for the image of σ^jR in V, with j running over F_p. In the basis given by the images of ΔE through Δ^(p−2)E,
```
Q_j = (1, binom(j,1), ..., binom(j,p−3)).
```
This is the binomial expansion of (1+Δ)^j; the final term Δ^(p−1)E is constant and disappears. The polynomials have successive degrees with unit leading coefficients. **Any p−2 distinct phase labels span V.** Keeping the constant instead gives p−1 directions and any p−1 labels span. These are statements about one donor, not choosing a new repair on each phase.

If the unknown is a linear functional on the quotient and one read evaluates it at Q_j, n selected phases give precisely a length-n evaluation code of dimension p−2 and distance n−(p−2)+1 for n≥p−2: a nonzero polynomial of degree at most p−3 has at most p−3 zeros, and that many roots on selected phases is achievable. The exact fixed distinct-read budget for e lies and s erasures is therefore p−2+2e+s, provided it is at most p, and otherwise impossible in this bank.

At p=5, this is **three clean, four for one erasure, five for one lie**, with any three retained labels sufficient. In the degree-60 chart the triple (j,j+21,j+27) restricts to (j,j+1,j+2) on the degree-five donor. Hence these are precisely the named phase shifts of the repaired face and preserve its common chord ratio via conjugation. The bank reads that ratio at second precision, projects out base scalars, and evaluates one named functional. A scalar valuation alone would not supply these inputs. Also, shifted copies of one repaired face are not independent faces of Littlewood's [four-mark obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80cebbd490f732cb9bcacb404a2a49802a96d4be/notes/project11-degree60-four-faces-no-common-witt-line.md); the read bank cannot make that tetrahedron collinear.

## Crosswalk and replay

The [two-axis quotient project](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) asks which auxiliary has to be shared; here the trace calculation specifically uses one donor. The [punctured Witt spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) chooses one common marked bank across punctures; here every puncture is priced by the explicit phase code, not just a dimension bound. The [hidden-lift atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/frobenius-core-hidden-lift-disagreement.md) warns that recovering transverse data is not enforcing that they vanish. In the Gilbreath [even/odd Pascal bank](https://github.com/eliottcassidy2000/math/blob/ca8a4526d9d28e01bc7ec8722e7ca53d2307ff77/research/weil_project11_quadratic_odd_subclock_all_ranks_and_pascal_phase_split.md), too, the carrier and retained phase addresses determine what can be recovered; the actual-prime run bounds need additional arithmetic.

The p=5 replay below checks the 625 compatible first donor digits from [Cauchy's four-parameter Hensel graph](https://github.com/eliottcassidy2000/math/blob/330d27c9dd807d78bbc2f344258b918a14b40fe3/research/project11-degree60-general-donor-hensel-graph.md): all 6,250 three-label choices have rank three in the quotient. The Witt and auxiliary source interpretations are those of the shared-donor note, not an assertion that the Lean source selects one donor.

```js
const mod=(x,m)=>((x%m)+m)%m, V=(...v)=>Array.from({length:5},(_,i)=>v[i]||0), add=(x,y,m=25)=>x.map((v,i)=>mod(v+y[i],m)), mul=(x,y,m=25)=>{
 const a=Array(9).fill(0);for(let i=0;i<5;i++)for(let j=0;j<5;j++)a[i+j]+=x[i]*y[j];for(let i=8;i>=5;i--){a[i-5]+=a[i];a[i-4]+=a[i];}return a.slice(0,5).map(x=>mod(x,m));
}, scale=(a,c,m=25)=>a.map(x=>mod(c*x,m)),
 ev=(a,x,m=25)=>a.slice().reverse().reduce((b,c)=>add(mul(b,x,m),V(c),m),V()),
 eq=(a,b)=>a.every((x,i)=>x===b[i]),
 tr=a=>{let s=V();for(let j=0;j<5;j++)s=add(s,ev(a,V(j,1),5),5);return s;};


function evalK(k,j=0,t0=0){
const M=5**k,Y=V(0,1);if(Array.isArray(t0)){for(let i=0;i<5;i++)Y[i]+=5*t0[i];}else Y[j]+=5*t0;
let w=2;for(let d=5;d<M;d*=5){for(let h=0;h<5;h++)if(((w+h*d)**2+1)%(5*d)===0){w+=h*d;break;}}
let S=V(1,1);for(let i=1;i<k;i++){let a=V(1);for(let j=0;j<5;j++)a=mul(a,S,M);a=add(a,scale(add(S,V(1),M),-1,M),M);S=add(S,a,M);}
const S2=ev(S,S,M),D=add(ev(Y,S,M),scale(Y,-1,M),M),t=add(V(1),scale(D,-1,M),M);let inv=V(1),c=V(1);for(let i=1;i<k;i++){c=mul(c,t,M);inv=add(inv,c,M);}
const r=mul(add(ev(Y,S2,M),scale(Y,-1,M),M),inv,M);
const A=Array.from({length:5},(_,i)=>{let v=V();v[i]=1;return add(add(scale(ev(v,S2,M),-w,M),scale(mul(r,ev(v,S,M),M),-w,M),M),mul(add(r,V(-1),M),v,M),M);});
function det(mask=0){if(mask===31)return 1n;let d=0n,j=0;const row=mask.toString(2).replace(/0/g,'').length;for(let i=0;i<5;i++)if(!(mask>>i&1)){d+=BigInt(A[i][row]*(j++%2?-1:1))*det(mask|(1<<i));}return d;}
return {r,S};
}



function rank(A){A=A.map(x=>x.slice());let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[r],A[i]]=[A[i],A[r]];let c=1;while(c*A[r][j]%5!==1)c++;A[r]=A[r].map(x=>x*c%5);for(i=r+1;i<A.length;i++){const k=A[i][j];A[i]=A[i].map((x,m)=>mod(x-k*A[r][m],5));}r++;}return r;}
let donors=0,triples=0;
for(let v=0;v<3125;v++){
 let u=Array.from({length:5},(_,i)=>Math.floor(v/5**i)%5);
 if(u[3]!==2*u[4]*u[4]%5)continue;
 const {r,S}=evalK(2,0,u), R=scale(add(r,V(-2)),1).map(x=>{if(x%5)throw Error(x);return x/5;});
 const Q=[R];for(let a=1;a<5;a++)Q.push(ev(Q.at(-1),S,5));
 if(rank(Q)!==4||rank(Q.map(x=>x.slice(1)))!==3)throw Error({u,Q});
 for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){if(rank([Q[a],Q[b],Q[c]].map(x=>x.slice(1)))!==3)throw Error({u,a,b,c,Q});triples++;}
 donors++;
}
console.log({donors,triples});
```
