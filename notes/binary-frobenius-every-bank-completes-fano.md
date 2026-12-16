# Binary complementary banks have no smaller maximal obstruction

Use the [eight-letter Fano maximum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69866fbd9f62ce3521263957b4ba5f502457caae/notes/binary-complementary-quadratic-pairs-fano-seven-and-fourteen-charts.md): two pairs are compatible iff their triples share one letter. **Every compatible bank extends to a seven-pair Fano bank.** In particular every maximal bank is maximum, not just every largest bank. Every five- or six-pair bank completes uniquely; every three-pair bank has precisely two completions.

Exact counts, by given bank size and number of distinct labeled completions:
```
size    completion multiplicity : number of banks
 0      240 : 1
 1       30 : 56
 2        6 : 840
 3        2 : 4200
 4        1 : 6720; 2 : 840
 5        1 : 5040
 6        1 : 1680
 7        1 : 240
```
The replay lists every compatible family once, in increasing index order. For each seven-family it adds one count to every subset (whether visited already or not). Thus zero counts would record genuine noncompletable configurations, not a failure to discover them in a greedy order. This checks the finite same-prime model; it does not predict extension for larger fields or for integral comparison lifts.

```js
const pop=x=>x?1+pop(x&(x-1)):0;
const T=Array.from({length:256},(_,x)=>x).filter(x=>pop(x)===3);
const adj=T.map(a=>T.reduce((v,b,j)=>v|(pop(a&b)===1?1n<<BigInt(j):0n),0n));
const full=(1n<<56n)-1n,M=new Map(),H=Array.from({length:8},()=>({}));
function visit(A,P){
 if(!M.has(A))M.set(A,0);
 if(A.toString(2).replaceAll('0','').length===7)
   for(let s=A;;s=(s-1n)&A){M.set(s,(M.get(s)??0)+1);if(!s)break;}
 for(let j=0;j<56;j++){const b=1n<<BigInt(j);if(!(P&b))continue;
 P^=b;visit(A|b,P&adj[j]);}
}
visit(0n,full);
for(const [a,b] of M){const k=a.toString(2).replaceAll('0','').length;H[k][b]=(H[k][b]||0)+1;}
if(JSON.stringify(H)!=='[{"240":1},{"30":56},{"6":840},{"2":4200},{"1":6720,"2":840},{"1":5040},{"1":1680},{"1":240}]')throw Error(JSON.stringify(H));
```
