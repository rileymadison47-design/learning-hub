'use strict';

anatomyUnits.push({ id: 'bio-cardio', title: 'Cardiovascular System', lessons: [] });
const cardioIndex = anatomyUnits.length - 1;
const cardioSources = {
  'heart-flow': ['Heart Anatomy', '19-1-heart-anatomy'],
  'cardiac-cycle': ['Cardiac Cycle', '19-3-cardiac-cycle'],
  'capillary-exchange': ['Capillary Exchange', '20-3-capillary-exchange'],
  'blood-hemostasis': ['Hemostasis', '18-5-hemostasis'],
  'cardiac-output': ['Cardiac Physiology', '19-4-cardiac-physiology']
};
for (const [theme, [title, slug]] of Object.entries(cardioSources)) {
  anatomyReferences[theme] = [['OpenStax · ' + title, openStaxAnatomy + slug]];
}

anatomyLesson(cardioIndex, 'heart-flow', 'Heart Anatomy & Blood Flow',
 '심장 네 chamber와 주요 valves를 찾아 pulmonary circulation과 systemic circulation을 연결해요.',
 '한 방울의 혈액이 도는 경로', '', 0, [
  ['Right heart', 'Body에서 돌아온 혈액은 venae cavae → right atrium → tricuspid valve → right ventricle 순으로 움직여요.', [0]],
  ['Pulmonary circuit', 'Right ventricle에서 pulmonary valve와 pulmonary arteries를 지나 lung으로 가요. Lung에서 돌아올 때는 pulmonary veins를 거쳐 left atrium에 들어갑니다.', [1]],
  ['Left heart', 'Left atrium에서 mitral valve를 지나 left ventricle로, 다시 aortic valve를 거쳐 aorta와 body로 나가요.', [2]]
 ], [
  ['1. 네 chamber 읽기', 'Atria는 혈액이 들어오는 chamber이고 ventricles는 혈액을 밖으로 보내는 chamber예요. Septum은 두 쪽을 가릅니다. 그림의 right와 left는 몸의 주인을 기준으로 읽어요.', 'Right ventricle은 lungs로, left ventricle은 body 대부분으로 혈액을 보냅니다. Left ventricular wall이 두꺼운 구조는 systemic circuit에 필요한 높은 압력과 관련돼요.'],
  ['2. Valves와 압력', 'Tricuspid valve와 mitral valve는 atria와 ventricles 사이에 있어요. Pulmonary valve와 aortic valve는 ventricles가 혈액을 내보내는 쪽에 있습니다.', 'Valve는 양쪽의 압력 차이에 따라 열리거나 닫혀요. Chordae tendineae와 papillary muscles는 수축할 때 atrioventricular valves가 atria 쪽으로 뒤집히는 것을 막는 데 기여해요.'],
  ['3. 두 circulation을 한 바퀴로', 'Right ventricle → lungs → left atrium이 pulmonary circuit이고, left ventricle → body → right atrium이 systemic circuit이에요. 두 circuit은 이어져 있으므로 혈액의 출발점과 돌아오는 chamber를 함께 표시하세요.', 'Arteries는 심장에서 멀어지는 방향, veins는 심장으로 향하는 방향으로 불러요. Pulmonary arteries는 상대적으로 oxygen이 적은 혈액을 운반할 수 있고, pulmonary veins는 oxygen을 더 많이 가진 혈액을 운반해요.'],
  ['4. 심장 자체에도 혈액이 필요해요', 'Coronary arteries는 aorta 쪽에서 갈라져 heart muscle에 혈액을 공급해요. Chamber 안으로 지나가는 혈액과 myocardium에 직접 공급하는 혈류를 구분하세요.', '예를 들어 systemic flow가 대략 유지된다는 정보만으로 myocardium의 모든 영역에 충분한 혈액이 도달한다고 판단할 수 없어요. 위치별 혈류를 보는 이유예요.']
 ], ['혈관 이름을 방향으로 검증', 'Lung에서 나오는 혈액이 심장의 어느 chamber에 도착하는지, 그 혈관 이름이 왜 artery가 아닌지 설명하세요.', 'Pulmonary veins가 left atrium으로 들어와요. 혈액이 심장을 향하므로 vein이에요.', 'Chambers, valves, vessels를 순서대로 연결해 혈액의 경로를 설명한다.'], [
  ['Body에서 돌아오는 혈액이 먼저 들어가는 chamber는?', 'Right atrium', ['Left atrium', 'Left ventricle', 'Aorta'], 'Venae cavae가 right atrium에 연결돼요.'],
  ['Right atrium과 right ventricle 사이의 valve는?', 'Tricuspid valve', ['Mitral valve', 'Aortic valve', 'Pulmonary valve'], '오른쪽 atrioventricular valve예요.'],
  ['Pulmonary arteries가 가는 곳은?', 'Lungs', ['Left atrium', 'Liver만', 'Venae cavae'], 'Right ventricle에서 lungs로 나가는 혈관이에요.'],
  ['Oxygen을 더 많이 가진 혈액을 left atrium으로 운반하는 혈관은?', 'Pulmonary veins', ['Pulmonary arteries', 'Venae cavae', 'Coronary sinus'], 'Lung에서 심장으로 돌아오는 경로예요.'],
  ['Left ventricle에서 aorta로 나갈 때 지나는 valve는?', 'Aortic valve', ['Mitral valve', 'Tricuspid valve', 'Pulmonary valve'], 'Left ventricular outflow에 위치해요.'],
  ['Chordae tendineae의 역할과 잘 맞는 것은?', '수축 시 atrioventricular valve가 뒤집히는 것을 제한한다.', ['Pulmonary gas exchange를 한다.', '혈액을 만드는 직접 기관이다.', 'Aorta에서 산소를 내보낸다.'], 'Valve leaflets를 지지해 역류 방지에 기여해요.'],
  ['Left ventricular wall이 더 두꺼운 이유와 관련 있는 것은?', 'Systemic circuit에 필요한 압력', ['Blood의 glucose를 직접 분해하는 기능', 'Lungs의 gas diffusion만', 'Artery에 valve가 하나도 없기 때문'], 'Systemic circulation에 혈액을 보내는 데 높은 압력이 필요해요.'],
  ['Coronary arteries가 공급하는 조직은?', 'Myocardium', ['Lung alveoli만', 'Stomach wall만', 'Small intestine villi만'], 'Heart muscle도 별도의 혈액 공급을 받아요.']
 ]);

