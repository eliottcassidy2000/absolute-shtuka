const gcd=(a,b)=>b?gcd(b,a%b):a;
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
let cases=0, minors=0;
for(let d=2;d<=11;d++)for(let j=1;j<d;j++)if(gcd(j,d)===1){
 const hist=Array(d+1).fill(-Infinity),all=(1<<d)-1;
 for(let S=0;S<=all;S++){const n=pc(S),N=(S<<j&all)|(S>>(d-j)),max=n+d-pc(S|N);let w=0;
 for(let i=0;i<d;i++)if(S>>i&1)w+=(i+j)%d-i;
 for(let k=n;k<=max;k++)hist[k]=Math.max(hist[k],w);}
 const independent=Array(d+1).fill(-Infinity);
 function dfs(i,R,k,w){if(i===d){independent[k]=Math.max(independent[k],w);return}
 dfs(i+1,R,k,w);if(!(R>>i&1))dfs(i+1,R|1<<i,k+1,w);let t=(i+j)%d;
 if(!(R>>t&1))dfs(i+1,R|1<<t,k+1,w+t-i);}
 dfs(0,0,0,0);
 for(let k=0;k<=d;k++){if(hist[k]!==independent[k])throw Error("matching");minors++;}
 if(hist[d-1]!==d-1)throw Error("last");cases++;
}
console.log({cases,minors});