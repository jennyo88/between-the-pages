(function(root){'use strict';
const valid=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
function milestone(value,steps,unit){if(!valid(value))return null;let earned=steps.filter(n=>value>=n).at(-1)||0,next=steps.find(n=>n>value)||null;return {value,earned,next,unit,progress:next?Math.max(0,Math.min(1,(value-earned)/(next-earned))):1};}
function stats(x){const milestones={},achievements=[];const add=(id,value,steps,unit,names)=>{let m=milestone(value,steps,unit);if(!m)return;milestones[id]=m;let k=steps.indexOf(m.earned);if(k>=0)achievements.push({id,label:names[k],value:m.earned,unit});};
add('books',x.books,[1,10,25,50,100,200,250,500,1000],'finishes',['First chapter','Book scout','Shelf builder','Page turner','Century club','Double century','Quarter thousand','Library legend','Thousand stories']);
add('streak',x.streak,[7,30,100,365,730],'streak days',['Week of stories','Daily devotee','Century streak','Year of reading','Two-year streak']);
add('time',x.hours,[10,50,100,250,500,1000],'logged hours',['Time traveler','Deep reader','Hundred hours','Reading marathoner','500-hour club','Thousand hours']);
add('series',x.series,[3,5,10,20,50],'series finishes',['Series starter','Series explorer','Series devotee','Series veteran','Series legend']);
add('stars',x.perfect,[1,5,10,25,50],'five-star finishes',['Rare gem','Five-star club','Star collector','Constellation','Galaxy of favorites']);
add('oneDay',x.sameDay,[5,10,25,50,100],'same-day finishes',['Quick chapters','Chapter runner','Book sprinter','Speedy finishes','One-day century']);
add('length',x.longBooks,[1,5,10,25,50],'500+ page finishes',['Epic explorer','Epic collector','Tome keeper','Epic veteran','Epic library']);
if(x.goal&&valid(x.goal.completed)&&valid(x.goal.target)&&x.goal.target>0&&x.goal.completed>=x.goal.target)achievements.push({id:'awards',label:'Goal achieved',value:x.goal.target,unit:'goal finishes'});
return {milestones,achievements};}
const api={milestone,stats};root.BTPGame=api;if(typeof module==='object')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