anatomyLesson(cardioIndex, 'cardiac-cycle', 'Cardiac Conduction & the Cardiac Cycle',
 'Electrical activation, pressure 변화, valve 움직임을 서로 다른 관찰값으로 연결해요.',
 'Left atrium과 left ventricle의 가상 압력', 'Pressure (model mmHg)', 140, [
  ['Filling', 'Atrial pressure는 8, ventricular pressure는 4예요. Mitral valve가 열려 filling이 가능해요.', [['Atrium', 8], ['Ventricle', 4]]],
  ['Isovolumetric contraction', 'Atrial pressure는 9, ventricular pressure는 45예요. 가상 aortic pressure 80보다 낮으므로 두 valve가 모두 닫혀요.', [['Atrium', 9], ['Ventricle', 45]]],
  ['Ejection', 'Ventricular pressure가 120이고 가상 aortic pressure 90보다 높아요. Aortic valve가 열려 혈액을 내보낼 수 있어요.', [['Atrium', 10], ['Ventricle', 120]]]
 ], [
  ['1. SA node에서 ventricles까지', 'SA node의 electrical signal이 atria를 따라 퍼지고 AV node에서 전달이 잠시 지연될 수 있어요. 그 뒤 AV bundle, bundle branches, Purkinje fibers를 거쳐 ventricles 쪽으로 퍼집니다.', '이 흐름은 atria가 수축을 시작한 뒤 ventricles가 수축하도록 순서를 맞추는 데 기여해요. ECG의 P wave와 QRS complex는 각각 atrial depolarization과 ventricular depolarization과 관련돼요.'],
  ['2. Electrical signal과 mechanical response', 'Depolarization은 뒤따르는 근육 수축의 전기적 시작 조건이에요. ECG는 전기 신호를 기록하며 valve 위치나 chamber pressure를 직접 측정하지는 않아요.', '같은 심장 박동의 여러 자료를 시간 기준에 맞춰 보면 어떤 변화가 먼저인지 판단할 수 있어요. ECG에서 큰 신호가 나타난다는 이유만으로 항상 높은 혈압이라는 뜻은 아니에요.'],
  ['3. Filling과 두 isovolumetric 구간', 'Filling 동안 atrial pressure가 ventricular pressure보다 높으면 atrioventricular valve가 열려요. 수축 초기에 ventricular pressure가 atrial pressure보다 높아지면 해당 valve가 닫혀요.', 'Ventricular pressure가 aortic pressure를 아직 넘지 않으면 두 valve가 닫힌 동안 압력은 올라가도 volume은 거의 일정해요. Ejection 뒤 두 valve가 다시 닫힌 구간에서는 pressure가 내려가며 volume은 거의 일정해요.'],
  ['4. Ejection과 heart sounds', 'Ventricular pressure가 aortic pressure를 넘으면 aortic valve가 열려 ejection이 가능해요. 압력이 다시 낮아지면 aortic valve가 닫힙니다.', '첫 heart sound는 대체로 atrioventricular valves가 닫힐 때, 둘째 소리는 semilunar valves가 닫힐 때와 관련돼요. 소리, 전위, 압력은 서로 연결된 다른 관찰입니다.']
 ], ['두 압력 차이를 한 번에 보기', 'Left atrium 9, left ventricle 45, aorta 80 mmHg예요. 각 valve를 사이에 둔 두 pressure를 비교하고 ventricle volume이 어떻게 변할지 쓰세요.', '45 > 9여서 mitral valve는 닫히고, 45 < 80이므로 aortic valve도 닫혀요. Volume은 거의 일정해요.', 'Conduction 순서와 pressure differences를 사용해 cardiac cycle의 단계를 읽는다.'], [
  ['대표적인 정상 electrical activation 시작점은?', 'SA node', ['Aortic valve', 'Left ventricle wall 전체', 'Pulmonary vein만'], 'SA node가 정상 rhythm을 시작해요.'],
  ['AV node의 짧은 지연이 돕는 것은?', 'Atria의 활동 뒤 ventricular activation이 일어나는 순서', ['Ventricles가 항상 먼저 수축함', 'Pulmonary veins의 흐름 반전', '혈액의 glucose 증가만'], '신호 전달 순서를 맞추는 데 기여해요.'],
  ['QRS complex가 주로 나타내는 것은?', 'Ventricular depolarization', ['Aortic pressure 자체', 'Mitral valve의 움직임 전체', 'Blood oxygen 자체'], 'ECG의 QRS는 전기 신호예요.'],
  ['Left atrial pressure가 ventricular pressure보다 높을 때 열릴 수 있는 valve는?', 'Mitral valve', ['Aortic valve', 'Pulmonary valve', 'Tricuspid valve'], 'Left atrium에서 left ventricle로 들어가는 valve예요.'],
  ['두 left-sided valves가 닫힌 수축 초기라면?', 'Ventricular pressure는 오를 수 있고 volume은 거의 일정하다.', ['Ejection이 이미 시작됐다.', 'Volume만 빠르게 증가한다.', 'Pressure는 절대 바뀌지 않는다.'], '혈액 유입과 유출이 제한되는 구간이에요.'],
  ['Ventricular pressure 120, aortic pressure 90이라면?', 'Aortic valve가 열릴 수 있다.', ['Aortic valve가 반드시 닫힌다.', 'Tricuspid valve만 열려야 한다.', 'ECG의 P wave가 이 값과 같다.'], 'Ventricle에서 aorta 쪽 압력이 더 높아요.'],
  ['둘째 heart sound와 관련된 사건은?', 'Semilunar valves가 닫힌다.', ['SA node가 멈춘다.', '모든 valves가 동시에 열린다.', 'Pulmonary gas exchange가 멈춘다.'], 'Aortic 및 pulmonary valves의 closure와 관련돼요.'],
  ['ECG만으로 직접 확인하기 어려운 것은?', 'Aortic pressure의 정확한 값', ['Electrical pattern의 시간 순서', 'QRS가 기록됐는지', 'Electrical activity의 반복 간격'], 'Pressure에는 별도의 측정이 필요해요.']
 ]);

