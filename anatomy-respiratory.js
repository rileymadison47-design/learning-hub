'use strict';

anatomyUnits.push({ id: 'bio-respiratory', title: 'Respiratory System', lessons: [] });
const respiratoryIndex = anatomyUnits.length - 1;
function respiratoryLesson(theme, title, intro, lab, axis, max, states, chapters, exercise, questions, source) {
  anatomyReferences[theme] = [['OpenStax · Respiratory System', openStaxAnatomy + source]];
  anatomyLesson(respiratoryIndex, theme, title, intro, lab, axis, max, states, chapters, exercise,
    questions.map(([prompt, correct, a, b, c, explanation]) => [prompt, correct, [a,b,c], explanation]));
}
respiratoryLesson('airway-alveoli','Airways & Alveolar Anatomy','공기를 운반하는 구역과 blood에 gas를 교환하는 구역을 지도에서 구분해요.',
 'Airway에서 alveolus까지','',0,[
 ['Upper airway','Nasal cavity → pharynx → larynx를 거쳐 air가 trachea로 향해요.',[0]],
 ['Conducting zone','Trachea → bronchi → bronchioles → terminal bronchioles를 따라가요. 이 구역은 공기를 운반해요.',[1]],
 ['Respiratory zone','Respiratory bronchioles에서 alveolar ducts와 alveoli로 이어져요. Alveoli에 닿은 air와 capillary blood 사이에서 gas exchange가 일어나요.',[2]]
 ],[
 ['1. 입구와 air conditioning','Nasal cavity에서는 들어온 공기가 따뜻해지고 습해질 수 있어요. Mucus와 cilia는 먼지 등의 작은 입자가 아래쪽으로 이동하는 양을 줄이는 데 기여합니다.','Pharynx를 지난 공기는 larynx와 trachea 쪽으로 향해요. 음식을 삼킬 때에는 기도로 들어가는 것을 줄이는 여러 보호 작용이 함께 일어납니다.'],
 ['2. Conducting과 respiratory zones','Trachea는 좌우 main bronchi로 갈라지고, 더 작은 bronchi와 bronchioles가 여러 영역에 공기를 보내요. Terminal bronchioles까지는 대표적인 conducting zone이에요.','Respiratory bronchioles, alveolar ducts, alveoli는 respiratory zone에 속해요. Airway가 좁아진 위치와 실제 gas exchange 면적이 줄어든 위치는 서로 다를 수 있어요.'],
 ['3. Alveolar wall과 surfactant','얇은 type I alveolar cells는 짧은 diffusion 거리에 기여해요. Type II alveolar cells가 만드는 surfactant는 액체 표면의 surface tension을 낮춰 alveoli의 안정성을 돕습니다.','각 alveolus 바로 옆에는 pulmonary capillary가 있어요. Diffusion 거리를 짧게 만드는 구조와 alveolus가 열려 있도록 돕는 구조를 그림에서 나눠 표시해 보세요.'],
 ['4. 공기의 경로와 blood의 경로','Air는 bronchiole에서 alveolus 안으로, blood는 pulmonary vessels에서 capillaries로 와요. 두 흐름은 같은 공간을 지나지 않으며 gas가 얇은 경계를 건너 이동해요.','Capillary에 blood가 도달하지 않으면 alveolus가 잘 열려 있어도 그 위치에서 교환되는 gas는 줄 수 있어요. 다음 과에서 ventilation과 perfusion을 따로 비교합니다.']
 ],['공기와 blood의 이동','Trachea부터 alveolus까지 경로를 써 보고, 마지막에 gas가 건너는 두 공간을 표시하세요.','Trachea → bronchi → bronchioles → respiratory bronchioles와 alveolar ducts → alveoli. Gas는 alveolar air와 capillary blood 사이를 건너요.','Airway와 alveolar 구조를 각 기능에 연결한다.'],[
 ['Trachea 다음 큰 분기는?','Main bronchi','Alveoli','Lacteals','Pulmonary veins','좌우 main bronchi로 갈라져요.'],
 ['Conducting zone의 끝은?','Terminal bronchioles','Alveolar ducts','Alveoli','Capillary bed','Terminal bronchioles까지가 conducting zone이에요.'],
 ['Airway에서 cilia가 돕는 것은?','Mucus 이동','Blood pumping','Surfactant 합성','Hemoglobin 방출','Mucus를 움직여 입자 제거를 도와요.'],
 ['Surfactant를 분비하는 곳은?','Type II alveolar cells','Type I alveolar cells','Erythrocytes','Skeletal muscle','Type II cells가 만들어 분비해요.'],
 ['Surfactant의 효과는?','Surface tension 감소','Diffusion 거리의 의도적 증가','Blood와 air의 직접 혼합','Trachea에서 혈액 생성','Surface tension을 줄여요.'],
 ['Type I cells의 얇은 구조가 돕는 것은?','짧은 diffusion 거리','Mucus 이동만','Blood 압력 상승만','Airway의 뼈 생성','Gas 교환 경로가 짧아져요.'],
 ['Air가 alveolus에 도달하지만 capillary flow가 없으면?','그 위치의 gas exchange가 줄 수 있다.','Gas exchange가 반드시 커진다.','Air가 모두 blood로 들어간다.','Surfactant가 모두 사라진다.','교환에는 air와 blood가 모두 필요해요.'],
 ['Air와 blood가 만나는 관계는?','Gas가 얇은 경계를 건넌다.','둘이 동일한 lumen을 흐른다.','Blood가 trachea로 흐른다.','Gas가 어떤 경계도 건너지 않는다.','두 흐름은 서로 다른 공간에 있어요.']
 ],'22-1-organs-and-structures-of-the-respiratory-system');

