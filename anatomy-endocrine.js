'use strict';

anatomyUnits.push({ id: 'bio-endocrine', title: 'Endocrine System', lessons: [] });
const endocrineUnitIndex = anatomyUnits.length - 1;
const endocrineReferences = {
  'hormone-receptors': [['Hormones', '17-2-hormones']],
  'thyroid-axis': [['The Pituitary Gland and Hypothalamus', '17-3-the-pituitary-gland-and-hypothalamus'], ['The Thyroid Gland', '17-4-the-thyroid-gland']],
  'pancreatic-islets': [['The Endocrine Pancreas', '17-9-the-endocrine-pancreas']],
  'adrenal-responses': [['The Adrenal Glands', '17-6-the-adrenal-glands']]
};
for (const [theme, sources] of Object.entries(endocrineReferences)) {
  anatomyReferences[theme] = sources.map(([title, slug]) => ['OpenStax · ' + title, openStaxAnatomy + slug]);
}

anatomyLesson(endocrineUnitIndex, 'hormone-receptors', 'Endocrine Glands, Hormones & Receptors',
 '같은 hormone이 혈액에 있어도 조직마다 다른 반응을 보이는 이유를 찾아요.',
 '같은 hormone, 서로 다른 target response', 'Response (model units)', 100, [
  ['Low signal', '가상 Tissue A의 반응은 20, Tissue B는 0이에요. 두 조직은 같은 농도에 노출돼요.', [['Tissue A', 20], ['Tissue B', 0]]],
  ['Higher signal', 'Tissue A는 75, Tissue B는 0이에요. Hormone 농도가 올라도 두 반응은 같지 않아요.', [['Tissue A', 75], ['Tissue B', 0]]],
  ['Receptor blocked', '같은 높은 hormone 농도에서 A의 receptor를 가상으로 차단했어요. Tissue A의 반응은 5이고 B는 0이에요.', [['Tissue A', 5], ['Tissue B', 0]]]
 ], [
  ['1. Gland에서 target까지', 'Endocrine cells는 hormone을 분비해 혈액을 통해 떨어진 target에 신호를 보낼 수 있어요. Exocrine glands는 duct를 통해 표면이나 공간으로 물질을 전달해요. Pancreas에는 두 기능이 함께 있습니다.', '혈액이 여러 조직에 같은 hormone을 전달해도 그 조직에 필요한 receptor와 반응 경로가 있어야 신호에 반응할 수 있어요. 혈중 농도와 조직 반응은 함께 볼 가치가 있지만 같은 측정값은 아니에요.'],
  ['2. Membrane receptors와 second messengers', '많은 peptide hormones는 plasma membrane의 receptor에 결합해요. 신호는 cell 내부에서 다른 분자나 protein activity가 바뀌는 과정으로 이어질 수 있습니다.', '일부 경로에서 cAMP 같은 second messenger가 신호를 전달해요. 하나의 receptor가 켜진 뒤 여러 분자에 영향이 이어지면 신호가 증폭될 수 있어요. 모든 membrane receptor가 cAMP를 이용하지는 않아요.'],
  ['3. Intracellular receptors와 gene expression', '많은 steroid hormones는 plasma membrane 안쪽의 receptor에 결합합니다. Hormone–receptor complex는 특정 genes의 transcription에 영향을 줄 수 있어요.', '새 Protein이 필요한 반응은 시간이 걸릴 수 있어요. 반응 속도만으로 hormone의 종류나 receptor 위치를 확정하기보다는, 위치와 반응 경로에 관한 자료를 함께 확인하세요.'],
  ['4. Receptor 차단 자료의 읽는 법', '같은 농도에서 receptor 차단 전후를 비교하면 hormone이 도착하는 양과 target의 반응 능력을 구별하기 쉬워요. 그래프의 높은 농도에서 A는 차단 전 75, 차단 후 5예요.', 'B의 반응이 0이라는 관찰만으로 receptor가 없다고 확정할 수는 없어요. Receptor가 있어도 downstream signaling이 작동하지 않거나 다른 종류의 반응을 측정해야 할 수 있어요.']
 ], ['반응이 줄어드는 위치', 'Higher signal과 Receptor blocked를 비교하세요. Hormone 공급 감소와 target sensitivity 감소 중 이 비교가 직접 시험하는 쪽은 어느 쪽인가요?', '같은 높은 농도에서 receptor만 차단했으므로 target의 반응 능력을 비교했어요. Tissue A의 반응은 70 model units 감소했어요.', 'Hormone 농도와 target response를 구분하고 membrane·intracellular receptor 경로를 비교한다.'], [
  ['Endocrine signal이 떨어진 target에 도달하는 일반적인 경로는?', 'Bloodstream', ['Exocrine duct만', 'Axon의 myelin만', 'DNA duplex'], '혈액을 통해 멀리 떨어진 조직에 닿을 수 있어요.'],
  ['같은 hormone에 한 조직만 반응할 때 조사할 것은?', 'Receptor와 downstream signaling', ['두 조직의 이름 길이', '모든 tissue가 같은 반응임을 전제', 'DNA 양만'], '표적의 receptor와 내부 경로가 반응에 중요해요.'],
  ['많은 peptide hormones의 receptor는 어디에 있나요?', 'Plasma membrane', ['반드시 nucleus의 DNA 위', '항상 blood plasma 안에만', 'Axon의 myelin 안에만'], '많은 peptide hormones는 막에 있는 receptor와 결합해요.'],
  ['cAMP는 일부 경로에서 무엇으로 작용하나요?', 'Second messenger', ['DNA polymerase', 'Peptide hormone 자체', 'Structural lipid'], 'Cell 내부에서 다음 단계로 신호를 전달할 수 있어요.'],
  ['많은 steroid hormones의 작용과 잘 맞는 것은?', 'Intracellular receptor를 통해 transcription에 영향을 준다.', ['반드시 duct로만 나온다.', '항상 cAMP 하나만 사용한다.', '모든 Protein을 직접 분해한다.'], '많은 steroid receptors는 gene expression에 관여해요.'],
  ['A는 receptor 차단 전 75, 차단 후 5예요. 감소량은?', '70 model units', ['5 model units', '75 model units', '80 model units'], '동일한 높은 농도에서 75−5를 계산해요.'],
  ['B의 반응이 계속 0이면 무엇을 결론 낼 수 있나요?', '측정한 반응은 없었고 원인은 추가 자료가 필요하다.', ['Receptor가 없다는 사실이 확정됐다.', 'Hormone에 노출되지 않은 것이 확실하다.', '높은 농도에서 분명히 75였다.'], '측정한 결과와 원인을 구분해요.'],
  ['Pancreas의 exocrine 기능을 보여 주는 예는?', 'Digestive secretions를 duct로 보낸다.', ['Insulin을 혈액으로 내보낸다.', 'Glucagon이 혈액으로 나간다.', 'Cortisol과 ACTH 사이 feedback을 만든다.'], 'Duct를 통한 분비는 exocrine 방식이에요.']
 ]);

