'use strict';

Object.assign(anatomyReferences, {
  'blood-glucose-feedback': [anatomyReferences['feedback-loops'][0]],
  'carbon-dioxide-feedback': [['OpenStax · The Process of Breathing', openStaxAnatomy + '22-3-the-process-of-breathing']]
});

anatomyLesson(3, 'blood-glucose-feedback', 'Blood Glucose & Negative Feedback',
  '식후와 식사 사이에 pancreas, liver, skeletal muscle이 맡는 역할을 비교해요.',
  '식후 relative blood glucose와 insulin signal', 'Relative level (% of own baseline)', 200, [
    ['Before meal', '가상 모델에서 Glucose와 Insulin은 각자의 출발값 100%예요. 막대는 서로 다른 물질을 각자의 기준으로 환산한 값입니다.', [['Glucose', 100], ['Insulin', 100]]],
    ['Early after meal', 'Glucose는 145%, Insulin은 175%로 올라갔어요. Glucose가 몸에 들어오는 속도와 사용하는 속도가 함께 바뀔 수 있어요.', [['Glucose', 145], ['Insulin', 175]]],
    ['Later after meal', 'Glucose는 108%, Insulin은 120%예요. 두 값 모두 초기 식후 장면보다 낮고 각자의 출발값에 가까워졌어요.', [['Glucose', 108], ['Insulin', 120]]]
  ], [
    ['1. 식후 · Pancreatic beta cells와 insulin', 'Digestion과 absorption을 거쳐 glucose가 혈액에 들어오면 blood glucose가 오를 수 있어요. Pancreatic islets의 beta cells가 반응해 insulin secretion을 늘릴 수 있습니다.', 'Insulin은 skeletal muscle과 adipose tissue의 glucose uptake를 높이고, liver와 skeletal muscle이 glucose를 glycogen 형태로 저장하도록 도와요. Liver에서는 혈액으로 glucose를 내보내는 경로도 억제될 수 있어요.'],
    ['2. 식사 사이 · Alpha cells와 glucagon', 'Blood glucose가 낮아지는 조건에서는 pancreatic alpha cells의 glucagon이 liver에 작용할 수 있어요. Liver는 glycogen을 분해하는 glycogenolysis와 새 glucose를 만드는 gluconeogenesis를 통해 혈액으로 glucose를 공급할 수 있습니다.', 'Skeletal muscle의 glycogen은 근육의 에너지 생산에 쓰일 수 있어요. 근육에 glycogen이 있다는 사실과 liver처럼 자유 glucose를 혈액으로 공급한다는 주장은 구별해야 해요.'],
    ['3. Feedback loop를 화살표로 연결하기', '식후 경로를 blood glucose 상승 → insulin 증가 → uptake와 storage 증가 → blood glucose 감소 방향으로 써 보세요. 마지막 반응이 처음 편차를 줄이므로 negative feedback이에요.', '식사 사이에는 blood glucose 감소 → glucagon 작용 증가 → liver의 glucose 공급 증가 → blood glucose 상승 방향으로 이어질 수 있어요. 두 사례에서 hormone의 방향은 다르지만 처음 편차를 줄인다는 공통점이 있습니다.'],
    ['4. 그래프에서 관찰과 원인 구분하기', '두 물질을 각자의 출발값에 맞추면 시간에 따른 변화 비율을 비교할 수 있어요. Insulin 막대 175%와 Glucose 막대 145%를 보고 실제 농도의 크기를 비교할 수는 없어요.', 'Glucose가 회복하는 이유를 조사하려면 food absorption, tissue uptake, liver의 release 같은 경로를 따로 살펴야 해요. 같은 시점에 두 수치가 바뀐 관찰만으로 한 경로가 전체 변화를 일으켰다고 정할 수는 없어요.']
  ], ['Feedback 방향 두 가지 쓰기', '식후 glucose가 높은 경우와 식사 사이 glucose가 낮아지는 경우를 나눠 hormone, 표적 조직, glucose 변화 방향을 써 보세요.', '식후에는 insulin이 uptake와 storage를 높여 glucose를 낮추는 쪽으로 작용해요. 식사 사이에는 glucagon이 liver의 glucose 공급을 늘려 glucose를 높이는 쪽으로 작용해요.', 'Insulin과 glucagon을 표적 조직과 연결하고 처음 편차가 줄어드는 이유를 설명한다.'], [
    ['식후 blood glucose 상승에 반응해 insulin을 분비하는 cell은?', 'Pancreatic beta cell', ['Pancreatic alpha cell', 'Skeletal muscle cell', 'Alveolar cell'], 'Beta cells가 insulin을 분비해요.'],
    ['Insulin의 작용으로 나타날 수 있는 것은?', 'Skeletal muscle의 glucose uptake 증가', ['Skeletal muscle의 glucose uptake 즉시 정지', 'Liver의 glucose 공급 증가만', 'Glucose가 항상 더 높은 농도로 유지됨'], 'Insulin은 skeletal muscle의 glucose uptake를 도울 수 있어요.'],
    ['식사 사이 glucagon의 주요 표적 가운데 하나는?', 'Liver', ['Alveolus', 'Lens', 'Hair shaft'], 'Liver는 glucagon 신호에 반응해 glucose를 공급할 수 있어요.'],
    ['Glycogenolysis는 무엇인가요?', 'Glycogen을 분해하는 과정', ['새 glycogen을 만드는 과정', 'Protein을 번역하는 과정', 'Oxygen을 저장하는 과정'], 'Glycogen에서 glucose 단위를 꺼내 쓸 수 있게 하는 경로예요.'],
    ['식후 insulin 반응이 negative feedback인 이유는?', '일어난 glucose 상승을 줄이는 방향으로 작용한다.', ['Glucose의 최초 상승을 계속 키운다.', 'Hormone이 없을 때만 작동한다.', '어떤 조건에서도 두 물질이 동시에 증가한다.'], '반응이 최초 편차를 줄여요.'],
    ['Later after meal에서 glucose는 어떻게 변했나요?', '145%에서 108%로 내려갔다.', ['108%에서 145%로 올랐다.', '출발값 100%보다 낮아졌다.', '175%를 유지했다.'], '같은 물질의 앞뒤 막대를 비교해요.'],
    ['Insulin 175%와 Glucose 145%가 보여 주는 것은?', 'Insulin은 자기 출발값보다 75%, glucose는 45% 높다.', ['Insulin의 실제 농도가 반드시 더 높다.', '두 농도의 실제 차이는 30 mmol/L다.', '두 물질은 언제나 같은 단위다.'], '각자의 출발값을 기준으로 계산한 값이에요.'],
    ['Glucose 회복이 liver release 감소와 관련 있는지 보려면?', 'Liver에서 나오는 glucose의 시간별 자료를 본다.', ['Insulin 막대 색만 확인한다.', '처음 시점을 지운다.', 'Glucose가 줄었다는 관찰만으로 확정한다.'], '가설이 말하는 경로를 직접 보여 주는 자료가 필요해요.']
  ]);