anatomyLesson(cardioIndex, 'capillary-exchange', 'Blood Vessels, Pressure & Capillary Exchange',
 'Arteries, veins, capillaries의 구조를 비교하고 tissue fluid가 쌓이는 원인을 구분해요.',
 '같은 시간 동안 tissue fluid의 유입과 배출', 'Fluid (model units per interval)', 24, [
  ['Balanced', 'Filtration 10과 Lymph return 10이 같아요. 단순화한 모형에서 tissue fluid의 net change는 0이에요.', [['Filtration', 10], ['Lymph return', 10]]],
  ['Higher filtration', 'Filtration 18, Lymph return 12예요. Lymph return도 늘었지만 tissue에 6이 더 남아요.', [['Filtration', 18], ['Lymph return', 12]]],
  ['Lower lymph return', 'Filtration 10, Lymph return 4예요. 이번에도 tissue에 6이 남지만 바뀐 경로가 달라요.', [['Filtration', 10], ['Lymph return', 4]]]
 ], [
  ['1. Arteries에서 veins까지', 'Arteries는 심장 밖으로 혈액을 운반하고 arterioles는 저항 조절에 중요해요. Capillaries는 물질 교환이 잘 일어나도록 벽이 얇아요.', 'Veins는 심장 쪽으로 혈액을 돌려보내요. 여러 vein의 valves와 skeletal muscle의 수축은 특히 팔다리에서 혈액이 한 방향으로 돌아가는 데 도움이 돼요.'],
  ['2. Pressure gradient와 resistance', 'Flow는 두 지점 사이의 pressure gradient와 resistance에 영향을 받아요. 다른 조건이 같을 때 arteriole이 좁아지면 resistance가 증가해 downstream flow가 줄어들 수 있어요.', '한 지점의 높은 pressure만 보고 flow를 정할 수는 없어요. 출발점과 도착점의 압력 차이, 그리고 두 지점 사이의 저항을 함께 확인하세요.'],
  ['3. Capillary exchange의 두 방식', 'Oxygen과 일부 solutes는 concentration gradient를 따라 diffusion으로 이동할 수 있어요. Fluid filtration에는 바깥쪽으로 미는 hydrostatic pressure와 plasma proteins 등이 만드는 oncotic pressure 차이가 관여해요.', '이 모형은 지속적으로 여과되는 tissue에서 남는 fluid가 lymph로 회수되는 관계를 단순화했어요. 모든 capillary에서 같은 방식과 양의 exchange가 일어난다고 가정하지 마세요.'],
  ['4. 같은 결과가 다른 경로에서 생길 때', '모형에서 net change는 filtration에서 lymph return을 뺀 값이에요. Filtration이 늘거나 lymph return이 줄어도 같은 accumulation이 나타날 수 있어요.', '실제 관찰에서 edema만 보고 경로를 확정하기 어려워요. Capillary pressure, plasma proteins, permeability, lymph drainage 등의 자료가 가설을 좁히는 데 도움이 돼요.']
 ], ['Net change가 같은 두 사례', 'Higher filtration과 Lower lymph return의 net change를 계산하고, 두 사례를 구분할 추가 측정을 고르세요.', '각각 18−12 = 6, 10−4 = 6이에요. Filtration 또는 lymph flow를 각각 재면 경로의 차이를 확인할 수 있어요.', 'Vessel 구조를 흐름과 교환에 연결하고 fluid accumulation의 가능한 원인을 구분한다.'], [
  ['얇은 벽을 통해 교환이 주로 일어나는 곳은?', 'Capillaries', ['Aorta', 'Vena cava', 'Aortic valve'], '얇은 벽은 exchange 거리를 줄여요.'],
  ['조직에 가는 resistance 조절에서 중요한 곳은?', 'Arterioles', ['Venae cavae만', 'Atrial septum', 'Heart valves만'], 'Arterioles의 diameter가 flow를 바꿀 수 있어요.'],
  ['많은 limb veins의 valves가 돕는 것은?', '심장 방향의 return', ['Blood를 body로 내보내는 aortic ejection', 'Oxygen을 세포에서 합성', 'Capillary pressure를 0으로 유지'], '역방향 흐름을 제한할 수 있어요.'],
  ['같은 pressure gradient에서 resistance가 커지면?', 'Flow가 줄 수 있다.', ['항상 flow가 증가한다.', '모든 pressure가 같아진다.', '모든 veins가 arteries가 된다.'], '같은 차이에서 높은 저항은 이동을 제한해요.'],
  ['Plasma proteins가 만드는 힘과 관련된 것은?', 'Oncotic pressure', ['Electrical conduction', 'Ventilation', 'Glucose storage'], 'Protein 농도 차이는 물의 이동에 영향을 줘요.'],
  ['Filtration 18, Lymph return 12면 net change는?', '+6', ['−6', '+30', '0'], '18에서 12를 빼요.'],
  ['같은 +6을 만드는 다른 자료는?', 'Filtration 10, Lymph return 4', ['Filtration 10, Lymph return 10', 'Filtration 4, Lymph return 10', 'Filtration 12, Lymph return 18'], '10−4 = 6이에요.'],
  ['Edema와 함께 어느 경로가 달라졌는지 보려면?', 'Filtration과 lymph drainage를 구별해 측정한다.', ['조직 크기 하나만으로 확정한다.', 'Lymph 관련 자료를 모두 무시한다.', 'Blood pressure가 언제나 0이라고 가정한다.'], '같은 관찰에 여러 기전이 가능해요.']
 ]);

