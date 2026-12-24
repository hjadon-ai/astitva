const { test }=require('node:test');
const assert=require('node:assert/strict');
const { canEnterLobby }=require('../src/services/familyLobbyAccess');
const household='1'.repeat(24);
function fixtures({ active=true, person=true, member=true }={}){
  const lookups=[];
  return { lookups, models:{
    Unit:{exists:async q=>(lookups.push(q),active)},
    Person:{findOne:q=>{lookups.push(q);return {select:()=>({lean:async()=>person&&{_id:'person'}})};}},
    Membership:{exists:async q=>(lookups.push(q),member)}
  }};
}
test('Lobby access is closed without a configured household or account',async()=>{
 const f=fixtures();
 assert.equal(await canEnterLobby('user','',f.models),false);
 assert.equal(await canEnterLobby('',household,f.models),false);
 assert.equal(f.lookups.length,0);
});
test('Only a linked member of the active configured household can enter',async()=>{
 const f=fixtures();
 assert.equal(await canEnterLobby('user',household,f.models),true);
 assert.deepEqual(f.lookups[0],{_id:household,state:'ACTIVE'});
 assert.deepEqual(f.lookups[1],{userId:'user'});
 assert.deepEqual(f.lookups[2],{unitId:household,personId:'person',role:{$in:['ADMIN','EDITOR','READONLY']}});
 for(const setting of [{active:false},{person:false},{member:false}]){
  assert.equal(await canEnterLobby('user',household,fixtures(setting).models),false);
 }
});
