'use strict';

anatomyUnits.push({ id: 'bio-urinary', title: 'Urinary System', lessons: [] });
const urinaryIndex = anatomyUnits.length - 1;
function urinaryLesson(theme, title, intro, lab, axis, max, states, chapters, exercise, questions, source) {
  anatomyReferences[theme] = [['OpenStax · The Urinary System', openStaxAnatomy + source]];
  anatomyLesson(urinaryIndex, theme, title, intro, lab, axis, max, states, chapters, exercise,
    questions.map(([q, answer, a, b, c, reason]) => [q, answer, [a, b, c], reason]));
}

urinaryLesson('kidney-nephron','Kidney & Nephron Anatomy','Blood가 kidney를 지나는 길과 filtrate가 urine이 되는 길을 따로 그려요.','Nephron의 두 경로','',0,[
 ['Renal corpuscle','Afferent arteriole에서 glomerulus로 blood가 들어와요. 일부 plasma fluid가 capsular space로 이동해요.',[0]],
 ['Tubule','Filtrate는 proximal tubule, nephron loop, distal tubule을 지나고 blood는 별도의 capillaries를 지나요.',[1]],
 ['Urine outflow','Collecting duct에서 나온 urine은 renal pelvis 쪽에 모인 뒤 ureter를 통해 bladder로 이동해요.',[2]]
 ],[
 ['1. Kidney에서 urethra까지','Kidney가 urine을 만들면 ureter가 bladder로 운반해요. Bladder는 urine을 저장하고 urethra가 몸 밖으로 나가는 통로가 됩니다.','Renal artery와 renal vein은 blood를 운반해요. Ureter는 urine을 운반하므로 kidney를 나가는 구조라는 공통점만으로 둘을 같은 경로로 보지 않아요.'],
 ['2. Cortex, medulla와 renal corpuscle','Cortex는 kidney의 바깥 영역, medulla는 안쪽 영역이에요. Renal corpuscle은 cortex에 있고 glomerulus와 glomerular capsule을 포함해요.','Glomerulus는 capillary 모임이고, capsular space는 일부 plasma fluid가 들어가는 곳이에요. Blood가 있는 쪽과 filtrate가 생기는 쪽을 표시하세요.'],
 ['3. Tubule 순서','Filtrate는 proximal tubule → nephron loop → distal tubule을 지나 collecting duct로 이어져요. Nephron loop의 일부는 medulla 안으로 내려갔다 올라옵니다.','Collecting ducts에서 나온 urine은 calyces와 renal pelvis를 거쳐 ureter로 향해요. Tubular fluid는 이동하는 동안 조성이 계속 바뀔 수 있어요.'],
 ['4. 두 경로가 다시 가까워지는 곳','Glomerulus에서 나온 blood는 efferent arteriole을 지나 peritubular capillaries 또는 vasa recta로 이어질 수 있어요. 이 혈관들은 tubule 주변의 교환에 관여합니다.','두 흐름이 서로 다른 통로에 있어도 물질이 경계를 건널 수 있어요. 방향이 lumen에서 blood 쪽인지, blood에서 lumen 쪽인지가 다음 레슨의 핵심이에요.']
 ],['두 색으로 그리기','Glomerulus에서 capsular space로 가는 경로를 그린 후 blood가 glomerulus를 나갈 때 지나는 혈관을 표시하세요.','Filtrate는 capsular space로, blood는 efferent arteriole로 나가요. 두 경로는 서로 달라요.','Kidney와 nephron의 구조를 찾고 blood와 filtrate를 각각 추적한다.'],[
 ['Kidney에서 bladder로 urine을 보내는 것은?','Ureter','Urethra','Renal vein','Afferent arteriole','Ureter와 urethra는 출발점이 달라요.'],
 ['Renal corpuscle의 두 구조는?','Glomerulus와 glomerular capsule','Bladder와 urethra','Vena cava와 aorta','Medulla와 ureter','Capsule이 capillary tuft를 둘러싸요.'],
 ['Capsular space로 들어간 fluid는?','Filtrate','Blood 전체','Lymph','Bile','Filtration으로 나온 fluid예요.'],
 ['Glomerulus에서 blood가 나가는 혈관은?','Efferent arteriole','Afferent arteriole','Ureter','Distal tubule','Efferent가 glomerulus의 출구예요.'],
 ['Proximal tubule 뒤에는?','Nephron loop','Bladder','Ureter','Renal artery','Tubule 경로를 순서대로 읽어요.'],
 ['Distal tubule을 지난 fluid는 어디로 이어지나요?','Collecting duct','Afferent arteriole','Hepatic vein','Glomerulus로 바로 돌아감','Collecting duct는 여러 nephron에서 fluid를 받아요.'],
 ['Renal corpuscles가 있는 주된 영역은?','Cortex','Bladder wall','Urethra','오직 깊은 medulla','Corpuscles는 cortex에 있어요.'],
 ['어떤 구조가 tubule 주변에서 교환하는 blood를 운반하나요?','Peritubular capillaries','Ureter','Capsular space','Collecting duct','Blood와 tubular fluid가 가까워지는 곳이에요.']
 ],'25-4-microscopic-anatomy-of-the-kidney');