anatomyLesson(cardioIndex, 'blood-hemostasis', 'Blood Components & Hemostasis',
 'Blood components의 기능을 구분하고 platelet plug와 fibrin stabilization의 순서를 읽어요.',
 '혈관 손상 뒤 두 과정의 가상 시점', 'Activity (model units)', 100, [
  ['Early', 'Platelet plug 35, Fibrin 5예요. 이 시점에는 platelet 반응이 먼저 뚜렷해요.', [['Platelet plug', 35], ['Fibrin', 5]]],
  ['Building', 'Platelet plug 80, Fibrin 40이에요. 두 과정이 겹칠 수 있어요.', [['Platelet plug', 80], ['Fibrin', 40]]],
  ['Stabilized', 'Platelet plug 80, Fibrin 90이에요. Fibrin이 plug 안정화에 기여하는 단계예요.', [['Platelet plug', 80], ['Fibrin', 90]]]
 ], [
  ['1. Plasma와 formed elements', 'Plasma는 물, ions, nutrients, proteins 등을 포함한 액체 부분이에요. Formed elements는 erythrocytes, leukocytes와 platelets를 포함합니다.', 'Erythrocytes의 hemoglobin은 oxygen 운반에 중요해요. Leukocytes는 여러 defense 기능을 맡고 platelets는 혈관 손상 부위의 hemostasis에 관여해요.'],
  ['2. 혈관 반응과 platelet plug', '손상 직후 vessel이 수축해 일시적으로 흐름이 줄 수 있어요. Platelets는 손상된 표면에 부착하고 활성화돼 더 많은 platelets를 불러올 수 있어요.', '이미 활성화된 platelets가 다음 activation을 촉진하는 과정은 positive feedback의 예예요. 혈관이 손상된 부위 중심으로 반응이 조직되는 점도 중요합니다.'],
  ['3. Coagulation과 fibrin', 'Coagulation에 여러 clotting factors가 관여하고, thrombin은 soluble fibrinogen을 fibrin으로 바꾸는 데 기여해요. Fibrin이 network를 이루면 platelet plug를 안정화할 수 있어요.', 'Platelet plug의 크기와 fibrin이 얼마나 형성됐는지는 다른 관찰값이에요. 어느 하나가 높다는 사실만으로 다른 단계가 정상적으로 진행됐다고 확정할 수 없어요.'],
  ['4. 안정화 이후', '혈관이 회복되면 fibrinolysis가 fibrin network를 분해하는 데 관여해요. Hemostasis는 초기 손실을 줄이고 이후 필요에 따라 제거되는 과정까지 연결해 볼 수 있어요.', '가상 그래프의 두 막대는 서로 다른 활동의 상대값이에요. 90과 80을 실제 fibrin 분자와 platelet 개수의 비율로 읽지 마세요.']
 ], ['Platelet과 fibrin의 자료 분리', '두 샘플의 platelet plug는 80으로 같지만 fibrin은 90과 20이라면 어떤 단계를 추가로 확인하나요?', 'Platelet 초기 반응 외에 fibrin formation이나 coagulation 관련 자료를 확인해요. 이 두 수치만으로 어느 factor가 달라졌는지는 확정할 수 없어요.', 'Blood components의 역할을 구분하고 hemostasis의 단계별 자료를 해석한다.'], [
  ['Hemoglobin을 가진 주요 formed element는?', 'Erythrocyte', ['Platelet', 'Fibrin', 'Plasma water'], 'Erythrocyte가 산소를 운반하는 데 중요해요.'],
  ['혈관 손상 부위에 모여 초기 plug를 만드는 역할은?', 'Platelets', ['Erythrocytes만', 'Hemoglobin만', 'Glucose'], 'Platelets가 손상 위치에서 부착하고 활성화돼요.'],
  ['Defense 기능을 맡는 formed elements는?', 'Leukocytes', ['Fibrin strands만', 'Plasma ions만', 'Platelets만'], '여러 leukocytes가 면역 반응에 관여해요.'],
  ['Platelet activation이 다음 activation을 촉진하면?', 'Positive feedback', ['Negative feedback', 'Osmosis만', 'Cardiac output'], '처음의 반응이 연쇄적으로 커져요.'],
  ['Thrombin이 fibrin으로 바꾸는 물질은?', 'Fibrinogen', ['Hemoglobin', 'Glycogen', 'Glucose'], 'Soluble fibrinogen이 fibrin network의 재료가 돼요.'],
  ['Fibrin network의 효과는?', 'Platelet plug의 안정화', ['혈액에서 모든 oxygen 제거', 'Venous valves 열림만', 'SA node의 직접 활성화'], '형성된 plug의 구조를 안정화해요.'],
  ['Stabilized 장면에서 fibrin 값은?', '90', ['5', '40', '80'], '그래프에서 Fibrin 막대를 따로 읽어요.'],
  ['회복 뒤 fibrin network를 제거하는 데 관여하는 과정은?', 'Fibrinolysis', ['Glycolysis', 'Translation', 'Ventilation'], 'Fibrin이 분해돼요.']
 ]);