anatomyLesson(endocrineUnitIndex, 'thyroid-axis', 'Hypothalamus, Pituitary & Thyroid Axis',
 'TRH, TSH, thyroid hormones의 전달 순서와 feedback 화살표를 읽어요.',
 'Feedback에 따른 TSH와 T4의 가상 패턴', 'Level (% of own reference)', 180, [
  ['Reference', 'TSH와 T4를 각자의 기준값 100%로 놓아요.', [['TSH', 100], ['T4', 100]]],
  ['Reduced thyroid response', '가상 축에서 T4는 55%, TSH는 160%예요. T4가 줄면 앞 단계에 가는 negative feedback이 약해질 수 있어요.', [['TSH', 160], ['T4', 55]]],
  ['Reduced pituitary output', '이 가상 모델에서는 TSH가 40%, T4가 60%예요. Thyroid에 전달되는 자극도 줄었어요.', [['TSH', 40], ['T4', 60]]]
 ], [
  ['1. Anterior pituitary와 posterior pituitary', 'Hypothalamus가 내보내는 조절 신호는 혈관을 통해 anterior pituitary에 도달할 수 있어요. Anterior pituitary cells는 이 입력에 따라 자신의 hormones를 분비합니다.', 'Posterior pituitary는 hypothalamus에서 합성된 ADH와 oxytocin을 저장하고 방출하는 데 관여해요. 어디에서 만들어졌는지와 어디에서 혈액으로 방출되는지를 나눠 표시하세요.'],
  ['2. TRH → TSH → Thyroid hormones', 'Hypothalamus의 TRH는 anterior pituitary의 TSH 분비를 자극할 수 있어요. TSH는 thyroid gland에 작용해 T4와 T3의 생산과 방출을 자극합니다.', 'Thyroid hormones는 여러 조직의 metabolic activity에 영향을 줘요. 축의 어느 지점에서 나온 신호인지 구분해야 TSH와 T4 값이 서로 다른 방향으로 움직이는 상황을 설명할 수 있어요.'],
  ['3. Negative feedback을 역추적하기', 'Thyroid hormones가 늘면 일반적으로 hypothalamus와 pituitary 쪽의 자극 신호를 줄이는 방향으로 작용해요. 줄면 feedback에 의한 억제가 약해질 수 있습니다.', '예를 들어 thyroid의 반응이 감소한 가상 사례에서는 T4가 낮은데도 TSH가 높을 수 있어요. 축의 시작 쪽 자극이 감소한 별도 사례에서는 두 값이 함께 낮아질 수 있어요.'],
  ['4. 모형의 가정과 측정 해석', '이 자료는 하나의 교란만 주고 다른 조건은 유지했어요. 두 수치가 함께 낮다는 관찰은 자극 감소와 일치하지만, 어느 기관에서 변화가 처음 시작됐는지를 값 두 개만으로 확정하기는 어려워요.', '같은 순서로 time series가 있으면 어느 신호가 먼저 바뀌었는지 살펴볼 수 있어요. TSH와 T4의 퍼센트는 각자 baseline을 분모로 쓰므로 농도끼리 그대로 빼지는 않아요.']
 ], ['두 모형에서 같은 T4 변화, 다른 TSH', 'T4가 두 모형에서 모두 낮은데 TSH는 왜 다른 방향인가요? 각 가상 교란에서 첫 변화와 feedback 반응을 순서대로 써 보세요.', 'Thyroid response가 줄면 T4가 낮아지고 feedback 억제가 약해져 TSH가 오를 수 있어요. Pituitary output이 줄면 thyroid 자극이 줄어 TSH와 T4가 함께 낮아질 수 있어요.', 'Thyroid axis의 순서와 negative feedback을 따라 hormone 패턴을 예측한다.'], [
  ['정상적인 자극 순서는?', 'TRH → TSH → T4 및 T3', ['TSH → TRH → T4', 'T4 → TSH → TRH만', 'ACTH → TSH → TRH'], 'Hypothalamus, anterior pituitary, thyroid 순서예요.'],
  ['TSH가 직접 작용하는 기관은?', 'Thyroid gland', ['Adrenal medulla', 'Skeletal muscle만', 'Pancreatic beta cells'], 'TSH는 thyroid hormones 분비를 자극해요.'],
  ['ADH와 oxytocin이 합성되는 곳은?', 'Hypothalamus', ['Posterior pituitary', 'Thyroid', 'Pancreatic islets'], 'Posterior pituitary는 방출에 관여해요.'],
  ['Thyroid hormones가 많이 올라가면 feedback의 일반적인 효과는?', '앞 단계의 자극 신호가 줄어드는 방향이다.', ['앞 단계가 항상 더 많이 분비한다.', '모든 receptor가 사라진다.', 'Scoring baseline이 바뀐다.'], '최종 hormone이 처음 변화를 줄이는 쪽으로 작용해요.'],
  ['Reduced thyroid response 모델에서 TSH와 T4는?', 'TSH는 높고 T4는 낮다.', ['둘 다 높다.', '둘 다 같은 55%다.', 'TSH는 낮고 T4는 높다.'], 'TSH 160%, T4 55%예요.'],
  ['Reduced pituitary output에서 T4가 낮아지는 모형 설명은?', 'Thyroid에 가는 TSH 자극이 줄었다.', ['Thyroid에 가는 TSH가 늘었다.', 'T4가 실제로 160%다.', 'TSH가 원래 thyroid에 닿지 않는다.'], '상류의 자극 신호가 줄면 downstream 출력이 낮아질 수 있어요.'],
  ['TSH와 T4가 모두 100%인 의미는?', '각각 자기 기준값과 같다.', ['두 물질의 실제 농도가 같다.', 'Feedback이 사라졌다.', '두 물질은 같은 hormone이다.'], '각 hormone의 기준을 따로 사용해요.'],
  ['단일 시점에서 두 수치가 낮아요. 먼저 무엇이 바뀌었는지 보려면?', '시간 순서가 있는 자료를 비교한다.', ['막대 색만 바꾼다.', '한 값만 남긴다.', 'TSH와 T4의 퍼센트를 무조건 뺀다.'], '시간 자료가 원인 가설을 좁히는 데 도움이 돼요.']
 ]);