urinaryLesson('nephron-transport','Filtration, Reabsorption & Secretion','이동 방향과 물질 수지를 이용해 최종 urine에 남는 양을 계산해요.','가상 solute의 물질 수지','Solute (model units per interval)',100,[
 ['Filtered only','Filtered 60, Excreted 60이에요. 이 장면에서는 다른 이동이 없어요.',[['Filtered',60],['Excreted',60]]],
 ['Reabsorption','60 중 45가 blood 쪽으로 돌아가 Excreted는 15예요.',[['Filtered',60],['Excreted',15]]],
 ['Secretion added','같은 filtration 60과 reabsorption 45에 secretion 20이 더해져 Excreted는 35예요.',[['Filtered',60],['Excreted',35]]]
 ],[
 ['1. Filtration의 출발점','Glomerular capillary pressure는 plasma에서 capsular space 방향으로 fluid를 보내는 데 기여해요. Filtration barrier는 cells와 대부분의 큰 plasma proteins가 통과하는 것을 제한해요.','물과 여러 작은 solutes는 filtrate에 포함될 수 있어요. 어떤 물질이 처음에 여과됐다는 사실은 그 물질이 최종 urine에 남았다는 뜻과 달라요.'],
 ['2. Reabsorption은 blood 쪽으로','Reabsorption에서는 tubular lumen의 물질이 epithelium을 지나 blood 쪽으로 돌아가요. Proximal tubule은 water, sodium과 유용한 solutes의 상당 부분을 회수합니다.','Transporter가 처리할 수 있는 양에는 한계가 있어요. 그래프를 읽을 때 filtrate에 들어온 양과 실제로 회수한 양을 따로 기록하세요.'],
 ['3. Secretion은 lumen 쪽으로','Secretion에서는 일부 solute가 blood 쪽에서 tubular lumen 쪽으로 옮겨져요. Potassium이나 hydrogen ions의 조절에 이 과정이 관여할 수 있어요.','Filtration과 secretion은 둘 다 tubular fluid에 물질을 더하지만, 하나는 glomerulus에서 시작하고 다른 하나는 tubule을 따라 일어날 수 있어요.'],
 ['4. Excretion의 계산','같은 시간 간격과 같은 단위에서 excreted amount = filtered amount − reabsorbed amount + secreted amount예요. Amount와 concentration을 섞으면 식의 단위가 맞지 않아요.','최종 35만으로 filtration, reabsorption, secretion을 하나씩 확정할 수는 없어요. 흐름 중 두 개 이상을 독립적으로 관찰해야 원인을 좁힐 수 있어요.']
 ],['같은 최종량, 다른 경로','Filtered 60, Reabsorbed 45, Secreted 20인 모델과 Filtered 60, Reabsorbed 25, Secreted 0인 모델의 excreted amount를 비교하세요.','둘 다 35예요. 최종 urine 양이 같아도 막을 가로지른 경로는 다를 수 있어요.','세 이동 방향을 구분하고 solute의 excretion을 계산한다.'],[
 ['Filtration의 방향은?','Glomerular blood → capsular space','Tubular lumen → blood만','Urine → bladder에서 kidney로','Vein → urethra','Glomerular barrier를 지나 capsular space로 이동해요.'],
 ['Reabsorption의 방향은?','Tubular lumen → blood 쪽','Blood → tubular lumen만','Bladder → renal pelvis','Glomerulus → ureter 직접','여과 후 물질을 blood로 회수해요.'],
 ['Secretion의 방향은?','Blood 쪽 → tubular lumen','Tubular lumen → blood만','Lumen → glomerulus만','Urethra → bladder','Tubule을 따라 lumen에 물질을 더해요.'],
 ['Barrier가 정상적으로 통과를 제한하는 것은?','Blood cells와 대부분의 큰 plasma proteins','Water 전부','Sodium 전부','작은 solute 전부','크기와 barrier 특성이 통과에 영향을 줘요.'],
 ['60을 여과하고 45를 회수하면 excreted amount는?','15','45','60','105','60−45예요.'],
 ['앞 조건에 secretion 20이 추가되면?','35','−5','20','125','60−45+20이에요.'],
 ['이 계산에서 함께 쓸 수 있는 값은?','같은 시간당 같은 단위의 amount','농도와 volume을 그대로 더한 값','서로 다른 길이의 측정 구간','Solute 이름만','같은 기준으로 단위를 정리해야 해요.'],
 ['같은 최종 excretion을 보고 확정하기 어려운 것은?','각 transport 단계의 개별 양','최종 관찰값이 같은지','Graph의 단위','35가 15보다 큰지','서로 다른 수지가 같은 결과를 만들 수 있어요.']
 ],'25-6-tubular-reabsorption');