respiratoryLesson('ventilation-volumes','Ventilation Mechanics & Lung Volumes','흉곽 부피와 압력의 관계를 이용해 공기 이동 방향을 예측해요.',
 '같은 minute ventilation, 다른 alveolar ventilation','Ventilation (L/min)',10,[
 ['Normal model','500 mL × 12 breaths/min은 6.0 L/min. Dead space 150 mL를 빼면 alveolar ventilation은 4.2 L/min이에요.',[['Minute',6],['Alveolar',4.2]]],
 ['Rapid shallow','300 mL × 20도 6.0 L/min이지만 alveolar ventilation은 3.0 L/min이에요.',[['Minute',6],['Alveolar',3]]],
 ['Slower deeper','750 mL × 8도 6.0 L/min이고 alveolar ventilation은 4.8 L/min이에요.',[['Minute',6],['Alveolar',4.8]]]
 ],[
 ['1. Inspiration의 압력 경로','Diaphragm이 수축해 내려가고 thoracic volume이 늘면 lungs가 팽창해요. 잠시 alveolar pressure가 atmospheric pressure보다 낮아지면 air가 들어옵니다.','같은 기체에서 부피가 커지면 압력이 낮아지는 관계를 떠올리세요. 공기가 실제로 움직이는 방향은 alveoli와 atmosphere 사이의 압력 차이로 판단해요.'],
 ['2. Expiration과 pleura','조용한 expiration에서는 diaphragm이 이완하고 lung의 elastic recoil이 부피를 줄여요. Alveolar pressure가 잠시 높아져 air가 밖으로 나갑니다.','Pleural layers는 흉벽 움직임이 lungs에 전달되도록 도와요. Intrapleural pressure와 alveolar pressure는 서로 다른 위치에서 측정하는 값입니다.'],
 ['3. Lung volumes','Tidal volume은 한 번의 조용한 호흡에 이동하는 양이에요. Vital capacity는 최대한 들이마신 뒤 내쉴 수 있는 양이며, residual volume은 최대한 내쉰 뒤 남는 양이에요.','일반적인 spirometry는 입을 통해 이동한 air를 기록해요. 밖으로 나오지 않는 residual volume까지 그 방법 하나로 직접 잴 수는 없어요.'],
 ['4. Dead space와 실효 환기','Minute ventilation은 tidal volume × breathing rate예요. Alveolar ventilation은 이 모형에서 (tidal volume − dead space) × breathing rate예요.','매 호흡 운반 구역에 남는 air의 양을 먼저 빼야 해요. 같은 minute ventilation에서도 빠르고 얕은 호흡에선 alveoli에 도달하는 양이 더 적을 수 있어요.']
 ],['같은 minute ventilation 비교','가상 모델에서 tidal volume 400 mL, rate 15, dead space 150 mL이면 두 ventilation은 얼마인가요?','Minute는 6.0 L/min, alveolar는 3.75 L/min이에요.','압력으로 air flow를 예측하고 두 ventilation을 계산한다.'],[
 ['Quiet inspiration에서 diaphragm은?','수축해 아래로 이동한다.','이완해 내려간다.','항상 제자리에 있다.','Alveolar wall로 이동한다.','수축하면 thoracic volume이 커져요.'],
 ['Air가 들어올 때 압력 관계는?','Alveolar pressure가 atmospheric pressure보다 낮다.','Alveolar pressure가 항상 더 높다.','두 값이 반드시 같아야 흐른다.','압력은 방향과 무관하다.','Air는 높은 압력에서 낮은 압력으로 이동해요.'],
 ['Quiet expiration에 기여하는 것은?','Elastic recoil','Erythrocyte synthesis','활동전위의 모든 종료','Surfactant의 완전한 제거','Lung이 원래 부피 쪽으로 돌아가요.'],
 ['한 번의 조용한 호흡량은?','Tidal volume','Vital capacity','Residual volume','Cardiac output','한 호흡에서 이동하는 양이에요.'],
 ['일반 spirometry로 직접 재기 어려운 값은?','Residual volume','Tidal volume','내쉰 air volume','Breathing rate','밖으로 나오지 않는 공기예요.'],
 ['500 mL와 12 breaths/min의 minute ventilation은?','6.0 L/min','4.2 L/min','0.6 L/min','12 L/min','6000 mL/min을 L/min으로 바꿔요.'],
 ['300 mL, 20 breaths/min, dead space 150 mL의 alveolar ventilation은?','3.0 L/min','6.0 L/min','4.8 L/min','0.3 L/min','(300−150)×20 = 3000 mL/min이에요.'],
 ['두 모델의 minute ventilation이 같아도 달라질 수 있는 것은?','Alveolar ventilation','mL와 L의 환산 관계','자료의 breathing rate 단위','식의 곱셈 규칙','호흡마다 dead space를 빼야 해요.']
 ],'22-3-the-process-of-breathing');

