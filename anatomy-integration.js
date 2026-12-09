'use strict';

anatomyUnits.push({ id: 'bio-integration', title: 'Health, Disease & Systems Integration', lessons: [] });
const integrationIndex = anatomyUnits.length - 1;
const healthClaimSource = ['B.C. Curriculum · Curricular Competencies', bcAnatomy[1]];
const integratedHomeostasisSource = ['OpenStax · Homeostasis', openStaxAnatomy + '1-5-homeostasis'];

function integrationLesson(theme, title, intro, lab, axis, max, states, chapters, exercise, questions, sources) {
  anatomyReferences[theme] = sources;
  anatomyLesson(integrationIndex, theme, title, intro, lab, axis, max, states, chapters, exercise,
    questions.map(([q, answer, a, b, c, reason]) => [q, answer, [a, b, c], reason]));
}

integrationLesson('health-claims', 'Lifestyle, Health Claims & Holistic Health',
 '건강 관련 주장 하나를 골라 연구가 실제로 잰 결과, 비교 조건과 적용 범위를 확인해요.',
 '가상 연구의 분모와 비교 조건', 'Outcome observed (%)', 30, [
  ['Counts and denominators','A는 200명 중 20건, B는 100명 중 20건이에요. 비율은 10%와 20%예요.', [['Group A',10],['Group B',20]]],
  ['Matched comparison','같은 시작 조건과 기간을 적용한 별도 가상 비교에서 A는 12%, B는 16%예요. 차이는 4 percentage points예요.', [['Group A',12],['Group B',16]]],
  ['Independent repeat','새 표본의 반복 비교에서 A는 14%, B는 15%예요. 차이가 1 percentage point인 별도 결과예요.', [['Group A',14],['Group B',15]]]
 ], [
  ['1. Claim을 측정 가능한 문장으로', '“회복에 좋다”는 문장만으로 무엇이 좋아졌는지 알기 어려워요. 운동 5분 뒤 heart rate가 baseline으로 얼마나 돌아왔는지처럼 outcome, 시간과 비교 대상을 정해 보세요.', 'Sleep, activity, dietary pattern은 nervous, endocrine, cardiovascular responses와 연결될 수 있어요. 한 지표를 썼다면 결론에서도 실제로 잰 지표 이름을 써요.'],
  ['2. 분모와 comparison group', '같은 20건이어도 200명 중 20건은 10%, 100명 중 20건은 20%예요. 어떤 사람을 분석에 포함했고 측정 기간이 모두 같았는지도 봐야 해요.', '집단이 연구에 자발적으로 참여했다면 시작 체력, 일정, 수면 시간 등이 동시에 달랐을 수 있어요. 이런 confounding variables가 관찰된 차이의 다른 설명이 될 수 있습니다.'],
  ['3. Absolute difference와 반복 관찰', '12%와 16%는 4 percentage points 차이예요. 16%를 기준으로 보면 4/16 = 25% 낮아요. 두 표현은 계산이 맞아도 기준이 달라 읽는 인상이 달라질 수 있어요.', '독립 표본에서 차이가 1 percentage point였다면 관찰된 차이의 크기가 반복마다 달랐다고 말할 수 있어요. Sample size와 uncertainty를 확인하고, 신뢰구간이 주어졌다면 점 추정치와 함께 읽으세요.'],
  ['4. Holistic health와 적용 범위', '건강 관련 선택에는 food access, 일과 수면 여건, community support와 문화적 맥락도 관련될 수 있어요. 연구 결과를 적용하기 전에 연구의 참가자·장소·환경이 적용하려는 곳과 얼마나 비슷한지 봐요.', '한 사람의 변화가 특정 행동 하나 때문이라고 가정하기 전에 다른 요인도 확인하세요. 여기서 쓰는 수치는 가상이며, 연구 설계와 해석을 연습하기 위한 자료예요.']
 ], ['광고 문장을 연구에 맞게 고치기', '가상 광고가 “회복이 25% 좋아졌다”고 주장해요. 연구에서는 12%와 16%가 나왔지만 measured outcome은 5분 뒤에도 baseline으로 돌아오지 못한 사람의 비율이에요. 수치와 outcome이 드러나도록 문장을 다시 쓰세요.', '“5분 뒤에도 baseline으로 돌아오지 못한 비율은 A 12%, B 16%로 4 percentage points 낮았다”라고 쓸 수 있어요. B를 기준으로 한 상대 차이가 25%라는 점과 가상 연구 조건도 붙이세요.', '건강 관련 주장에 필요한 outcome, 비교 집단, 분모와 불확실성을 확인한다.'], [
  ['20건/200명의 비율은?', '10%', '20%', '4%', '40%', '20을 200으로 나눠요.'],
  ['12%와 16%의 절대 차이는?', '4 percentage points', '25 percentage points', '28 percentage points', '0 percentage points', '두 비율의 차이는 4예요.'],
  ['16% 대비 12%는 상대적으로 얼마나 낮나요?', '25%', '4%', '12%', '75%', '차이 4를 기준 16으로 나눠요.'],
  ['두 운동 집단이 시작 체력도 다르다면?', 'Confounding variable일 수 있다.', '같은 운동 효과가 입증됐다.', '분모가 자동으로 같아진다.', '기록을 버려야만 한다.', '시작 체력도 outcome과 관련될 수 있어요.'],
  ['“회복에 좋다”의 근거를 확인하는 첫 질문은?', '어떤 outcome을 언제 측정했나?', '그래프 글꼴이 무엇인가?', '표에서 가장 큰 숫자가 무엇인가?', '홍보 문구가 얼마나 짧은가?', '회복이라는 표현을 측정한 결과로 구체화해요.'],
  ['다른 표본에서 차이 크기가 달랐다면?', 'Sample size와 uncertainty를 함께 검토한다.', '항상 큰 값만 선택한다.', '모든 결과가 같다고 결론 낸다.', '첫 결과가 자동으로 거짓이다.', '크기와 변동을 함께 해석해요.'],
  ['Holistic health 관점에서 추가로 볼 맥락은?', '수면 여건, food access, community support', '막대 색만', '운동 변수 하나만', '표지 사진만', '개인의 환경과 공동체 조건도 선택에 영향을 줄 수 있어요.'],
  ['한 시점의 집단 비교로 확인하기 어려운 것은?', '특정 행동이 차이의 원인인지', '두 관찰값이 다른지', '그래프에 기간이 적혀 있는지', '표에 두 집단이 있는지', '원인 판단은 설계와 추가 근거에 달려 있어요.']
 ], [healthClaimSource]);