urinaryLesson('water-balance-adh','Water Balance, ADH & Aldosterone','Water permeability를 조절하는 ADH와 sodium transport에 작용하는 aldosterone을 구분해요.','같은 유입에서 water 회수 비교','Water (model mL per interval)',100,[
 ['Lower ADH','Collecting duct로 80 mL가 들어오고 urine으로 65 mL가 나와요.',[['Water in',80],['Urine water',65]]],
 ['Higher ADH','같은 80 mL 중 urine으로 25 mL가 나와요. 이 모형에서 55 mL를 회수했어요.',[['Water in',80],['Urine water',25]]],
 ['Gradient weakened','ADH가 높아도 medullary gradient가 약한 가상 조건에서는 urine water가 50 mL예요.',[['Water in',80],['Urine water',50]]]
 ],[
 ['1. ADH의 출발점과 표적','ADH는 hypothalamus에서 합성되고 posterior pituitary에서 혈액으로 방출돼요. Body fluid가 더 농축되는 상황이나 혈액량이 감소하는 상황은 그 분비 조절에 영향을 줍니다.','Collecting duct의 일부 cells에서 ADH는 apical membrane의 aquaporins를 늘려 water permeability를 높일 수 있어요. Water의 실제 net movement에는 osmotic gradient가 필요해요.'],
 ['2. Nephron loop와 medullary gradient','Descending limb의 일부 구간은 water가 비교적 쉽게 이동해요. Thick ascending limb에서는 salts의 이동이 일어나고 water는 잘 통과하지 못해요.','부분마다 서로 다른 투과성이 medulla의 농도 차이 형성에 기여해요. Collecting duct에서 water가 돌아가는 과정을 설명할 때 permeability와 gradient를 각각 확인하세요.'],
 ['3. Aldosterone과 ion transport','Adrenal cortex의 aldosterone은 distal nephron에서 sodium reabsorption과 potassium secretion을 높일 수 있어요. 이 효과는 aquaporins로 water permeability가 바뀌는 경우와 구분해요.','Renin–angiotensin–aldosterone system은 circulation 상태에 반응할 수 있는 조절 경로예요. Water의 이동은 sodium transport 외에도 water permeability와 여러 조건에 영향을 받아요.'],
 ['4. 같은 유입, 다른 유출','모형에서는 duct로 들어온 water를 80 mL로 고정했어요. 들어온 양에서 urine water를 빼면 그 구간에서 회수한 양을 비교할 수 있어요.','Urine volume이 줄었다는 사실만으로 특정 hormone의 농도나 urine의 정확한 solute concentration을 알 수는 없어요. 원인을 구분하려면 solute나 hormone 측정이 별도로 필요해요.']
 ],['Permeability와 gradient 비교','Higher ADH와 Gradient weakened에서 회수한 물을 각각 계산하고, ADH가 같은데 결과가 달라질 수 있는 이유를 적으세요.','각각 55와 30 mL예요. Water permeability가 높더라도 이동을 이끄는 gradient가 약하면 water 회수가 줄 수 있어요.','ADH와 aldosterone의 표적 효과를 구분하고 water 수지를 계산한다.'],[
 ['ADH가 만들어지는 곳은?','Hypothalamus','Posterior pituitary에서만 합성','Adrenal cortex','Glomerulus','Posterior pituitary는 방출에 관여해요.'],
 ['ADH가 collecting duct에서 늘릴 수 있는 것은?','Water permeability','Glomerular blood cells의 통과','Urethra 길이','Fibrin 양','Aquaporins가 water 이동 경로를 제공해요.'],
 ['Higher ADH의 회수량은?','55 mL','25 mL','80 mL','105 mL','80−25예요.'],
 ['Gradient weakened의 회수량은?','30 mL','50 mL','80 mL','55 mL','80−50이에요.'],
 ['Water가 잘 통과해도 net reabsorption이 작을 수 있는 이유는?','Osmotic gradient가 약하다.','Water가 solute로 바뀐다.','혈액 방향이 언제나 뒤집힌다.','Aquaporin이 sodium을 pump한다.','Permeability와 이동을 이끄는 힘은 달라요.'],
 ['Aldosterone의 대표 효과는?','Sodium reabsorption 증가','Aquaporin 삽입만이 유일한 효과','모든 filtration의 정지','Ureter에서 혈액 생성','Distal nephron의 ion transport가 변할 수 있어요.'],
 ['Thick ascending limb의 특징은?','Salts를 이동시키고 water는 잘 통과하지 못한다.','Water만 자유롭게 통과한다.','Urine을 bladder에 저장한다.','모든 용질 이동이 없다.','구간별 투과성 차이가 중요해요.'],
 ['Urine volume만으로 확정하기 어려운 것은?','특정 hormone 농도','측정한 volume 값','80이 50보다 큰지','유출 volume의 단위','여러 경로가 같은 urine volume을 만들 수 있어요.']
 ],'25-8-endocrine-regulation-of-kidney-function');