respiratoryLesson('gas-exchange','Gas Exchange & Partial Pressures','Alveoli와 pulmonary capillaries 사이의 pressure 차이로 gas 이동을 예측해요.',
 'Alveolar와 incoming blood의 PO₂','PO₂ (model mmHg)',120,[
 ['Baseline','Alveolar PO₂는 100, incoming blood는 40 mmHg예요.',[['Alveolar',100],['Blood in',40]]],
 ['Lower alveolar PO₂','Alveolar 65와 blood 40의 차이는 25 mmHg예요. 방향은 같지만 gradient가 작아요.',[['Alveolar',65],['Blood in',40]]],
 ['Smaller incoming gap','Alveolar 100과 incoming blood 75의 차이는 25 mmHg예요. 같은 차이가 다른 출발값에서 나왔어요.',[['Alveolar',100],['Blood in',75]]]
 ],[
 ['1. Partial pressure','혼합 기체 속에서 특정 gas가 기여하는 압력이 partial pressure예요. O₂와 CO₂의 pressure를 각기 비교해야 이동 방향을 판단할 수 있어요.','Alveolar PO₂가 incoming blood보다 높으면 O₂는 blood로 이동할 수 있어요. Incoming blood의 PCO₂가 alveolar air보다 높으면 CO₂는 alveoli 쪽으로 이동할 수 있어요.'],
 ['2. Gradient, area와 thickness','큰 pressure gradient는 다른 조건이 같을 때 diffusion을 도울 수 있어요. 넓은 area는 교환에 유리하고 두꺼운 barrier는 교환을 제한할 수 있습니다.','두 장면의 gradient가 같아도 surface area나 blood와 접촉하는 시간이 다르면 실제 교환량도 달라질 수 있어요.'],
 ['3. Ventilation과 perfusion','Ventilation은 alveoli로 air가 공급되는 과정이고 perfusion은 pulmonary capillaries로 blood가 공급되는 과정이에요. 둘이 같은 위치에서 만나야 효과적으로 교환해요.','Air가 잘 들어오는 구역이라도 blood가 거의 흐르지 않으면 국소 교환량은 작을 수 있어요. Blood flow가 괜찮아도 air가 거의 공급되지 않는 구역은 다른 문제가 생깁니다.'],
 ['4. Lungs에서 tissues로','Pulmonary exchange는 alveoli와 blood 사이의 교환이에요. Systemic capillaries에 도달하면 metabolism을 하는 tissue의 PO₂가 낮아 blood에서 tissue 쪽으로 O₂가 이동할 수 있어요.','높고 낮은 곳을 찾기 전에 위치와 gas 이름을 적으세요. 위치가 바뀌면 같은 gas도 이동 방향의 설명이 달라져요.']
 ],['같은 gradient 비교','Lower alveolar PO₂와 Smaller incoming gap의 차이를 각각 구한 뒤, 교환량도 같다고 단정할 수 있는지 설명하세요.','둘 다 25 mmHg예요. 면적, barrier thickness, blood flow 등이 같다는 근거가 더 필요해요.','Partial pressure로 gas 이동을 예측하고 교환량에 영향을 주는 요인을 구분한다.'],[
 ['어느 O₂ 이동 방향이 맞나요?','PO₂가 높은 쪽에서 낮은 쪽','PCO₂만 높은 방향으로','항상 blood에서 alveoli로','압력과 관계없이 일정','O₂의 gradient를 따로 찾아요.'],
 ['Baseline의 PO₂ 차이는?','60 mmHg','140 mmHg','25 mmHg','40 mmHg','100−40이에요.'],
 ['Lower alveolar PO₂에서 차이는?','25 mmHg','60 mmHg','105 mmHg','65 mmHg','65−40이에요.'],
 ['Barrier가 두꺼워지면 다른 조건이 같을 때?','Diffusion이 느려질 수 있다.','Diffusion이 항상 빨라진다.','Gradient의 부호가 반드시 바뀐다.','Gas마다 두께가 0이 된다.','더 긴 경로를 건너야 해요.'],
 ['Pulmonary capillary로 blood가 도달하는 과정은?','Perfusion','Ventilation','Glycolysis','Translation','Perfusion은 혈액 공급이에요.'],
 ['Alveoli에 air가 공급되는 과정은?','Ventilation','Perfusion','Hemostasis','Replication','Ventilation은 공기의 이동이에요.'],
 ['두 모델의 gradient가 같을 때 말할 수 있는 것은?','교환량 비교에는 다른 조건도 확인해야 한다.','모든 gas 교환이 반드시 같다.','두 시작 PO₂가 동일하다.','면적은 고려할 필요가 없다.','같은 gradient가 같은 조건 전체를 의미하지는 않아요.'],
 ['일반적으로 systemic capillary에서 O₂는?','Tissue 쪽으로 이동할 수 있다.','항상 alveolus 안으로 이동한다.','모두 CO₂로 즉시 변한다.','어느 조직에도 들어가지 않는다.','소비하는 조직 쪽의 PO₂가 낮을 수 있어요.']
 ],'22-4-gas-exchange');

