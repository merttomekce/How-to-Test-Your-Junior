const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const Wardrobe=vm.runInNewContext(fs.readFileSync(__dirname+'/../../../material/wardrobe.js','utf8')+';Wardrobe',{
  document:{querySelectorAll:()=>Array.from({length:buttons.length},()=>({setAttribute(){},prepend(){},focus(){}})),createElement:()=>({getContext:()=>({drawImage(){}})}),getElementById:()=>({getContext:()=>({fillRect(){},drawImage(){}})})},
  Cast:{portrait(){},sprite(){}}
});
const day={credits:4,wardrobe:Wardrobe.restore()};
let buttons;
const open=()=>Wardrobe.open({day,player:{id:17}},(...args)=>{buttons=args[5]},()=>{});
function select(...labels) {
  for (const label of labels) {
    const button=buttons.find(b=>b[0]===label);
    assert(button && !button[4],label);
    button[1]();
  }
}
open();
select('Tops','Sunset Bypass','Buy & wear','Last Train West');
assert.equal(day.credits,0);
assert.equal(buttons.at(-2)[4],true);
buttons.at(-2)[1]();
assert.equal(day.wardrobe.worn.coat,'vice');
day.wardrobe=Wardrobe.restore(JSON.parse(JSON.stringify(day.wardrobe)));
open();
select('Tops','Studio teal','Wear','Sunset Bypass','Wear','Hair color','Midnight','Wear');
assert.equal(day.credits,0);
assert.equal(day.wardrobe.worn.coat,'vice');
assert.equal(day.wardrobe.worn.hair,'ink');
assert.equal(Wardrobe.look(Wardrobe.restore({worn:{coat:'dust'}})),null);
console.log('Wardrobe ownership, balance, free color and restore passed.');