anatomyLesson(endocrineUnitIndex, 'pancreatic-islets', 'Pancreatic Islets & Glucose Time Series',
 '같은 식후 glucose 상승이 insulin 분비와 target response의 서로 다른 변화에서 나타날 수 있는지 검토해요.',
 '두 가상 샘플의 glucose와 insulin 비교', 'Level (% of own baseline)', 220, [
  ['Reference response', '같은 식후 시점에 Glucose는 110%, Insulin은 150%예요.', [['Glucose', 110], ['Insulin', 150]]],
  ['Lower insulin signal', 'Glucose는 155%, Insulin은 110%예요. 기준 반응과 비교하면 Insulin이 덜 올랐어요.', [['Glucose', 155], ['Insulin', 110]]],
  ['Lower target response', 'Glucose는 155%, Insulin은 195%예요. Glucose가 같아도 Insulin 신호는 앞 장면보다 높아요.', [['Glucose', 155], ['Insulin', 195]]]
 ], [
  ['1. Endocrine pancreas의 역할 분담', 'Pancreatic islets의 beta cells는 insulin을, alpha cells는 glucagon을 분비합니다. 이 signals는 한 방향으로만 움직이지 않고 영양소가 들어오거나 줄어드는 조건에 따라 다르게 변해요.', 'Islets의 분비는 blood glucose 외에도 식사와 연결된 다른 signals의 영향을 받아요. 같은 시간 자료에서 glucose의 변화와 hormone의 변화가 언제 나타났는지 비교하세요.'],
  ['2. Insulin signal과 target uptake', 'Insulin receptor가 활성화되면 skeletal muscle과 adipose tissue의 glucose uptake가 늘 수 있어요. 이 경우 glucose가 혈액에서 target cells 쪽으로 움직입니다.', 'Insulin 변화가 작아서 효과가 작거나, 같은 insulin에도 target response가 약해서 효과가 작을 수 있어요. 두 가설을 비교하려면 hormone 농도와 uptake를 각각 관찰해야 해요.'],
  ['3. Liver가 만드는 차이', 'Glucagon은 식사 사이에 liver의 glucose release를 늘리는 데 관여해요. 식후에는 insulin과 다른 신호가 이 방출을 억제할 수 있습니다.', '혈중 glucose는 장에서 들어오는 양, liver가 공급하는 양, 여러 조직이 사용하는 양의 영향을 동시에 받아요. 하나의 혈중 수치만으로 어느 organ의 흐름이 바뀌었는지 확정하기 어려워요.'],
  ['4. 같은 glucose, 다른 insulin', '두 가상 사례에서 glucose는 모두 155%지만 insulin은 각각 110%와 195%예요. 어느 시점에서 두 사례를 비교했고, 각 값은 어떤 baseline에 대해 계산했는지 확인하세요.', 'Target tissue의 반응을 확인하려면 같은 insulin 조건과 matched time에서 glucose uptake 또는 liver glucose output을 비교할 수 있어요. 수업 자료는 경로를 구별하는 연습용 모형이에요.']
 ], ['가설마다 필요한 자료 고르기', '두 경우의 glucose가 같을 때 insulin 분비가 약한 경우와 target response가 약한 경우를 구분하려면 어떤 두 종류의 자료가 필요할지 쓰세요.', '같은 시점의 circulating insulin 자료로 공급 신호를 비교하고, 같은 insulin 조건에서 tissue uptake나 liver glucose output을 비교해 반응을 평가할 수 있어요.', 'Glucose와 insulin을 함께 읽고 signal의 공급과 target response의 차이를 구분한다.'], [
  ['Glucagon을 분비하는 것은?', 'Pancreatic alpha cells', ['Pancreatic beta cells', 'Adrenal cortex', 'Thyroid follicular cells'], 'Alpha cells는 glucagon을 분비해요.'],
  ['Insulin이 표적 조직에서 촉진할 수 있는 것은?', 'Skeletal muscle의 glucose uptake', ['모든 glucose의 혈중 방출', '모든 receptor의 소실', 'Duct를 통한 glucose secretion'], '일부 조직에서 uptake가 증가할 수 있어요.'],
  ['같은 시간에 두 모델의 glucose는 155%예요. 무엇이 다른가요?', 'Insulin response', ['Glucose의 그래프 값 자체', '측정 시각', 'Glucose의 표기 단위'], 'Insulin은 각각 110%와 195%예요.'],
  ['높은 insulin에도 glucose가 높게 남을 수 있는 모형은?', 'Target response가 약하다.', ['Glucose uptake가 언제나 충분히 크다.', 'Hormone이 반드시 0이다.', '모든 tissue의 receptor 반응이 동일하다.'], 'Hormone 공급과 target response는 별개의 단계입니다.'],
  ['식사 사이 glucagon은 liver에서 무엇을 늘릴 수 있나요?', 'Glucose release', ['Insulin의 duct 분비', '모든 지방의 소실', 'TSH 생산'], 'Glucagon은 liver가 glucose를 공급하는 경로에 영향을 줘요.'],
  ['혈중 glucose 수치 하나만으로 판단하기 어려운 것은?', 'Liver가 얼마나 공급하고 조직이 얼마나 흡수했는지', ['그래프에 155%라고 표시됐는지', '110과 155 중 어느 쪽이 큰지', '측정 단위가 표시됐는지'], '서로 다른 흐름의 합이 혈중 수치에 반영돼요.'],
  ['같은 insulin에서 target 반응을 비교할 측정은?', 'Matched time의 glucose uptake', ['TSH 이름의 길이', 'Meal label만', '각 샘플의 색만'], '같은 signal에서 target의 결과를 비교해요.'],
  ['식후 두 샘플의 peak를 비교하기 전에 확인할 것은?', '측정 시점과 baseline이 비교 가능한지', ['각 샘플의 마지막 글자', '단위를 지웠는지', '두 곡선의 선 색이 같은지'], '시간과 기준을 맞추면 값의 해석이 명확해져요.']
 ]);