anatomyLesson(3, 'carbon-dioxide-feedback', 'CO₂, Blood pH & Ventilatory Feedback',
  'CO₂, pH, ventilation이 어떤 순서로 서로 영향을 주는지 따라가요.',
  '같은 CO₂ 변화 뒤 두 회복 경로 비교', 'Arterial CO₂ (model mmHg)', 60, [
    ['Baseline', '두 가상 모델의 CO₂ partial pressure는 40 mmHg예요. 이 수치는 모형 비교용입니다.', [['Response active', 40], ['Response limited', 40]]],
    ['CO₂ rises', '두 모델 모두 52 mmHg까지 올랐어요. 이후 조건을 동일하게 두고 ventilation 반응이 다른 두 경로를 비교해요.', [['Response active', 52], ['Response limited', 52]]],
    ['Recovery', 'Response active는 42 mmHg로, Response limited는 49 mmHg로 내려갔어요. 모두 40에 가까워졌지만 회복량은 달라요.', [['Response active', 42], ['Response limited', 49]]]
  ], [
    ['1. CO₂가 만들어지고 이동하는 경로', 'Cellular respiration으로 생긴 CO₂는 tissue에서 blood로 이동해요. 혈액에서는 CO₂의 일부가 녹고, 많은 부분은 bicarbonate 형태로 운반돼요. Lung에서는 그 일부가 CO₂로 돌아와 내쉬는 공기에 실립니다.', 'CO₂ production과 CO₂ removal을 따로 생각하세요. 일정 시간 동안 만들어지는 양이 제거량보다 많으면 body의 CO₂가 늘 수 있어요. 두 과정이 함께 증가하면 blood CO₂가 거의 유지될 수도 있어요.'],
    ['2. CO₂와 pH 연결하기', 'CO₂는 water와 반응해 carbonic acid를 만들고, 이 반응은 hydrogen ion과 bicarbonate의 평형에 연결돼요. 다른 조건이 일정할 때 CO₂가 늘면 hydrogen ion이 증가하고 pH는 내려가는 방향이에요.', '같은 pH 변화에도 여러 원인이 있을 수 있어요. 가상 그래프에 CO₂만 표시돼 있으므로 정확한 pH 값이나 변화를 일으킨 모든 원인을 이 자료만으로 알 수는 없어요.'],
    ['3. Chemoreceptors에서 respiratory muscles까지', 'Central chemoreceptors는 CO₂ 변화와 연결된 cerebrospinal fluid의 pH 변화에 반응해요. Peripheral chemoreceptors는 blood의 CO₂, pH, oxygen 변화에 반응할 수 있어요.', 'Brainstem의 respiratory centers는 respiratory muscles에 가는 신호를 조절해요. 효과적인 alveolar ventilation이 늘면 CO₂를 더 배출할 수 있어요. CO₂ 증가에 대한 이 반응이 처음 편차를 줄이므로 negative feedback이에요.'],
    ['4. Breathing rate와 회복 자료', 'Breathing rate는 unit time당 숨을 쉰 횟수예요. Alveolar ventilation에는 한 번 숨쉴 때 alveoli에 실제로 도달하는 공기의 양도 중요합니다. 같은 breathing rate에서도 호흡 깊이가 다르면 CO₂ 제거가 달라질 수 있어요.', '가상 모델은 CO₂ 생성과 다른 조건을 일정하게 두고 반응 차이를 비교해요. 실제 자료에서는 CO₂가 낮아진 정도와 ventilation이 실제로 늘었는지 각각 확인하세요.']
  ], ['처음 편차 중 얼마나 줄었을까?', 'CO₂가 40에서 52 mmHg로 올랐어요. 마지막 42와 49가 각각 증가분 중 몇 mmHg를 되돌렸는지 구하고, 반응 후에도 남은 편차를 비교하세요.', '각각 10과 3 mmHg를 되돌렸어요. 남은 편차는 2와 9 mmHg예요.', 'CO₂–pH–ventilation 경로를 추적하고 회복량과 남은 편차를 구분한다.'], [
    ['Tissue CO₂를 혈액이 운반하는 주요 형태는?', 'Bicarbonate', ['Glycogen', 'Collagen', 'ATP만'], '많은 CO₂가 bicarbonate 형태로 운반돼요.'],
    ['다른 조건이 같고 blood CO₂가 증가하면 pH의 변화 방향은?', '감소', ['증가', '항상 정확히 일정', '조건에 상관없이 두 배'], 'CO₂ 증가는 hydrogen ion 증가와 연결될 수 있어요.'],
    ['Central chemoreceptors가 이 사례에서 반응하는 신호는?', 'CO₂ 변화와 연결된 cerebrospinal fluid pH', ['Skeletal muscle의 glycogen 양만', '공기의 색', '피부 표면의 pH만'], 'CO₂에 따른 cerebrospinal fluid의 pH 변화가 신호가 될 수 있어요.'],
    ['효과적인 alveolar ventilation이 증가하면 다른 조건이 같을 때?', 'CO₂ 배출이 늘 수 있다.', ['CO₂ 배출이 반드시 멈춘다.', 'Glycogenolysis가 유일한 반응이다.', 'Blood CO₂가 항상 더 증가한다.'], 'Alveoli에 도달한 공기의 교환이 CO₂ 제거를 도와요.'],
    ['CO₂ 상승 뒤 ventilation이 증가해 CO₂가 내려갈 때 작동 방향은?', 'Negative feedback', ['Positive feedback', 'Replication', 'Translation'], '반응이 최초 CO₂ 상승을 줄이는 방향이에요.'],
    ['52에서 49 mmHg로 내려갔어요. 회복량은?', '3 mmHg', ['9 mmHg', '12 mmHg', '49 mmHg'], '시작 52와 회복 시점 49의 차이예요.'],
    ['기준이 40인데 회복 시점은 42예요. 남은 편차는?', '2 mmHg', ['10 mmHg', '12 mmHg', '42 mmHg'], '42에서 기준 40을 빼요.'],
    ['같은 breathing rate에서 CO₂ 배출이 다를 수 있는 이유는?', '호흡 깊이와 alveoli에 도달하는 공기량이 다를 수 있다.', ['횟수가 같으면 모든 공기량도 같다.', 'CO₂는 숨으로 나갈 수 없다.', '호흡 깊이는 항상 일정하다.'], '횟수와 실제로 교환에 참여하는 공기량은 구분해요.']
  ]);

foundationCheckpoints['carbon-dioxide-feedback'] = {
  prompt: '가상 사례 A에서는 식후 glucose가 기준 100%에서 150%로 올랐다가 110%가 됐어요. 사례 B에서는 CO₂가 기준 40 mmHg에서 50으로 올랐다가 43이 됐어요. 두 경우에 처음 편차 중 몇 %가 줄었는지 계산하고, 각각 sensor 또는 조절 조직에서 effector까지 이어지는 경로를 쓰세요. 그래프가 각 경로의 원인을 입증하는지도 판단하세요.',
  solution: 'A는 처음 편차 50 percentage points 중 40이 줄어 80% 회복이에요. B는 10 mmHg 중 7이 줄어 70% 회복이에요. A에서는 pancreatic beta cells와 insulin, glucose를 흡수하거나 저장하는 조직을 연결할 수 있어요. B에서는 chemoreceptors, brainstem respiratory centers, respiratory muscles와 CO₂ 배출을 연결해요. 곡선의 변화만으로 특정 경로가 작동했는지는 확정하기 어려워요.',
  rubric: '5점 · 두 회복 비율 각 1점, 두 feedback 경로 각 1점, 자료 한계 설명 1점.'
};
