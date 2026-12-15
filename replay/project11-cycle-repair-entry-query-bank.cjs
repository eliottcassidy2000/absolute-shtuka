function ps(m){
 const all=[];
 function build(a,used){if(a.length===m){let c=0,seen=0;for(let i=0;i<m;i++)if(!(seen>>i&1)){c++;for(let j=i;!(seen>>j&1);j=a[j])seen|=1<<j;}
 let enc=0n;for(let i=0;i<m;i++)enc|=1n<<BigInt(i*m+a[i]);all.push({enc,c});return;}
 for(let j=0;j<m;j++)if(!(used>>j&1))build([...a,j],used|(1<<j));
 } build([],0);return all;
}
function good(all,b,parity=false){
 let r=new Map();
 for(const p of all){
  const e=p.enc&b,y=parity?p.c%2:p.c;
  if(r.has(e)&&r.get(e)!==y)return false;r.set(e,y);
 }
 return true;
}
function book(m){let b=(1n<<BigInt(m*m))-1n;for(let i=1;i<m;i++)for(const [x,y] of [[0,i],[i,0],[i,i]])b^=1n<<BigInt(x*m+y);return b;}
function pop(x){let k=0;while(x){x&=x-1n;k++;}return k;}
const out=[];
for(let m=2;m<=8;m++){
 const all=ps(m),b=book(m),expected=m*m-3*m+3;
 if(pop(b)!==expected||!good(all,b))throw Error('bad book');
 let checked=0,ex=0;
 if(m<=4)for(let k=0n;k<1n<<BigInt(m*m);k++){const p=pop(k);if(p>expected)continue;checked++;if(good(all,k,true)){if(p<expected)throw Error('smaller bank');ex++;}}
 out.push({m,permutations:all.length,expected,checked,ex});
}
console.log(out);