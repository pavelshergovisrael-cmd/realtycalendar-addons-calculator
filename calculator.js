(function(root){
  'use strict';
  const terms={6:182,9:274,12:365,24:730};
  const tiers=[
    {max:4,label:'0–4',ap:138,msg:79}, {max:7,label:'5–7',ap:138,msg:99},
    {max:11,label:'8–11',ap:178,msg:129}, {max:15,label:'12–15',ap:238,msg:149},
    {max:20,label:'16–20',ap:278,msg:159}, {max:30,label:'21–30',ap:338,msg:179},
    {max:49,label:'31–49',ap:398,msg:199}, {max:89,label:'50–89',ap:470,msg:199},
    {max:149,label:'90–149',ap:556,msg:199}, {max:Infinity,label:'150+',ap:653,msg:199}
  ];
  function calculate(p){
    if(!Number.isInteger(p.objects)||p.objects<0||p.objects>100000) throw Error('Укажите целое число объектов от 0 до 100 000.');
    if(!Object.hasOwn(terms,p.term)||!['starting','full'].includes(p.mode)) throw Error('Проверьте срок и способ оплаты.');
    const tier=tiers.find(t=>p.objects<=t.max), days=terms[p.term], bundle=p.ap&&p.msg;
    const apDaily=p.ap?tier.ap:0, msgDaily=p.msg?tier.msg:0;
    const apPrice=p.ap?(p.mode==='starting'?5000:apDaily*days):0;
    const msgPrice=p.msg?(p.mode==='starting'?5000:msgDaily*days):0;
    const discount=Math.round(msgPrice*(bundle?.3:0)*100)/100;
    const daily=Math.round((apDaily+msgDaily*(bundle?.7:1))*100)/100;
    return {tier,days,apDaily,msgDaily,apPrice,msgPrice,discount,daily,total:Math.round((apPrice+msgPrice-discount)*100)/100,bundle,monthly:Math.round(daily*30.5*100)/100};
  }
  const api={terms,tiers,calculate};
  if(typeof module!=='undefined') module.exports=api; else root.AddonsCalculator=api;
})(globalThis);
