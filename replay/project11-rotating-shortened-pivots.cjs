function run(p,forms){
 let out=[];
 for(let n=1;n<=2*forms.length-1;n++){
  const q=p**n, i=Math.ceil(n/2),mod=x=>((x%q)+q)%q, K=[];
  for(let x=0;x<q;x++)for(let y=0;y<q;y++){
   const b=forms.every(([a,b],j)=>(a*x+b*y)%(p**Math.max(0,Math.min(n,2*j+1)-j))===0);
   const d=n%2?x%p**(i-1)===0&&y%p**(i-1)===0&&(forms[i-1][0]*x+forms[i-1][1]*y)%p**i===0:x%p**i===0&&y%p**i===0;
   if(b!==d)throw Error([p,n,x,y]);
   if(b)K.push([x,y]);
  }
  let rows=[];
  for(let a=0;a<q;a++)for(let b=0;b<q;b++)if(a%p||b%p){
   let k=0;while(k<n&&K.every(([x,y])=>mod(a*x+b*y)%p**(k+1)===0))k++;
   let good=n%2===0||(a*forms[i-1][1]-b*forms[i-1][0])%p===0;
   if(k!==(n%2?(good?i:i-1):i))throw Error('read saving');if(good)rows.push([a,b]);
  }
  out.push({n,ker:K.length,winners:rows.length});
 }
 return out;
}
console.log({binary:run(2,[[1,0],[0,1],[1,1]]),ternary:run(3,[[1,0],[0,1],[1,1]])});
