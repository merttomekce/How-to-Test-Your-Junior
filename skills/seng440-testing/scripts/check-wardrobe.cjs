const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const Wardrobe=vm.runInNewContext(fs.readFileSync(__dirname+'/../../../material/wardrobe.js','utf8')+';Wardrobe',{
  document:{querySelectorAll:()=>Array.from({length:buttons.length},()=>({setAttribute(){},prepend(){},focus(){}})),createElement:()=>({}),getElementById:()=>({getContext:()=>({clearRect(){},fillRect(){},drawImage(){}})})},
  Cast:{portrait(){},sprite(){}},Portrait:{figure(){},swatch(){}}
});
const day={credits:4,wardrobe:Wardrobe.restore()};
let buttons;
const open=(id=16)=>Wardrobe.open({day,player:{id}},(...args)=>{buttons=args[5]},()=>{});
function select(...labels) {
  for (const label of labels) {
    const button=buttons.find(b=>b[0]===label);
    assert(button && !button[4],label);
    button[1]();
  }
}
open();
select('Haircuts');
assert(!buttons.some(b=>b[0]==='Short circuit'));
open(17);
select('Haircuts','Short circuit');
assert(!buttons.some(b=>b[0]==='Cloud puffs'));
assert.equal(Wardrobe.restore({owned:['puffs'],worn:{cut:'puffs'}},17).worn.cut,undefined);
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
day.credits=6;
open();
select('Haircuts','Cloud puffs','Women','Pier knit','Shoes','Mint runners');
assert.equal(buttons.at(-2)[4],true);
assert.equal(day.wardrobe.worn.cut,undefined);
select('Studio reds','Buy & wear');
assert.equal(day.credits,1);
assert.equal(day.wardrobe.worn.cut,'puffs');
assert.equal(day.wardrobe.worn.coat,'stripe');
select('Kids','Arcade tee','Reset');
assert.equal(day.wardrobe.worn.coat,'stripe');
assert.equal(Wardrobe.inventory(day.wardrobe).length,2);
day.credits=10;
open();
select('Hats','Rookie cap','Accessories','Night radio','Buy & wear');
assert.equal(day.credits,8);
assert.equal(day.wardrobe.worn.hat,'bare');
select('Hats','Snow day','Buy & wear');
assert.equal(day.wardrobe.worn.extra,'none');
select('Accessories','Proofreader frames','Buy & wear');
assert.equal(day.wardrobe.worn.hat,'wool');
assert.equal(day.wardrobe.worn.extra,'glasses');
assert.equal(Wardrobe.restore({owned:['wool','phones'],worn:{hat:'wool',extra:'phones'}}).worn.extra,'none');
console.log('Wardrobe ownership, balance, free color and restore passed.');
