// node research/tournament-integral-pullback-defects.js
"use strict";
const assert = require("node:assert/strict");

function cut(n,t) {
  const bits=n.toString(2).slice(1);
  const rows=[[0,1],[1,2]];
  let y=2, next=3;
  for(const b of bits) {
    const u=next++,v=next++,z=next++;
    rows.push([y,u],[y,v],b==="1"?[u,v,z,1]:[u,v,z]);
    y=z;
  }
  rows.push(t?[y,0]:[y]);
  return rows.map(row=>Array.from({length:next},(_,i)=>Number(row.includes(i))));
}
// Determinant of the marked cross-bank arc matrix.
function det(a) {
  a=a.map(r=>r.map(BigInt));
  let prev=1n, sign=1n;
  for(let k=0;k+1<a.length;k++) {
    if(a[k][k]===0n) {
      const i=a.findIndex((r,j)=>j>k&&r[k]!==0n);
      if(i<0)return 0n;
      [a[i],a[k]]=[a[k],a[i]];sign=-sign;
    }
    const q=a[k][k];
    for(let i=k+1;i<a.length;i++) {
      for(let j=k+1;j<a.length;j++) {
        const prod=q*a[i][j]-a[i][k]*a[k][j];
        assert.equal(prod%prev,0n);
        a[i][j]=prod/prev;
      }
      a[i][k]=0n;
    }
    prev=q;
  }
  return sign*a.at(-1).at(-1);
}
const abs=x=>x<0n?-x:x;
for(let n=1n;n<=256n;n++){
  const a=cut(n,0),b=cut(n,1);
  assert.equal(a.flat().filter((v,i)=>v!==b.flat()[i]).length,1);
  for(let t=0;t<=1;t++){
    const A=t?b:a;
    assert.equal(abs(det(A)),n+BigInt(t));
    assert.equal(abs(det(A.slice(0,-1).map(r=>r.slice(1)))),1n);
  }
}
console.log("256 consecutive-count boards, 512 exact determinants and unit minors");