respiratoryLesson('blood-gas-transport','Oxygen & Carbon Dioxide Transport','PO₂, hemoglobin saturation, oxygen content의 차이를 읽어요.',
 '같은 PO₂와 saturation, 다른 O₂ content','O₂ content (model mL/dL)',24,[
 ['Reference','같은 PO₂와 saturation을 가정해요. Reference의 content는 20, Lower hemoglobin은 12 mL/dL예요.',[['Reference',20],['Lower Hb',12]]],
 ['O₂ unloading','같은 시점에 tissue를 지난 뒤 모델 blood의 O₂ content는 15와 9예요.',[['Reference',15],['Lower Hb',9]]],
 ['Content delivered','들어온 양과 나간 양의 차이는 각각 5와 3 mL/dL이에요. 이 값은 blood 한 단위당 전달량이에요.',[['Reference',5],['Lower Hb',3]]]
 ],[
 ['1. Dissolved oxygen과 hemoglobin','Blood의 O₂ 대부분은 hemoglobin에 결합해 운반돼요. 혈액에 녹은 O₂는 PO₂와 관련되고, saturation은 hemoglobin의 결합 자리가 얼마나 채워졌는지를 나타내요.','같은 saturation이라도 hemoglobin 양이 더 적으면 결합된 O₂의 전체 양이 줄 수 있어요. Content와 saturation을 같은 개념으로 읽으면 이 관계를 놓칩니다.'],
 ['2. Tissue에서의 unloading','Tissue의 PO₂가 낮아지면 hemoglobin에서 O₂가 떨어져 조직으로 이동하는 방향이 유리해져요. 온도와 pH 같은 조건은 같은 PO₂에서 결합 성향에 영향을 줄 수 있어요.','활발한 tissue의 국소 환경이 달라질 수 있다는 점과 전신 혈액의 총 O₂ 양이 바뀌었다는 주장은 따로 평가하세요.'],
 ['3. CO₂ 운반의 세 가지 형태','CO₂는 일부가 녹고 일부가 proteins와 결합하며 많은 부분이 bicarbonate 형태로 운반돼요. Erythrocytes의 carbonic anhydrase가 CO₂와 water의 반응을 빠르게 돕습니다.','Lungs에서는 이 반응이 반대 방향으로 이어져 bicarbonate에 있던 일부 carbon이 CO₂로 나갈 수 있어요. CO₂는 혈액에서 alveoli로 이동한 뒤 숨으로 배출됩니다.'],
 ['4. Content와 flow를 함께 보기','들어온 혈액의 content에서 나간 혈액의 content를 빼면 blood 양당 전달을 비교할 수 있어요. 단위 시간당 전달을 추정하려면 해당 조직의 blood flow도 필요해요.','이 모형의 5와 3은 mL/dL이고 분당 전달량이 아니에요. 혈류가 같다는 조건을 분명히 해야 순위가 그대로 유지된다고 말할 수 있어요.']
 ],['공급을 두 가지로 비교','두 모델에서 blood 1 dL당 O₂ 전달량을 구하고, 분당 전달량을 비교할 때 더 필요한 값을 쓰세요.','5와 3 mL/dL이에요. Tissue의 blood flow가 필요해요.','O₂ saturation, content, delivery를 구분하고 CO₂ 운반 형태를 설명한다.'],[
 ['Blood에서 O₂의 주된 운반 방식은?','Hemoglobin에 결합','Bicarbonate만','항상 plasma에 용해','Platelet membrane에만 결합','대부분 hemoglobin에 결합해요.'],
 ['Saturation이 같지만 hemoglobin이 적으면?','O₂ content가 낮을 수 있다.','Content는 반드시 같다.','PO₂가 반드시 두 배다.','모든 O₂가 bicarbonate다.','결합 자리의 총수가 적을 수 있어요.'],
 ['Saturation이 가리키는 것은?','결합 자리 중 채워진 비율','혈액량 전체','분당 blood flow','Total CO₂ release','비율을 나타내는 값이에요.'],
 ['CO₂가 많이 운반되는 형태는?','Bicarbonate','Glycogen','ATP','Myelin','많은 CO₂가 bicarbonate 형태로 운반돼요.'],
 ['CO₂와 water의 반응을 빠르게 하는 enzyme은?','Carbonic anhydrase','Pepsin','Amylase','Ligase','Erythrocytes에서 이 반응을 도와요.'],
 ['O₂ content 20에서 15가 되었다면 부피당 전달은?','5 mL/dL','35 mL/dL','15 mL/dL','5 L/min','들어온 양에서 남은 양을 빼요.'],
 ['분당 tissue O₂ 전달을 구하려면 더 필요한 값은?','Tissue blood flow','단순한 막대 색','Lung의 이름','Hemoglobin의 철자','부피당 전달에 단위 시간당 혈액량을 곱해요.'],
 ['Lungs에서 CO₂의 일반적 이동은?','Blood에서 alveoli로','Alveoli에서 blood로만','Trachea에서 직접 liver로','Erythrocyte에서 방출되지 않음','Alveoli로 나온 CO₂는 숨으로 나가요.']
 ],'22-5-transport-of-gases');

