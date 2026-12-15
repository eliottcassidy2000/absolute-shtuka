// Node.js, exact integer arithmetic at 5,25,125,625.
for(let e=1,m=5;e<=4;e++,m*=5){
 const u=x=>((x%m)+m)%m, ring=([a,b],[c,d])=>[u(a*c+2*b*d),u(a*d+b*c)];
 const tau=([a,b])=>[a,u(-b)], scalar=a=>[u(a),0], eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const check=(ok,s)=>{if(!ok)throw Error(s);};
 const inv=new Uint32Array(m);for(let a=1;a<m;a+=1)if(a%5)for(let b=1;b<m;b++)if(u(a*b)===1){inv[a]=b;break;}
 let roots=new Set,ratio=new Set,norms=new Set,i=0;
 while(u(i*i+1)!==0)i++;
 for(let a=0;a<m;a++)for(let b=0;b<m;b++) {
  let x=[a,b],n=ring(x,tau(x))[0];if(n%5===0)continue;
  norms.add(n);if(n===1)roots.add(a*m+b);
  const t=ring(tau(x),ring(tau(x),scalar(inv[n])));ratio.add(t[0]*m+t[1]);
 }
 check(norms.size===m-m/5,"norm onto");
 check(roots.size===ratio.size&&[...roots].every(x=>ratio.has(x)),"norm kernel");
 const sum=(a,b)=>[u(a[0]+b[0]),u(a[1]+b[1])];
 function product(A,B){return [0,1,2,3].map(k=>{let a=k>>1,b=k&1;return sum(ring(A[2*a],B[b]),ring(A[2*a+1],B[b+2]));});}
 const J=[0,1],X=[0,-1,1,0].map(scalar),Z=[i,0,0,-i].map(scalar),test=A=>A.every(x=>eq(x,scalar(0)));
 check(test(product(X,Z).map((x,k)=>sum(x,product(Z,X)[k]))),"original anticommute");
 const G=Z.map(x=>ring(J,x)),F2=product(X,G.map(tau)),G2=product(G,X);
 check(F2.every((a,j)=>eq(a,G2[j])),"after rescaling they commute");
 check(eq(ring(J,J),scalar(2))&&!eq(ring(J,J),scalar(1)),"determinant cost");
}
console.log("unramified scalar seam replay passed");