urinaryLesson('renal-acid-base','Electrolytes, Acid–Base Balance & Integration','Kidney와 lungs가 pH에 기여하는 서로 다른 경로를 자료로 비교해요.','가상 acid–base 반응의 시간 경과','Response (% of own reference)',180,[
 ['Baseline','Ventilation과 Renal acid excretion은 각각 자기 기준 100%예요.',[['Ventilation',100],['Renal output',100]]],
 ['Early','가상 자극 뒤 Ventilation은 145%, Renal output은 102%예요.',[['Ventilation',145],['Renal output',102]]],
 ['Later','Ventilation은 130%, Renal output은 150%예요. 두 값 모두 자기 기준보다 높아요.',[['Ventilation',130],['Renal output',150]]]
 ],[
 ['1. Electrolytes와 선택적 회수','Sodium과 potassium은 물의 분포와 전기적 신호 등 여러 기능에 관여해요. Kidney는 여러 구간에서 ion을 회수하거나 lumen으로 분비해 balance에 기여합니다.','Urine 농도와 같은 시간에 배출된 전체 양은 다른 정보예요. 농도가 같아도 두 배의 urine volume이 나오면 배출된 물질의 양은 두 배일 수 있어요.'],
 ['2. Lungs의 조절 경로','Lungs는 CO₂를 내보내요. 다른 조건이 일정하면 CO₂가 줄 때 pH가 오르는 쪽으로 평형이 이동할 수 있어요.','Respiratory changes는 빠르게 나타날 수 있지만 pH의 모든 변화가 ventilation에서 시작하는 것은 아니에요. CO₂와 bicarbonate 자료를 따로 봐야 경로를 비교할 수 있어요.'],
 ['3. Kidneys의 조절 경로','Kidneys는 여과된 bicarbonate를 회수하고, urine으로 acid를 순배출하면서 혈액의 bicarbonate 유지에 기여할 수 있어요. Tubular cells의 hydrogen ion secretion이 이 과정의 일부입니다.','Lung도 kidney도 결과적으로 pH에 영향을 주지만 직접 옮기는 물질이 달라요. Lungs의 CO₂ 배출과 kidneys의 hydrogen ion·bicarbonate 관련 이동을 다른 화살표로 그려요.'],
 ['4. 통합 자료의 한계','초기에는 Ventilation이 크게 변하고 뒤에는 Renal output이 더 크게 바뀌는 가상 예예요. 어느 쪽이 더 큰 수치인지 비교할 때 각각 자기 기준에 대해 정규화됐음을 확인하세요.','pH, PCO₂, bicarbonate를 함께 측정한 자료를 보면 변화 방향을 더 잘 파악할 수 있어요. 한 지표만으로 원래 문제가 시작된 위치를 확정할 수는 없어요.']
 ],['시간 순서와 신호 종류','Early와 Later에서 Ventilation과 Renal output을 비교하세요. 두 경로가 직접 바꾸는 물질을 쓰세요.','Ventilation은 Early에서 145%, Renal output은 Later에서 150%예요. Lungs는 CO₂ 제거를, kidney는 acid 배출과 bicarbonate 유지에 기여해요.','Kidney와 lungs가 acid–base balance에 기여하는 방식을 자료로 설명한다.'],[
 ['Lungs가 직접 배출하는 물질로 pH에 관련된 것은?','CO₂','혈액의 bicarbonate 자체','Erythrocytes','Aldosterone','CO₂ 배출 속도가 달라질 수 있어요.'],
 ['Kidneys가 혈액에서 회수하는 데 관여하는 것은?','여과된 bicarbonate','Alveolar air','모든 platelets','Lung surfactant','Bicarbonate 회수는 acid–base balance에 중요해요.'],
 ['다른 조건이 같을 때 CO₂가 줄면 pH는?','오르는 방향','반드시 내려간다.','언제나 변화 없음','농도 단위가 사라진다.','CO₂와 hydrogen ion 사이의 평형이 바뀔 수 있어요.'],
 ['Early의 Renal output 값은?','102%','145%','150%','130%','Renal output 막대를 따로 읽어요.'],
 ['Later와 Baseline의 Renal output 차이는?','50 percentage points','150 percentage points','30 percentage points','2 percentage points','150−100이에요.'],
 ['같은 농도에서 urine volume이 두 배면 배출량은?','두 배','절반','항상 0','항상 같다.','Concentration × volume으로 구해요.'],
 ['두 막대의 퍼센트를 비교할 때 기억할 점은?','각 신호는 자기 기준값을 분모로 쓴다.','두 신호는 같은 물질이다.','절대량 차이를 퍼센트에서 바로 구할 수 있다.','모든 시점의 baseline은 0이다.','Percent scale은 각 지표의 상대 변화예요.'],
 ['pH 변화 기전을 더 잘 구분하려면?','pH, PCO₂, bicarbonate의 시간 자료','막대 색만','한 시점의 urine volume만','참가자의 이름만','각 경로와 연결된 지표를 함께 봐요.']
 ],'26-4-acid-base-balance');

