// A floor owns its scenes. The shared game owns movement, dialogue and reset.
const Missions = (() => {
  const units=new Map();

  function register(unit) {
    if (units.has(unit.floor)) throw Error('Duplicate unit on floor '+unit.floor);
    units.set(unit.floor,unit);
  }

  function begin(floor,badge,name) {
    const unit=units.get(floor);
    if (!unit) return null;
    const history=[];
    let data={badge,name}, current;
    function resolve(id,record) {
      const node=unit.scene(id,record);
      if (!node || !node.goal || !node.text || !Number.isInteger(node.speaker)) {
        throw Error('Incomplete scene '+id);
      }
      if (node.worksheet) {
        if (node.options?.length!==1 || typeof node.options[0].validate!=='function') throw Error('Invalid worksheet at '+id);
      } else if (!node.ending && ![2,3].includes(node.options?.length)) throw Error('Expected 2 or 3 options at '+id);
      return {floor,id,...node};
    }
    current=resolve(unit.start,data);
    return {
      unit,history,
      get node(){return current},
      get data(){return data},
      choose(expected,index,submission) {
        if (expected!==current || current.ending) return false;
        const choice=current.options[index];
        if (!choice) return false;
        const patch=choice.validate ? choice.validate(submission) : choice.set;
        if (choice.validate && !patch) return false;
        const record={...data,...patch};
        const next=resolve(choice.to,record);
        const event={id:current.id,label:choice.label,log:choice.log||choice.label};
        if (current.worksheet) event.submission=structuredClone(submission);
        history.push(event);
        data=record;
        current=next;
        return true;
      }
    };
  }
  return {register,begin,units};
})();
if (typeof module!=='undefined') module.exports=Missions;
