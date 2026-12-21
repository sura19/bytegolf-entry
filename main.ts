f=require('fs')
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0],k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(''+f.readFileSync(i+'/'+n)).match(/[^\n]+/g).sort((a,b)=>(a=k(a),b=k(b),(a>b)-(a<b))).join('\n')+'\n')