anatomyLesson(cardioIndex, 'cardiac-output', 'Cardiac Output & Exercise Responses',
 'Heart rate와 stroke volume을 곱해 exercise와 recovery에서 blood flow가 얼마나 달라지는지 비교해요.',
 '단위가 같은 cardiac output으로 비교', 'Cardiac output (L/min)', 16, [
  ['Rest', '72 beats/min × 70 mL/beat = 5.04 L/min이에요.', [['Output', 5.04]]],
  ['Exercise', '120 beats/min × 100 mL/beat = 12.0 L/min이에요.', [['Output', 12]]],
  ['Recovery', '90 beats/min × 80 mL/beat = 7.20 L/min이에요. Rest보다는 높고 Exercise보다는 낮아요.', [['Output', 7.2]]]
 ], [
  ['1. Heart rate와 stroke volume', 'Heart rate는 1분 동안 beat의 수이고 stroke volume은 한 beat에 ventricle이 내보낸 volume이에요. 두 값을 곱하면 단위 시간에 나간 volume인 cardiac output을 구할 수 있어요.', '분당 beat 수와 beat당 mL를 곱하면 mL/min이에요. L/min으로 나타내려면 1000으로 나눠야 해요. 단위부터 적으면 어느 값을 계산했는지 확인하기 쉬워요.'],
  ['2. Stroke volume이 달라지는 이유', 'End-diastolic volume은 filling 뒤 ventricle에 들어 있는 양이고 end-systolic volume은 ejection 뒤 남은 양이에요. 둘의 차이가 stroke volume이에요.', 'Filling에 영향을 주는 venous return과 근육의 contractility 등은 stroke volume에 영향을 줄 수 있어요. Heart rate가 증가해도 filling 시간이 크게 짧아지는 조건에서는 stroke volume이 같은 방향으로 바뀌지 않을 수 있어요.'],
  ['3. Exercise에서 blood flow를 나누기', '운동 중 skeletal muscles의 에너지 요구가 바뀌고, autonomic regulation과 혈관 저항의 변화가 heart output과 조직별 flow에 함께 영향을 줘요.', 'Cardiac output이 올랐다는 사실만으로 모든 organs의 flow가 같은 비율로 늘었다고 말하기 어려워요. 조직별 혈류 배분에는 local resistance의 변화도 중요해요.'],
  ['4. Recovery 자료의 해석', '가상 예에서는 12.0에서 7.20 L/min으로 내려가 rest의 5.04에 가까워져요. 회복량은 초기 peak와 마지막 값의 차이이고 남은 편차는 마지막 값과 rest의 차이예요.', '서로 다른 참가자나 실험을 비교할 때 work rate, 표본 수, 운동 직후 측정 시각과 단위를 맞춰요. 한 시점의 값만으로 recovery rate를 일반화하기 어려워요.']
 ], ['Recovery에서 편차 계산', 'Exercise에서 Recovery까지 cardiac output은 얼마나 줄었고, Recovery에서 Rest보다 여전히 얼마나 높나요?', '12.0−7.20 = 4.80 L/min만큼 줄었고, 7.20−5.04 = 2.16 L/min만큼 높아요.', 'Heart rate와 stroke volume으로 cardiac output을 계산하고 회복량을 해석한다.'], [
  ['Cardiac output 계산은?', 'Heart rate × stroke volume', ['Heart rate ÷ stroke volume', 'Stroke volume − heart rate', 'Systolic pressure × pH'], 'Beat 수와 beat당 volume을 곱해요.'],
  ['Stroke volume의 계산은?', 'End-diastolic volume − end-systolic volume', ['End-systolic volume − end-diastolic volume', '두 값의 합', 'Heart rate만'], '채워진 양에서 수축 이후 남은 양을 빼요.'],
  ['120 beats/min과 100 mL/beat의 결과는?', '12 L/min', ['120 L/min', '1.2 L/min', '1200 L/min'], '12000 mL/min을 1000으로 나눠요.'],
  ['90 beats/min과 80 mL/beat의 결과는?', '7.20 L/min', ['0.72 L/min', '8.00 L/min', '17.0 L/min'], '7200 mL/min은 7.20 L/min이에요.'],
  ['Exercise에서 Recovery까지 감소량은?', '4.80 L/min', ['2.16 L/min', '7.20 L/min', '6.96 L/min'], '12.0에서 7.20을 빼요.'],
  ['Recovery가 Rest보다 높은 정도는?', '2.16 L/min', ['4.80 L/min', '5.04 L/min', '0 L/min'], '7.20에서 5.04를 빼요.'],
  ['Cardiac output이 증가했다고 항상 판단할 수 없는 것은?', '모든 organ의 flow가 같은 비율로 늘었다.', ['분당 나가는 총 혈액량이 늘었다.', '계산에 두 항목이 쓰였다.', 'mL를 L로 환산할 수 있다.'], '기관별 flow는 저항과 조절에 따라 달라져요.'],
  ['Recovery 비교에서 맞출 조건은?', '운동 강도와 운동 뒤 측정 시각', ['모든 결과값', '참가자의 이름 길이', '단위를 각기 다르게 바꾸기'], '조건 차이와 관찰 결과를 구분해요.']
 ]);

