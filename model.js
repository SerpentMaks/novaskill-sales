'use strict';
const model={
  flow:[[92,9],[127,14],[176,18]],
  funnel:[[100,64,18,7],[100,82,61,43]],
  calc(n){
    if(!Number.isInteger(n)||n<4||n>14)throw RangeError('Недопустимый размер смены');
    const base=Math.ceil(7*n/5);
    return {hours:48/n, delta:7*n-48,base,six:Math.ceil(7*n/6),reserve:Math.ceil(6*base/5),
      status:n<Math.ceil(48/7)?'Дефицит':n===Math.ceil(48/7)?'Баланс':'Резерв'};
  }
};
if(typeof module!=='undefined')module.exports=model;