respiratoryLesson('breathing-exercise','Breathing Control, Blood pH & Exercise','운동 전후 자료에서 ventilation과 CO₂ production이 함께 바뀌는 과정을 읽어요.',
 '운동과 회복 중 가상 ventilation','Ventilation (L/min)',32,[
 ['Rest','Minute ventilation 6, alveolar ventilation 4.2 L/min이에요. Model arterial PCO₂는 40 mmHg예요.',[['Minute',6],['Alveolar',4.2]]],
 ['Exercise','Minute ventilation 28, alveolar ventilation 24.4 L/min이에요. Model arterial PCO₂는 40 mmHg예요.',[['Minute',28],['Alveolar',24.4]]],
 ['Recovery','Minute ventilation 10, alveolar ventilation 7.9 L/min이에요. Model arterial PCO₂는 41 mmHg예요.',[['Minute',10],['Alveolar',7.9]]]
 ],[
 ['1. CO₂ production과 removal','운동 중 skeletal muscle의 metabolism이 달라지면 CO₂ production이 늘 수 있어요. Lungs에서 제거하는 양도 증가하면 arterial PCO₂가 크게 변하지 않을 수 있습니다.','그래프는 ventilation을 표시하며 CO₂ 값을 따로 적어 두었어요. PCO₂가 같아도 그 시간에 lungs가 배출한 CO₂ 양이 반드시 같지는 않아요.'],
 ['2. Chemoreceptors의 입력','Central chemoreceptors는 CO₂에 따른 cerebrospinal fluid의 pH 변화에 반응해요. Peripheral chemoreceptors는 arterial O₂, CO₂, pH의 변화에 반응할 수 있어요.','Brainstem의 respiratory centers는 respiratory muscles의 활동을 조절해요. 운동 때에는 움직임과 관련한 neural input도 함께 작용할 수 있어요.'],
 ['3. Blood pH와 feedback','다른 조건이 같다면 PCO₂가 오를 때 pH가 낮아지는 방향으로 평형이 바뀔 수 있어요. Ventilation이 늘어 CO₂ 제거가 증가하면 최초 편차를 줄일 수 있어요.','운동 중 pH가 달라지는 원인은 CO₂ 외에도 있어요. pH를 직접 재지 않은 자료에서 그 값이 정확히 얼마인지 추정하지 마세요.'],
 ['4. Cardiovascular System과 함께 읽기','Blood flow는 tissues에서 CO₂를 가져오고 lungs에서 O₂를 전달하는 데 관여해요. Ventilation 자료만으로 cardiac output을 구할 수는 없어요.','같은 시간축에 heart rate, stroke volume, ventilation과 arterial PCO₂를 놓고 어떤 변화가 함께 일어나는지 비교하세요. 회복 속도를 비교하려면 운동 강도와 채집 시점을 맞춰야 해요.']
 ],['같은 PCO₂에서도 달라지는 것','Rest와 Exercise에서 PCO₂는 같은데 ventilation은 달라요. CO₂ production과 removal의 관계로 가능한 설명을 하나 쓰세요.','운동 중 production과 removal이 함께 증가하면 PCO₂는 거의 일정할 수 있어요.','Ventilation, PCO₂, blood pH와 순환의 상호작용을 해석한다.'],[
 ['운동 중 PCO₂가 일정하며 ventilation은 커졌어요. 가능한 설명은?','CO₂ production과 removal이 함께 커졌다.','CO₂ production은 반드시 0이다.','Ventilation은 자료에서 줄었다.','CO₂는 lungs에서 제거되지 않는다.','두 흐름이 함께 커져 농도가 유지될 수 있어요.'],
 ['Central chemoreceptors가 반응하는 대표 신호는?','CO₂ 변화와 연결된 cerebrospinal fluid pH','Blood glucose만','Tidal volume의 숫자만','혈액량 전체','CO₂가 pH 변화와 연결돼요.'],
 ['CO₂가 늘고 다른 조건이 같으면 pH는?','내려가는 방향','반드시 올라간다.','언제나 정확히 일정','항상 7이 된다.','Hydrogen ion이 증가할 수 있어요.'],
 ['운동 중 ventilation 증가에 영향을 줄 수 있는 것은?','Neural input과 feedback','오직 thyroid 구조','오직 lung의 색','모든 receptor가 꺼지는 일','여러 입력이 함께 호흡을 조절해요.'],
 ['Exercise에서 alveolar ventilation의 모델 값은?','24.4 L/min','28 L/min','4.2 L/min','7.9 L/min','Alveolar 막대를 읽어요.'],
 ['Recovery alveolar ventilation은 Rest보다 얼마나 높은가요?','3.7 L/min','7.9 L/min','1.0 L/min','17.6 L/min','7.9에서 4.2를 빼요.'],
 ['Cardiac output 계산에 필요한 값은?','Heart rate와 stroke volume','PCO₂와 pH만','Tidal volume과 dead space만','Surfactant와 oxygen만','두 심장 변수를 곱해요.'],
 ['두 운동 후 recovery를 비교하려면?','운동 강도와 측정 시점을 맞춘다.','두 실험의 단위를 다르게 한다.','pH를 재지 않고 확정한다.','어떤 조건도 기록하지 않는다.','비교 조건을 맞춰야 결과를 해석할 수 있어요.']
 ],'22-3-the-process-of-breathing');