foundationCheckpoints['cardiac-output'] = {
 prompt: '새 가상 참가자의 rest는 70 beats/min과 70 mL/beat, recovery는 100 beats/min과 75 mL/beat예요. 분당 output을 계산하세요. Left ventricle에서 나간 혈액이 폐를 거쳐 left atrium에 돌아올 때까지 주요 chambers와 vessels를 쓰고, output만으로 근육의 flow를 확정할 수 있는지 설명하세요.',
 solution: 'Rest 4.90 L/min, recovery 7.50 L/min이에요. Left ventricle → aorta → systemic vessels → venae cavae → right atrium → right ventricle → pulmonary arteries → lungs → pulmonary veins → left atrium 순서예요. 전체 output만으로 특정 근육의 flow는 확정할 수 없고 지역별 flow 또는 배분 자료가 필요해요.',
 rubric: '5점 · 두 output 각 1점, systemic과 pulmonary 경로 각 1점, 조직별 flow 자료의 한계 1점.'
};

function drawCardiovascularDiagram([stage], ctx, text, line, dot) {
  const ink = '#193c48';
  ctx.fillStyle = '#eff7f7';
  ctx.fillRect(0, 0, 430, 280);
  text('Pulmonary and systemic circulation', 24, 31, ink, 19);
  const nodes = [[82, 145, 'Right heart'], [214, 75, 'Lungs'], [348, 145, 'Left heart'], [214, 215, 'Body']];
  line([...nodes, nodes[0]].map(([x, y]) => [x, y]), '#839aab', 3);
  const routes = [
    [[214, 215], [82, 145]],
    [[82, 145], [214, 75], [348, 145]],
    [[348, 145], [214, 215]]
  ];
  line(routes[stage], stage === 0 ? '#345bac' : '#aa3754', 6);
  text('↗', 130, 100, ink, 21);
  text('↘', 279, 100, ink, 21);
  text('↙', 275, 194, ink, 21);
  text('↖', 128, 194, ink, 21);
  nodes.forEach(([x, y, label], i) => {
    dot(x, y, 12, i === stage ? '#782b72' : '#5c7987');
    text(label, x - 35, y + 33, ink, 14);
  });
  text(['Body → right heart', 'Right heart → lungs → left heart', 'Left heart → body'][stage], 24, 271, ink, 15);
}