integrationLesson('systems-recovery','Integrated Case: Exercise, Recovery & Disturbed Homeostasis',
 '하나의 가상 자료에서 cardiovascular, respiratory, nervous와 urinary systems를 연결해 설명해요.',
 '운동과 회복의 가상 시계열','Flow (L/min)',32,[
  ['Rest','HR 70 beats/min, SV 70 mL/beat, tidal volume 500 mL, breathing rate 12/min. Cardiac output은 4.9, alveolar ventilation은 4.2 L/min이에요. Arterial PCO₂는 40 mmHg예요.', [['Cardiac output',4.9],['Alveolar vent.',4.2]]],
  ['Exercise','HR 130, SV 90, tidal volume 950 mL, breathing rate 24/min. Cardiac output은 11.7, alveolar ventilation은 19.2 L/min이에요. Arterial PCO₂는 40 mmHg예요.', [['Cardiac output',11.7],['Alveolar vent.',19.2]]],
  ['Recovery','HR 95, SV 80, tidal volume 650 mL, breathing rate 16/min. Cardiac output은 7.6, alveolar ventilation은 8.0 L/min이에요. Arterial PCO₂는 41 mmHg예요.', [['Cardiac output',7.6],['Alveolar vent.',8]]]
 ], [
  ['1. 모델의 측정값과 계산값', '가상 실험은 rest, exercise, recovery에서 같은 지표를 기록했어요. Cardiac output = HR × SV이고, alveolar ventilation = (tidal volume − dead space) × breathing rate예요. 이 모형에서 dead space는 150 mL로 고정합니다.', '두 결과가 모두 L/min이어도 cardiac output은 blood의 flow, alveolar ventilation은 gas의 flow예요. 비교할 때는 단위뿐 아니라 무엇이 이동하는지도 확인하세요.'],
  ['2. 왜 PCO₂가 비슷할 수 있을까?', 'Exercise 중 skeletal muscle의 CO₂ production이 늘어날 수 있어요. Blood가 CO₂를 lungs로 옮기고, alveolar ventilation이 증가하면 removal도 늘어날 수 있습니다.', 'Arterial PCO₂가 40 mmHg로 같다는 관찰은 production이 같은 양이었다는 뜻과 달라요. Production과 removal이 함께 늘어나는 가설을 평가하려면 exhaled CO₂와 정해진 운동 강도 같은 자료가 필요해요.'],
  ['3. 느린 water balance와 빠른 조절', 'Autonomic input은 heart rate와 혈관 기능의 변화에 기여할 수 있어요. Respiratory control은 운동과 CO₂ 관련 신호에 반응하며, water balance에는 kidney의 transport와 ADH가 관여할 수 있습니다.', '이 모델에서 exercise 후 urine 자료를 따로 재지 않았어요. 수분이 줄었다는 가설을 평가하려면 섭취량, fluid loss, 시간에 따른 urine volume과 concentration 등을 비교해야 해요.'],
  ['4. 회복량, 남은 편차, 대체 설명', 'Cardiac output의 exercise→recovery 감소량은 4.1 L/min이고 rest 대비 recovery의 남은 차이는 2.7 L/min이에요. 두 숫자는 서로 다른 질문에 답해요.', '한 회복 시점만으로 어느 조절 경로가 얼마나 기여했는지 정할 수 없어요. 동일한 시간의 반복 측정, 같은 work rate, 비교 집단과 measurement uncertainty를 제시하면 설명의 범위를 정하기 쉬워요.']
 ], ['운동 중 두 시스템의 연결', 'Exercise의 HR·SV와 호흡값으로 두 flow를 계산한 뒤, PCO₂가 rest와 같은 이유를 두 기관계의 역할로 설명하세요.', 'Cardiac output은 130×90÷1000 = 11.7 L/min이고 alveolar ventilation은 (950−150)×24÷1000 = 19.2 L/min이에요. Blood가 CO₂를 폐로 운반하고 ventilation이 이를 제거하며, production과 removal이 함께 늘면 PCO₂가 유지될 수 있어요.', '새로운 정량 자료로 기관계 상호작용을 설명하고 대체 가설과 불확실성을 평가한다.'], [
  ['Rest cardiac output은?', '4.9 L/min', '4.2 L/min', '7.6 L/min', '49 L/min', '70×70 = 4900 mL/min이에요.'],
  ['Exercise의 minute ventilation과 달리 alveolar ventilation을 얻으려면?', '호흡마다 dead space를 먼저 뺀다.', 'Heart rate를 한 번 더 곱한다.', 'Tidal volume을 두 배로 늘린다.', 'PCO₂를 flow에서 뺀다.', 'Alveoli에 닿는 공기량을 계산해요.'],
  ['Recovery의 alveolar ventilation은?', '8.0 L/min', '7.6 L/min', '10.4 L/min', '4.2 L/min', '(650−150)×16÷1000이에요.'],
  ['Exercise에서 Recovery까지 cardiac output 감소량은?', '4.1 L/min', '2.7 L/min', '7.6 L/min', '6.8 L/min', '11.7에서 7.6을 빼요.'],
  ['PCO₂가 유지된 것과 일치하는 설명은?', 'CO₂ production과 removal이 함께 증가했다.', 'Production이 반드시 0이었다.', 'Ventilation이 멈췄다.', 'PCO₂와 분당 배출량은 같은 값이다.', '두 흐름이 함께 바뀌면 PCO₂가 유지될 수 있어요.'],
  ['Water conservation 가설을 평가하는 관찰은?', '시간별 urine volume·concentration과 fluid intake·loss', '한 시점의 HR만', '동일 운동의 이름만', 'PCO₂만', 'Water의 유입과 유출을 별도로 비교해요.'],
  ['두 flow가 같은 L/min 단위를 갖는다는 의미는?', 'Blood와 air 각각의 단위 시간당 부피를 나타낸다.', '두 값은 같은 물질의 flow다.', '두 값을 꼭 더해야 한다.', '두 값은 수치가 언제나 같다.', '같은 단위를 쓰더라도 대상은 달라요.'],
  ['회복 속도를 공정하게 비교하려면?', '같은 운동 강도와 측정 시점에서 반복 관찰한다.', '모든 참가자의 결과가 같다고 가정한다.', '가장 높은 측정값만 남긴다.', '시점을 다르게 한 뒤 비교한다.', '차이의 원인을 해석하려면 조건을 맞춰야 해요.']
 ], [healthClaimSource, integratedHomeostasisSource]);