foundationCheckpoints['breathing-exercise'] = {
 prompt: '가상 참가자의 Rest는 500 mL × 12 breaths/min, Exercise는 900 mL × 22예요. Dead space는 두 조건 모두 150 mL이고 arterial PCO₂는 두 시점 모두 40 mmHg예요. Alveolar ventilation을 각각 구하고, PCO₂가 같아도 CO₂ 배출량이 다를 수 있는 이유를 쓰세요. Tissue O₂ delivery를 비교하려면 어떤 순환 자료가 필요한가요?',
 solution: 'Rest는 (500−150)×12 = 4.2 L/min, Exercise는 (900−150)×22 = 16.5 L/min입니다. CO₂ production과 removal이 함께 늘면 PCO₂가 비슷할 수 있어요. 조직에 공급되는 O₂를 평가하려면 해당 조직의 blood flow와 들어오는 blood의 O₂ content가 필요해요. 실제로 조직이 가져간 양을 계산하려면 나가는 blood의 content도 확인해요.',
 rubric: '4점 · 두 값 각 1점, CO₂ production과 removal의 관계 1점, 순환 자료 1점.'
};

function drawRespiratoryDiagram([stage], ctx, text, line, dot) {
  const ink = '#193c48';
  ctx.fillStyle = '#edf7f7';
  ctx.fillRect(0, 0, 430, 280);
  text('Airways and alveolar exchange', 22, 30, ink, 19);
  const paths = [
    [[85,70],[130,70],[155,110],[205,110]],
    [[205,110],[235,135],[272,135],[297,155]],
    [[297,155],[330,168],[351,188]]
  ];
  paths.forEach((path, i) => line(path, stage === i ? '#743e85' : '#84aaaa',stage === i ? 7 : 4));
  text('Nasal cavity',24,60,ink,14);
  text('Trachea',146,97,ink,14);
  text('Bronchioles',220,122,ink,14);
  text('Alveoli',339,145,ink,14);
  [[351,188],[374,177],[375,203]].forEach(([x,y])=>dot(x,y,13,stage===2?'#863f85':'#89babb'));
  line([[286,228],[355,229],[395,212]],'#b04360',4);
  text('Pulmonary capillary',228,253,'#9a3452',15);
  if(stage===2) text('O₂ ↓   CO₂ ↑',309,221,ink,12);
}
