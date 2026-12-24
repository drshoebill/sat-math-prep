/* Reading and Writing generators for boundaries, grammar and transitions.
   Each template returns {q, c:[4], a, e, long:1} built from sentence banks, so practice never runs dry. */
(function(){
const P=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SE="Which choice completes the text so that it conforms to the conventions of Standard English?";
const TR="Which choice completes the text with the most logical transition?";
const box=(p,s)=>`<div class="psg">${p}</div><p class="stem">${s}</p>`;
const B="______";
function mc(q,ok,ds,e){const c=[ok,...ds];if(new Set(c).size<4)return null;const o=sh([0,1,2,3]);return{q,c:o.map(i=>c[i]),a:o.indexOf(0),e,long:1}}
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- Boundaries ---------- */
/* Two independent clauses: [first clause without its last word, last word, second clause] */
const IC=[
["The Atacama Desert in Chile is one of the driest places on","Earth","some of its weather stations have never recorded rain."],
["Honeybees communicate the location of food through a movement called the waggle","dance","the angle of the dance shows the direction of the flowers."],
["The novelist wrote every draft by hand in spiral","notebooks","she typed the manuscript only after the final revision."],
["Coral reefs cover less than one percent of the ocean","floor","they support about a quarter of all known marine species."],
["The city's first subway line opened in","1904","within a decade, it carried more than a million riders a day."],
["Tardigrades can survive temperatures close to absolute","zero","they can also withstand pressures six times greater than those in the deepest ocean trenches."],
["The architect designed the library around a central","courtyard","natural light reaches every reading room."],
["Most of the moon's craters formed billions of years","ago","because the moon has no wind or rain, they have barely eroded."],
["The composer rarely performed his own","music","he preferred to hear other musicians interpret it."],
["Sea otters often wrap themselves in strands of","kelp","the kelp keeps them from drifting away while they sleep."],
["The study followed 2,000 students for six","years","researchers recorded their reading habits each spring."],
["Ancient Egyptian builders moved huge stone blocks on wooden","sledges","workers poured water on the sand ahead of each sledge to reduce friction."],
["The painter mixed her pigments from crushed","minerals","as a result, many of her canvases have kept their color for centuries."],
["Arctic foxes change color with the","seasons","their coats are white in winter and brown in summer."],
["The archive holds more than 40,000 letters from the colonial","period","only a fraction of them have been transcribed."],
["Bamboo is technically a type of","grass","some species can grow nearly a meter in a single day."],
["The engineer tested the bridge design in a wind","tunnel","the model swayed but did not crack."],
["Monarch butterflies cannot complete their migration in one","lifetime","the journey south is finished by their great-grandchildren."]
];
/* Subject separated from verb: [subject phrase without last word, last word, predicate] */
const SV=[
["The researchers who studied the coral","reef","found that warmer water slowed its growth."],
["A small team of volunteers from the local historical","society","restored the lighthouse in 2019."],
["The letters that the poet sent to her younger","brother","reveal her doubts about her early work."],
["The oldest known map of the","city","shows a river that no longer exists."],
["Students who took part in the summer reading","program","improved their vocabulary scores."],
["The type of fungus that grows on these","trees","produces a natural antibiotic."],
["Several paintings by the Hudson River","School","hang in the museum's east wing."],
["The decision to move the festival to the town","square","doubled its attendance."]
];
/* Independent clause + list or explanation: [clause without last word, last word, list] */
const COL=[
["The recipe calls for three unusual","ingredients","saffron, sumac, and dried lime."],
["The museum's new exhibit features objects from two ancient","empires","Rome and Han China."],
["The survey asked about one habit","only","how many hours each student slept."],
["The expedition faced a serious","problem","its supply ship had sunk off the coast."],
["The coach gave the team a simple","instruction","pass the ball before taking a shot."],
["Early telescopes had a major","flaw","they bent different colors of light by different amounts, blurring the image."]
];
/* Nonessential appositive opened with a comma: [subject, appositive without last word, last word, rest] */
const AP=[
["Ada Lovelace","a nineteenth-century English","mathematician","wrote what many consider the first computer program."],
["The axolotl","a salamander native to lakes near Mexico","City","can regrow lost limbs."],
["Tikal","one of the largest cities of the ancient Maya","world","was home to as many as 60,000 people."],
["Mae Jemison","the first Black woman to travel into","space","studied engineering at Stanford University."],
["The okapi","a forest animal related to the","giraffe","was unknown to European scientists until 1901."],
["Kintsugi","a Japanese method of repairing broken","pottery","fills cracks with lacquer mixed with gold."]
];
/* Introductory dependent clause: [intro clause without last word, last word, main clause] */
const IN=[
["Although the comet was visible for only a few","nights","astronomers collected more than 10,000 images of it."],
["Because the bridge was built on soft","clay","engineers had to sink its supports deep underground."],
["When the museum reopened after its","renovation","visitors could see the dinosaur fossils up close."],
["While most frogs lay their eggs in","water","the coquí frog of Puerto Rico lays its eggs on leaves."],
["After the river changed its","course","the town's mills were left without power."],
["Since the library extended its","hours","the number of evening visitors has tripled."]
];
const bnd=[
[2,()=>{const[a,w,b]=P(IC);const ok=P([`${w}; ${b.split(" ")[0]}`,`${w}. ${cap(b.split(" ")[0])}`]);const nx=b.split(" ")[0],rest=b.split(" ").slice(1).join(" ");
 return mc(box(`${a} ${B} ${rest}`,SE),ok,[`${w}, ${nx}`,`${w} ${nx}`,`${w}, and, ${nx}`],
 `Both "${a} ${w}" and "${nx} ${rest}" are independent clauses. Two independent clauses must be separated by a period or a semicolon (or a comma with a word such as "and"). A comma alone creates a comma splice, and no punctuation creates a run-on sentence.`)}],
[1,()=>{const[a,w,b]=P(SV);const nx=b.split(" ")[0],rest=b.split(" ").slice(1).join(" ");
 return mc(box(`${a} ${B} ${rest}`,SE),`${w} ${nx}`,[`${w}, ${nx}`,`${w}; ${nx}`,`${w}: ${nx}`],
 `"${a} ${w}" is the subject and "${nx}" is its verb. No punctuation should separate a subject from its verb.`)}],
[2,()=>{const[a,w,l]=P(COL);
 return mc(box(`${a} ${B} ${l}`,SE),`${w}:`,[`${w};`,`${w}`,`${w}, which are:`],
 `"${a} ${w}" is a complete independent clause, and what follows explains or lists what it introduces. A colon does exactly that. A semicolon needs an independent clause on both sides, and a colon can't follow an incomplete phrase such as "which are".`)}],
[3,()=>{const[s,ap,w,r]=P(AP);const nx=r.split(" ")[0],rest=r.split(" ").slice(1).join(" ");
 return mc(box(`${s}, ${ap} ${B} ${rest}`,SE),`${w}, ${nx}`,[`${w}— ${nx}`,`${w}; ${nx}`,`${w} ${nx}`],
 `The phrase "${ap} ${w}" is extra information about ${s}. It opens with a comma, so it must close with a comma too. A dash can't close a phrase that a comma opened, and a semicolon would separate the subject from its verb.`)}],
[1,()=>{const[a,w,m]=P(IN);const nx=m.split(" ")[0],rest=m.split(" ").slice(1).join(" ");
 return mc(box(`${a} ${B} ${rest}`,SE),`${w}, ${nx}`,[`${w}; ${nx}`,`${w}. ${cap(nx)}`,`${w}: ${nx}`],
 `"${a} ${w}" is a dependent clause: it can't stand alone. An introductory dependent clause is joined to the main clause with a comma. A semicolon or a period would leave it as a fragment.`)}]
];

/* ---------- Form, structure and sense ---------- */
const VB={suggest:["suggests","suggest","is suggesting","are suggesting","has suggested","have suggested"],
 show:["shows","show","is showing","are showing","has shown","have shown"],
 contain:["contains","contain","is containing","are containing","has contained","have contained"],
 remain:["remains","remain","is remaining","are remaining","has remained","have remained"],
 attract:["attracts","attract","is attracting","are attracting","has attracted","have attracted"],
 indicate:["indicates","indicate","is indicating","are indicating","has indicated","have indicated"]};
/* [subject phrase, singular?, verb, rest] */
const SVA=[
["The series of experiments conducted by the two biologists",1,"suggest","that octopuses recognize individual faces."],
["The collection of letters, photographs, and diaries",1,"contain","rare details about life in the mining town."],
["The fossils discovered near the riverbank",0,"show","that the region was once covered by a shallow sea."],
["Each of the novel's three narrators",1,"show","a different side of the family's history."],
["The paintings in the gallery's newest wing",0,"attract","thousands of visitors each month."],
["One of the most popular exhibits at the science center",1,"remain","the working model of a volcano."],
["The number of bird species recorded in the park",1,"indicate","that the restoration project is working."],
["The bones of the extinct elephant bird",0,"suggest","that it weighed more than 600 kilograms."],
["A flock of migrating cranes",1,"attract","birdwatchers to the marsh every October."]
];
/* [sentence with blank, singular?] */
const PRO=[
[`The city council announced that ${B} new budget would fund three libraries.`,1],
[`The research team published ${B} findings in a leading journal.`,1],
[`Sea turtles return to the beaches where ${B} hatched to lay eggs of their own.`,0],
[`The company opened ${B} first store in a converted train station.`,1],
[`Many early photographers mixed ${B} own chemicals by hand.`,0],
[`The orchestra recorded ${B} new album in a single weekend.`,1],
[`Emperor penguins huddle together so that ${B} bodies share heat through the winter.`,0],
[`The museum changed ${B} admission policy to allow free entry on Sundays.`,1]
];
/* [sentence with blank, verb forms [correct, w1, w2, w3], explanation] */
const TNS=[
[`In 1928, Alexander Fleming ${B} that mold had killed bacteria growing in one of his dishes.`,["noticed","notices","will notice","has noticed"],"The date 1928 places the action in the past, so the simple past \"noticed\" is correct."],
[`Since the reservoir was built in 1962, the nearby town ${B} to more than three times its original size.`,["has grown","grew","grows","will grow"],"\"Since 1962\" describes an action that started in the past and continues now, which calls for the present perfect \"has grown\"."],
[`Next spring, the observatory ${B} its new telescope to the public for the first time.`,["will open","opened","has opened","had opened"],"\"Next spring\" points to the future, so \"will open\" is correct."],
[`Before the printing press arrived in Europe, scribes ${B} books by hand, a process that could take months.`,["copied","copy","will copy","are copying"],"The sentence describes the period before the printing press, so the past tense \"copied\" matches."],
[`By the time the rescue ship arrived, the crew ${B} on the ice for nearly two months.`,["had survived","survives","will survive","is surviving"],"\"By the time the ship arrived\" sets a past moment, and the survival happened before it, which calls for the past perfect \"had survived\"."],
[`Today, the bridge ${B} more than 100,000 vehicles every day.`,["carries","carried","had carried","will have carried"],"\"Today\" and \"every day\" describe a present, repeated action, so \"carries\" is correct."],
[`In her 1962 book, Rachel Carson ${B} readers about the dangers of pesticides.`,["warned","warns","will warn","is warning"],"The rest of the text uses a past date, 1962, so the past tense \"warned\" keeps the time frame consistent."]
];
const fss=[
[2,()=>{const[s,sg,v,r]=P(SVA);const f=VB[v];const ok=sg?f[0]:f[1],ds=sg?[f[1],f[3],f[5]]:[f[0],f[2],f[4]];
 return mc(box(`${s} ${B} ${r}`,SE),ok,ds,`Find the true subject and ignore the phrases that describe it. Here the subject is ${sg?"singular":"plural"}, so it needs the ${sg?"singular":"plural"} verb "${ok}". The other choices are ${sg?"plural":"singular"} forms.`)}],
[1,()=>{const[s,sg]=P(PRO);const ok=sg?"its":"their",ds=sg?["their","it's","they're"]:["its","it's","they're"];
 return mc(box(s,SE),ok,ds,`The pronoun refers to a ${sg?"singular":"plural"} noun, so it must be "${ok}". "It's" means "it is" and "they're" means "they are", and neither shows possession.`)}],
[2,()=>{const[s,f,e]=P(TNS);return mc(box(s,SE),f[0],f.slice(1),e)}]
];

/* ---------- Transitions ---------- */
const TG={con:["However,","Nevertheless,","Even so,","Still,"],cmp:["By contrast,","In contrast,"],add:["Moreover,","In addition,","Furthermore,","Additionally,"],
 cau:["Therefore,","As a result,","Consequently,","Thus,","For this reason,"],ex:["For example,","For instance,"],sim:["Similarly,","Likewise,"],rst:["In other words,","That is,"]};
const TD={con:["add","cau","ex"],cmp:["add","cau","ex"],add:["con","cau","rst"],cau:["con","ex","rst"],ex:["con","cau","sim"],sim:["con","cau","rst"]};
const TN={con:"a contrast: the second sentence goes against what the first leads you to expect",cmp:"a contrast between two different things",add:"an addition: the second sentence adds another point in the same direction",cau:"cause and effect: the second sentence is a result of the first",ex:"an example: the second sentence gives a specific instance of the first sentence's general claim",sim:"a similarity: the second sentence describes something parallel to the first"};
const TP=[
["The new vaccine performed well in early laboratory tests.","in a larger trial, it protected fewer than half of the participants.","con"],
["The violinist practiced for hours every day for months.","she forgot a passage during her first concert.","con"],
["The ancient road was buried under farmland for centuries.","sections of its stone surface remain almost perfectly intact.","con"],
["The experiment's first results were disappointing.","the team continued the study for two more years.","con"],
["Lions hunt mostly at night and rest during the hottest hours of the day.","cheetahs hunt in the morning and late afternoon, when lions are less active.","cmp"],
["The eastern slope of the mountain receives heavy rainfall and is covered in forest.","the western slope is dry and supports only grasses and shrubs.","cmp"],
["Early bicycles had a huge front wheel and were difficult to mount.","modern bicycles have two wheels of equal size.","cmp"],
["The new bus line cut commuting times for thousands of riders.","it reduced traffic on the city's busiest avenue.","add"],
["The poet's early collections sold poorly and received few reviews.","her publisher refused to print a second edition of any of them.","add"],
["Olive trees can survive long droughts.","they can live for more than a thousand years.","add"],
["The library's rare book room is kept at a low temperature.","its humidity is controlled to protect fragile paper.","add"],
["Heavy rains flooded the valley's only road for three weeks.","the village had to receive food and medicine by helicopter.","cau"],
["The factory switched from coal to solar power in 2018.","its carbon emissions fell by more than half.","cau"],
["Glass frogs have almost transparent skin.","predators looking at them from below often see only the leaf beneath them.","cau"],
["The museum's roof was badly damaged in the storm.","the building was closed for repairs for six months.","cau"],
["Many animals use tools to obtain food.","sea otters crack open shellfish by striking them against rocks.","ex"],
["Some plants defend themselves with chemicals.","the leaves of the tomato plant release a substance that discourages insects from feeding.","ex"],
["Several famous inventions were discovered by accident.","the microwave oven was developed after an engineer noticed that radar equipment had melted a candy bar in his pocket.","ex"],
["Ancient cultures often tracked time using the sky.","the Maya built observatories to follow the movements of Venus.","ex"],
["Honeybees perform a dance to tell other bees where to find food.","some species of ants leave chemical trails that guide others in their colony to food.","sim"],
["The city of Venice was built on wooden posts driven into mud.","parts of Amsterdam rest on millions of wooden poles.","sim"],
["The painter used bright, unmixed colors to capture outdoor light.","her friend, a composer, used unexpected chords to capture the feeling of being outdoors.","sim"]
];
const trn=[
[2,()=>{const[a,b,r]=P(TP);const ok=P(TG[r]);const ds=TD[r].map(g=>P(TG[g]));
 return mc(box(`${a} ${B} ${b}`,TR),ok,ds,`The relationship between the two sentences is ${TN[r]}. "${ok.replace(",","")}" signals that relationship. The other choices signal different relationships.`)}]
];


/* ---------- Command of evidence: quantitative ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const tbl=(h,rows)=>`<table class="tb"><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr><th>${r[0]}</th>${r.slice(1).map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const DQ="Which choice most effectively uses data from the table to complete the text?";
/* [intro, column head, unit phrase, categories, value range] */
const SC=[
["A student measured how many centimeters four kinds of bean plants grew in three weeks.","Growth (cm)","centimeters",["Lima beans","Pinto beans","Black beans","Kidney beans"],[8,40]],
["A library recorded how many books were checked out in four genres last month.","Books checked out","books",["Mystery","Science fiction","Biography","Poetry"],[120,900]],
["Researchers counted the number of bird species seen at four wetlands in one spring.","Species observed","species",["Cedar Marsh","Fox Creek","Heron Lake","Willow Bend"],[14,70]],
["A city recorded the average number of daily riders on four bus routes.","Daily riders","riders",["Route 2","Route 7","Route 11","Route 15"],[300,2400]],
["A class tested how many seconds four paper airplane designs stayed in the air.","Flight time (seconds)","seconds",["Dart","Glider","Stunt plane","Wide wing"],[3,19]],
["A farm measured the yield of four apple varieties, in kilograms per tree.","Yield per tree (kg)","kilograms per tree",["Fuji","Gala","Honeycrisp","McIntosh"],[40,160]]
];
/* [intro with claim about the treated group, treated label, control label, year1, year2, unit] */
const DD=[
["A school district gave free tutoring to students at Lincoln Middle School starting in 2023. Students at Grant Middle School received no tutoring. The district claims the tutoring raised math scores.","Lincoln (tutoring)","Grant (no tutoring)","2022","2024","average math score"],
["A town planted trees along Maple Avenue in 2021 but not along Pine Avenue. Researchers claim the trees lowered summer street temperatures.","Maple Ave. (trees)","Pine Ave. (no trees)","2020","2023","average July street temperature (°C)"],
["A grocery chain moved fruit to the front of its Eastside store in 2022, but not at its Westside store. The chain claims the change increased fruit sales.","Eastside (moved)","Westside (not moved)","2021","2023","weekly fruit sales (kg)"],
["A park added guided weekend walks at its north entrance in 2023 but not at its south entrance. Park staff claim the walks increased visits.","North entrance (walks)","South entrance (no walks)","2022","2024","average weekend visitors"]
];
const coeq=[
[1,()=>{const[intro,head,unit,cats,[lo,hi]]=P(SC);const vals=new Set();while(vals.size<4)vals.add(R(lo,hi));const v=[...vals];const most=Math.random()<.6;
 const best=most?Math.max(...v):Math.min(...v),bi=v.indexOf(best);
 const claim=most?"the highest":"the lowest";
 const q=box(`${intro}${tbl(["",head],cats.map((c,i)=>[c,v[i]]))}The data show that ${cats[bi]} had ${claim} value: ${B}`,DQ);
 const ok=`${cats[bi]} had ${best} ${unit}, ${most?"more":"fewer"} than any of the others.`;
 const ds=cats.map((c,i)=>i===bi?null:`${c} had ${v[i]} ${unit}.`).filter(Boolean);
 return mc(q,ok,ds,`The claim is about which category had ${claim} value, so the evidence has to compare ${cats[bi]} with the rest. ${cats[bi]} had ${best}, ${most?"the largest":"the smallest"} number in the table. The other choices are accurate but don't support the claim.`)}],
[3,()=>{const[intro,tr,ct,y1,y2,unit]=P(DD);const up=!/temperature/.test(unit);const tmp=/temperature/.test(unit),a1=tmp?R(28,36):R(40,80),c1=a1+(tmp?R(-2,2):R(-6,6)),ch=R(8,20)*(up?1:-1)/(/temperature/.test(unit)?4:1),a2=Math.round((a1+ch)*10)/10,c2=c1+R(-1,1);
 const q=box(`${intro}${tbl(["",y1,y2],[[tr,a1,a2],[ct,c1,c2]])}Values show ${unit}. Which choice most effectively uses data from the table to support the claim?`,"");
 const ok=`The ${unit} for ${tr.split(" (")[0]} changed from ${a1} to ${a2}, while the value for ${ct.split(" (")[0]} stayed about the same.`;
 return mc(q,ok,[`The ${unit} for ${ct.split(" (")[0]} was ${c2} in ${y2}.`,`Both groups had values above ${Math.min(a1,c1)-5} in ${y1}.`,`The ${unit} for ${tr.split(" (")[0]} was ${a1} in ${y1}.`],
 `To show that the change caused a difference, compare how the group that got the change moved (${a1} to ${a2}) with the group that didn't (${c1} to ${c2}). Only the first choice makes that comparison.`)}]
];

window.VGEN={bnd,fss,trn,coeq};
})();
