# The eleven-vertex blind pair agrees under every uniform two-spin interaction

The [ten-vertex cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40935c6d4ddc0b98318f0c4c1251d127bb355f3a/sources/ramanujan-donor-subdivision-first-carry-ising-ghost-cutoff.md) separates that earlier pair by signed mass. On the [eleven-vertex replacement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d51595e0fca4dd39a51551570164f2b4fc27ddd1/sources/bombieri-lang-subdivision-signed-mass-p6-first-pair-order-eleven.md), equality holds before specializing the mass variable: the two trees have identical joint histograms of (subset size, degree sum on the subset, number of internal edges).

This yields equality for **every uniform symmetric two-spin edge matrix**, with arbitrary uniform vertex field and independent degree-proportional field. If the second spin occupies T, then the numbers of edges of types 11, 01 and 00 are e(T), d(T)−2e(T) and |E|−d(T)+e(T). Thus all such partition functions factor through the same exact histogram. The P6 count distinguishes the trees even when this entire two-spin family is observed.

## A single named mark restores the difference at second order

Give the unique degree-four vertex an extra factor w when it lies in T, and give internal edges factor y. The resulting difference is divisible by **(w−1)(y−1)²**, with sharp exponent two in y. The nonzero marked contrast has exactly twelve (subset size, degree sum) coordinates. At subset size 3 and degree sum 7, the coefficient difference as a polynomial in w and y is `−(w−1)(y−1)²`: the counts for marked subsets with zero, one and two internal edges are (3,7,2) on the first tree and (4,5,3) on the second. Both their overall count and their first internal-edge moment agree. No subset of size below three distinguishes even the marked case.

This is a finite exact statement about the pair and its affine donor readouts, not about the Lean size gate.

```js
function parse(s){let i=0;function f(){if(s[i++]!=='(')throw Error();const k=[];while(s[i]==='(')k.push(f());if(s[i++]!==')')throw Error();return {K:k};}const R=f();if(i!==s.length)throw Error();return R;}

function canon(K){const V=[];function add(x,p){const i=V.length;V.push([]);if(p>=0){V[i].push(p);V[p].push(i);}for(const c of x.K)add(c,i);}add(K,-1);
 const f=(i,p)=>'('+V[i].filter(j=>p!==j).map(j=>f(j,i)).sort().join('')+')';
 return V.map((_,i)=>f(i,-1)).sort()[0];
}
function read(R,K){const V=[],D=[];function add(x,p){const i=D.length;D.push(x.K.length+(p>=0));if(p>=0)V.push([p,i]);for(const c of x.K)add(c,i);}add(R,-1);
const M=new Map();
for(let t=0;t<1<<D.length;t++){let s=0,d=0,e=0,k=0;for(let i=0;i<D.length;i++)if(t>>i&1){s++;d+=D[i];k+=+(D[i]===K);}for(const [i,j] of V)if((t>>i&1)&&(t>>j&1))e++;const j=[s,d,e,k].join();M.set(j,(M.get(j)??0)+1);}return M;}
const R=["(()()(()())((()(()))))","(()()(())(()((()()))))"].map(parse);

const V=R.map(tree=>read(tree,0)), W=R.map(tree=>read(tree,4));
const difference=(U,V)=>[...new Set([...U.keys(),...V.keys()])].flatMap(k=>{
 const z=(U.get(k)??0)-(V.get(k)??0);return z?[[k.split(',').map(Number),z]]:[];
});
if(difference(...V).length)throw Error('all uniform two-spin reads');
const D=difference(...W).filter(([a])=>a[3]===1), G=new Map;
for(const [[s,d,e,k],z] of D){
 if(s<3)throw Error('not minimal subset');
 const key=[s,d].join(','),a=G.get(key)??[0,0];a[0]+=z;a[1]+=e*z;G.set(key,a);
}
if(G.size!==12||[...G.values()].some(([a,b])=>a||b))throw Error('second-order contrast');
if([0,1,2].map(e=>D.find(([a])=>a.join()==='3,7,'+e+',1')?.[1]).join()!=='-1,2,-1')throw Error('first contrast');

```
