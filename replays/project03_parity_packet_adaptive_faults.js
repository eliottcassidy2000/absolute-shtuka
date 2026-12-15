const memo=new Map();
function val(a,b,e){
  a=Math.min(a,e+1);b=Math.min(b,e+1);
  if(a>b)[a,b]=[b,a];if(a>e)return 0;
  const k=[a,b,e].join();if(memo.has(k))return memo.get(k);
  let v=1+Math.max(val(a+1,b,e),a&&e?val(a-1,b,e-1):0);
  if(b<=e)v=Math.min(v,1+Math.max(val(a,b+1,e),b&&e?val(a,b-1,e-1):0));
  memo.set(k,v);return v;
}
for(let e=0;e<=32;e++){const n=val(0,0,e);if(n!==3*e+2)throw Error(e+':'+n);}
console.log({budgets:33,states:memo.size,first:[0,1,2,3,4].map(e=>val(0,0,e))});
