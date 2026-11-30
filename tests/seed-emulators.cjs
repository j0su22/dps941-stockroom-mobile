const fs=require('node:fs');
const {initializeTestEnvironment}=require('@firebase/rules-unit-testing');
const {setDoc,doc}=require('firebase/firestore');
const {demoUsers,createSeedDatabase}=require('../tools/lib/seed');
async function main(){
 const projectId='demo-stockroom-tests';
 const env=await initializeTestEnvironment({projectId,firestore:{host:'127.0.0.1',port:8080,rules:fs.readFileSync('firestore.rules','utf8')}});
 const ids={};
 try{
  await env.clearFirestore();
  const cleared=await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-stockroom-tests/accounts',{method:'DELETE'});if(!cleared.ok)throw new Error('No se pudo reiniciar Authentication emulado.');
  for(const u of demoUsers){const response=await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:u.email,password:'EmulatorOnly123!',returnSecureToken:true})});const account=await response.json();if(!account.localId)throw new Error(JSON.stringify(account));ids[u.id]=account.localId;}
  const remap=value=>typeof value==='string'?(ids[value]||value):Array.isArray(value)?value.map(remap):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).map(([k,v])=>[k,remap(v)])):value;
  await env.withSecurityRulesDisabled(async c=>{const db=c.firestore();for(const u of demoUsers){const user=remap(u);await setDoc(doc(db,'users',user.id),user);}const data=remap(createSeedDatabase());for(const table of ['equipment','projects','assignments','movements'])for(const row of data[table])await setDoc(doc(db,table,row.id),row);});
  console.log('Datos sintéticos preparados exclusivamente en emuladores.');
 }finally{await env.cleanup();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
