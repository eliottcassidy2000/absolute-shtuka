# Exact split wild minimum at seventeen: 222 roots

Apply the [two-digit criterion and integral lifting theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md) at p=17. The exact smallest root count against the all-zero transcript is **222=17·13+1** at every cluster depth e≥1, with all powered base residues available and precision 17^(17e+1). Count nonzero roots with multiplicity and allow zero padding to the exposed degree.

There are no passing inventories of total packet multiplicity B≤12. At B=13, some pass moments 2,…,16 but none simultaneously passes moment 1 without a normalized-zero residue slot. For example use U=(1,3,4,6,7,8,9,10,11,12,14), with m_10=3 and all other m_u=1. The marked extra root restores the linear moment, and the cited lifting theorem supplies the resulting split integer witness at each depth.

The replay below restricts U to supports containing 1; multiplying every normalized residue by one unit transports the constraints and preserves B, g≠0, and whether the linear moment can be met. Thus this restriction cannot miss a solution. The 23 passing anchored inventories are not a count of dilation orbits.

```js
const p=17,M=x=>(x%p+p)%p,I=[0];
for(let j=1;j<p;j++){let n=1;while(j*n%p!==1)n++;I[j]=n;}
const max=13,T=Array.from({length:max+1},()=>[0,0]);
for(let mask=0;mask<2**(p-2);mask++){
 const U=[1];for(let j=2;j<p;j++)if(mask>>(j-2)&1)U.push(j);
 const L=U.length;if(L<8||L>max)continue;
 let A=[1];for(const u of U){A.push(0);for(let j=A.length-1;j>=0;j--)A[j]=M((A[j-1]??0)-u*A[j]);}
 const P=U.map(u=>{let t=[1];for(let j=1;j<p;j++)t.push(t[j-1]*u%p);return t;});
 const rows=j0=>Array.from({length:Math.max(0,p-j0-L)},(_,h)=>P.map(z=>M(A.reduce((a,v,i)=>a+v*I[i+j0+h]*z[i+j0+h],0))));
 const H=rows(2),K=rows(1),m=[];
 const ok=R=>R.every(row=>M(row.reduce((a,v,i)=>a+v*m[i],0))===0);
 function put(i,left,size){
  if(i===L){
   if(M(U.reduce((a,u,j)=>a+u*m[j],0))===0||!ok(H))return;
   T[size][0]++;if(ok(K))T[size][1]++;return;
  }
  for(let a=1;a<=left-(L-i-1);a++){m[i]=a;put(i+1,left-a,size+a);}
 }
 put(0,max,0);
}
if(T[13][0]!==23||T[13][1]||T.slice(0,13).some(r=>r[0]||r[1]))throw Error(JSON.stringify(T));
```

This is a finite occupancy certificate plus the all-depth lift, not a general minimum formula or a terminal Witt witness.