foundationCheckpoints['renal-acid-base'] = {
 prompt: '가상 모델 A는 소량의 solute를 50 units 여과하고 20 units를 회수하며 secretion은 0이에요. 모델 B는 70 units를 여과하고 40 units를 회수하며 secretion은 0이에요. 두 excretion을 계산하고, 최종량만으로 어떤 차이를 알아낼 수 없는지 쓰세요. 두 모델의 collecting duct에 water가 80 mL씩 들어오고 urine water가 60, 30 mL라면 각 회수량도 계산하세요.',
 solution: 'Excretion은 A 50−20 = 30, B 70−40 = 30이에요. 최종량만으로 filtration과 reabsorption이 각각 다른 것을 구분할 수 없어요. Water 회수량은 80−60 = 20 mL와 80−30 = 50 mL예요. Solute 수지와 water 수지는 따로 계산해요.',
 rubric: '5점 · 두 solute 수지 각 1점, 자료 한계 1점, 두 water 수지 각 1점.'
};

function drawUrinaryDiagram([stage],ctx,text,line,dot) {
  const ink='#193c48';
  ctx.fillStyle='#eff8f7';
  ctx.fillRect(0,0,430,280);
  text('Blood and filtrate in the nephron',20,28,ink,18);
  line([[24,84],[94,84],[144,58],[250,58],[382,77]],stage===0?'#a74260':'#d796a7',stage===0?6:3);
  dot(94,84,17,'#a74260');
  text('Glomerulus',44,54,ink,14);
  text('Blood out',307,59,ink,14);
  line([[94,106],[145,135],[198,135],[217,221],[242,221],[264,123],[328,123],[345,161]],stage===1?'#347d70':'#88b5aa',stage===1?7:4);
  line([[345,161],[345,242]],stage===2?'#347d70':'#88b5aa',stage===2?7:4);
  text('Proximal tubule',92,161,ink,13);
  text('Nephron loop',184,244,ink,13);
  text('Distal tubule',268,107,ink,13);
  text('Collecting duct',282,265,ink,13);
  text(['Filtration ↓','Filtrate follows the tubule','Urine out ↓'][stage],22,218,'#5d3979',14);
}