foundationCheckpoints['systems-recovery'] = {
 prompt: '최종 종합 사례. 한 가상 참가자의 rest는 HR 75 beats/min, SV 72 mL/beat, tidal volume 450 mL, breathing rate 12/min이에요. 운동 4분 뒤 값은 105, 80, 650, 18이며 dead space는 두 시점 모두 150 mL예요. PCO₂는 39와 40 mmHg, urine volume은 별도 같은 길이의 관찰에서 120과 70 mL였어요. 두 시점의 cardiac output과 alveolar ventilation을 계산하세요. CO₂에 관여하는 기관계 둘을 연결하고, urine 변화에 대해 한 가지 가설과 검증할 자료를 쓰세요.',
 solution: 'Rest는 cardiac output 5.40 L/min, alveolar ventilation 3.60 L/min이고 운동 4분 뒤에는 8.40, 9.00 L/min이에요. Cardiovascular System은 tissue의 CO₂를 lung으로 운반하고 Respiratory System은 ventilation을 통해 배출해요. Production과 removal의 증가가 함께 일어나면 arterial PCO₂ 변화가 작을 수 있어요. Urine 차이는 water conservation과 일치할 수 있지만 섭취량, fluid loss, urine concentration 등으로 확인해야 해요.',
 rubric: '8점 · 두 시점의 flow 네 값과 단위 각 1점, 기관계 연결 1점, PCO₂ 해석 1점, urine 가설 1점, 후속 자료 1점.'
};