anatomyLesson(endocrineUnitIndex, 'adrenal-responses', 'Adrenal Glands & Integrated Stress Responses',
 'Adrenal medulla와 adrenal cortex의 서로 다른 신호 경로를 시간 자료와 연결해요.',
 '두 adrenal signals의 가상 시간 경과', 'Signal (% of own maximum)', 100, [
  ['Immediate', '가상 모델에서 Epinephrine은 95%, Cortisol은 25%예요. 각 신호의 자기 최대값 대비 수치예요.', [['Epinephrine', 95], ['Cortisol', 25]]],
  ['Later', 'Epinephrine은 35%, Cortisol은 95%예요. 이 사례에서는 Cortisol이 늦게 높아져요.', [['Epinephrine', 35], ['Cortisol', 95]]],
  ['Recovery', 'Epinephrine 12%, Cortisol 45%예요. 둘 다 이전보다 내려갔지만 Cortisol은 자기 최대값의 45%예요.', [['Epinephrine', 12], ['Cortisol', 45]]]
 ], [
  ['1. Cortex와 medulla', 'Adrenal gland는 바깥의 cortex와 안쪽의 medulla로 구분해요. Cortex는 cortisol과 aldosterone 같은 steroid hormones를, medulla는 epinephrine과 norepinephrine 같은 catecholamines를 내보낼 수 있어요.', '두 구획의 분비를 조절하는 경로도 달라요. 예를 들어 medulla의 빠른 활성에는 sympathetic neural input이, cortex의 cortisol 반응에는 ACTH가 관여합니다.'],
  ['2. Sympathetic signal과 epinephrine', 'Sympathetic preganglionic neurons의 신호에 adrenal medulla가 반응하면 epinephrine이 혈액으로 방출될 수 있어요. 가까운 접합을 거친 신경 신호가 혈액을 통한 전신 신호로 이어지는 예예요.', 'Epinephrine의 효과는 target과 receptor에 따라 달라요. 여러 organ의 반응을 비교할 때는 hormone이 어디에서 나왔는지와 어느 tissue에 어떤 변화가 일어났는지 구분해요.'],
  ['3. HPA axis와 cortisol', 'Hypothalamus의 CRH가 anterior pituitary의 ACTH 분비를 자극할 수 있어요. ACTH가 adrenal cortex에 닿으면 cortisol 분비가 달라질 수 있습니다. Cortisol은 앞 단계에 negative feedback을 줄 수 있어요.', 'Cortisol은 에너지 공급을 유지하는 데 여러 방식으로 관여해요. 그래프의 시간 차이는 이 가상 사건의 예이며 모든 반응이 같은 속도로 진행된다는 뜻은 아니에요.'],
  ['4. Aldosterone과 통합 비교', 'Aldosterone은 adrenal cortex에서 나오고 kidney의 sodium reabsorption에 관여해요. 이 신호는 cortisol과 같은 cortex에서 나오지만 주요 조절 자극에는 angiotensin II와 혈중 potassium이 포함됩니다.', '같은 gland 안에 있어도 분비되는 물질과 조절 경로가 달라요. 표를 만들어 signal, origin, target, effect를 각각 기록하면 공통점과 차이를 찾기 쉬워요.']
 ], ['빠른 경로와 지연 경로 구분', 'Immediate와 Later에서 자기 최대값에 더 가까운 신호를 고르고, 각 신호가 나오는 구획과 앞 단계의 입력을 설명하세요.', 'Immediate는 sympathetic input에 반응하는 adrenal medulla의 epinephrine, Later는 ACTH의 영향을 받는 adrenal cortex의 cortisol이에요.', 'Adrenal cortex와 medulla의 신호를 구분하고 시간 자료로 경로를 비교한다.'], [
  ['Epinephrine을 분비하는 adrenal 구획은?', 'Medulla', ['Cortex만', 'Pituitary', 'Renal tubule'], 'Adrenal medulla는 catecholamines를 내보낼 수 있어요.'],
  ['Cortisol을 내보내는 구획은?', 'Adrenal cortex', ['Adrenal medulla', 'Thyroid', 'Posterior pituitary'], 'Cortisol은 cortex의 steroid hormone이에요.'],
  ['Adrenal medulla의 빠른 반응을 유도할 수 있는 입력은?', 'Sympathetic neural input', ['TSH만', 'Circulating oxytocin만', 'Pancreatic glucagon만'], 'Sympathetic preganglionic neurons가 medulla에 신호를 보내요.'],
  ['HPA axis의 신호 순서는?', 'CRH → ACTH → Cortisol', ['ACTH → CRH → TSH', 'TSH → T4 → CRH', 'Cortisol → CRH → ACTH만'], 'Hypothalamus, anterior pituitary, adrenal cortex 순서예요.'],
  ['Cortisol의 negative feedback을 묘사하는 것은?', '앞 단계의 CRH나 ACTH 자극을 낮출 수 있다.', ['앞 단계의 신호를 언제나 키운다.', '모든 kidney transport를 멈춘다.', 'Epinephrine으로 즉시 변한다.'], '최종 신호가 앞 단계 출력에 억제 효과를 줄 수 있어요.'],
  ['Aldosterone의 target에서 나타날 수 있는 효과는?', 'Kidney의 sodium reabsorption 증가', ['Thyroid의 TRH 합성', 'Cortisol을 TSH로 전환', 'Axon의 myelin을 직접 분해'], 'Kidney에서 sodium 보존에 관여해요.'],
  ['Recovery에서 Cortisol의 그래프 값은?', '자기 최대값의 45%', ['혈액의 실제 농도가 45 mmol/L', '자기 최대값의 95%', '두 hormone 분자 수 합계의 45%'], '축은 각각 자기 최대값 대비 퍼센트예요.'],
  ['Later에서 Cortisol이 Epinephrine보다 높은 막대인 뜻은?', 'Cortisol이 자기 최대 신호에 더 가깝다.', ['Cortisol 분자 수가 정확히 95/35배다.', 'Cortisol이 언제나 먼저 상승한다.', '두 경로의 원인이 확정됐다.'], '그래프의 분모가 신호별로 달라요.']
 ]);

foundationCheckpoints['adrenal-responses'] = {
 prompt: '새 가상 자료에서 A는 TSH 150%, T4 55%예요. B는 glucose 155%, insulin 190%예요. 각 값은 자기 기준 대비예요. A에서 hypothalamus–pituitary–thyroid의 자극과 feedback 방향을 표시하세요. B에서는 insulin 공급과 target response 중 어느 기능을 다음에 조사할지 고르고 필요한 자료를 적으세요.',
 solution: 'A에서는 TRH → TSH → T4/T3가 자극 방향이고, thyroid hormones는 앞 단계의 출력에 억제 feedback을 줘요. 낮은 T4와 높은 TSH는 이 모형에서 부족한 thyroid response와 일치할 수 있어요. B에서는 insulin이 낮지 않으므로 같은 insulin 조건에서 glucose uptake와 liver output을 확인해 target response 가설을 평가할 수 있어요.',
 rubric: '4점 · A의 자극 경로 1점, feedback 방향 1점, B의 타당한 후속 가설 1점, 가설을 평가할 자료 1점.'
};
