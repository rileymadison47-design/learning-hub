'use strict';

const respirationSource = ['OpenStax · Cellular Respiration', 'https://openstax.org/books/biology-2e/pages/7-introduction'];
const enzymeSource = ['OpenStax · Enzymes', 'https://openstax.org/books/biology-2e/pages/6-5-enzymes'];
const organelleSource = ['OpenStax · Eukaryotic Cells', 'https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells'];
Object.assign(anatomyReferences, {
  'atp-production': [respirationSource],
  'enzyme-regulation': [enzymeSource],
  'organelles-pathways': [organelleSource],
  'tissue-identification': [['OpenStax · Epithelial Tissue', openStaxAnatomy + '4-2-epithelial-tissue']]
});

anatomyLesson(0, 'atp-production', 'ATP Production & Cellular Respiration',
  'Glucose에서 옮겨 온 에너지가 ATP에 이르기까지 각 단계의 위치와 역할을 추적해요.',
  'Oxygen 공급이 줄어들면 ATP는 어디에서 나올까?', 'ATP production (relative rate)', 100, [
    ['Oxygen available', '이 가상 cell에서 substrate-level phosphorylation은 10, oxidative phosphorylation은 80이에요.', [['Substrate-level', 10], ['Oxidative', 80]]],
    ['Oxygen limited', 'Substrate-level phosphorylation은 15, oxidative phosphorylation은 30이에요. 전체는 90에서 45로 줄었어요.', [['Substrate-level', 15], ['Oxidative', 30]]],
    ['No oxygen', '이 모델에서는 oxidative phosphorylation이 0이에요. Glycolysis와 lactate fermentation이 이어지면서 substrate-level phosphorylation은 20이에요.', [['Substrate-level', 20], ['Oxidative', 0]]]
  ], [
    ['1. Glycolysis · cytosol', '한 glucose에서 두 pyruvate가 만들어져요. ATP를 먼저 소비하고 나중에 더 많이 만들어 net ATP가 생겨요. 이 단계에서는 enzyme이 phosphate를 ADP로 직접 옮기는 substrate-level phosphorylation이 일어납니다.', 'Glucose의 에너지가 모두 ATP로 옮겨가는 것은 아니에요. 일부는 pyruvate에 남고 일부는 NADH에 전달돼요. NADH는 다음 단계에 electron을 전달할 수 있는 형태예요.'],
    ['2. Pyruvate oxidation과 citric acid cycle · mitochondrial matrix', 'Pyruvate가 acetyl-CoA로 바뀌면서 CO₂와 NADH가 생겨요. Citric acid cycle에서도 CO₂가 나오고 NADH와 FADH₂가 만들어져요. 이 단계의 중요한 산물은 electron을 옮기는 분자입니다.', 'CO₂가 생성되는 위치와 oxygen이 사용되는 위치를 구별하세요. Citric acid cycle에서는 CO₂가 나와도, oxygen이 electron을 최종적으로 받는 단계는 electron transport chain입니다.'],
    ['3. Oxidative phosphorylation · inner mitochondrial membrane', 'Electron transport chain이 electron의 이동과 proton의 이동을 연결합니다. Proton이 쌓인 쪽에서 다시 ATP synthase를 통해 흐를 때 그 흐름이 ATP 합성과 연결돼요. Oxygen은 이 chain의 final electron acceptor가 되고 water 형성에 참여합니다.', 'Inner mitochondrial membrane이 proton gradient를 유지하지 못하면 electron transport와 ATP production의 연결이 약해져요. 위치를 외우는 데서 한 걸음 더 나아가 막 양쪽이 왜 구분돼야 하는지 설명해 보세요.'],
    ['4. Lactate fermentation · NAD⁺ 재생', 'Oxygen이 부족하면 해당 조건의 oxidative phosphorylation이 줄어들 수 있어요. Lactate fermentation은 NADH에서 NAD⁺를 재생해 glycolysis가 이어지도록 돕습니다. 이 경로에서 lactate가 생기는 단계 자체는 ATP를 직접 만들지 않아요.', '그래프는 상대적인 속도를 보여주는 가상 모델이에요. 80을 glucose 한 분자당 ATP 80개로 읽으면 단위가 달라져요. 각 단계의 위치, 직접 쓰는 물질, 관찰한 속도를 따로 적어 보세요.']
  ], ['두 생산 경로의 합계 비교', 'Oxygen limited와 No oxygen의 전체 ATP production을 계산하세요. No oxygen에서 substrate-level phosphorylation이 계속될 수 있는 이유를 설명하세요.', '각각 45와 20이에요. Lactate fermentation이 NAD⁺를 재생하면 glycolysis에서 ATP를 계속 만들 수 있어요.', 'ATP를 직접 만드는 반응과 NAD⁺를 재생하는 반응을 구분한다.'], [
    ['Glycolysis가 일어나는 곳은?', 'Cytosol', ['Mitochondrial matrix', 'Nucleus', 'Golgi apparatus'], 'Glycolysis는 cytosol에서 일어나요.'],
    ['Substrate-level phosphorylation의 특징은?', 'Phosphate를 ADP로 직접 전달한다.', ['Oxygen에 electron을 직접 전달한다.', 'Proton이 ATP synthase를 통과한다.', 'CO₂를 glucose로 바꾼다.'], 'Enzyme이 반응물의 phosphate를 ADP에 직접 옮겨요.'],
    ['Citric acid cycle에서 생성되는 것은?', 'CO₂와 electron carriers', ['Oxygen과 glycogen', 'Lactate만', 'DNA와 ribosome'], 'CO₂가 나가고 NADH와 FADH₂에 electron이 전달돼요.'],
    ['Electron transport chain에서 oxygen의 역할은?', 'Final electron acceptor', ['Phosphate donor', 'ATP synthase의 구성 단위', 'Glycolysis의 첫 산물'], 'Oxygen은 chain 끝에서 electron을 받아요.'],
    ['Proton gradient가 크게 줄면 직접 영향받는 것은?', 'ATP synthase를 통한 ATP 합성', ['DNA base pairing', 'mRNA splicing', 'Glycolysis의 세포 내 위치'], 'Proton 흐름이 ATP 합성과 연결됩니다.'],
    ['Lactate fermentation이 glycolysis를 돕는 이유는?', 'NAD⁺를 재생한다.', ['Oxygen을 생성한다.', 'ATP를 이 반응에서 직접 만든다.', 'CO₂를 pyruvate로 바꾼다.'], 'Glycolysis에는 사용 가능한 NAD⁺가 필요해요.'],
    ['Oxygen limited 모델의 전체 ATP production은?', '45 relative units', ['15 relative units', '30 relative units', '90 relative units'], '15와 30을 더해요.'],
    ['그래프의 80이 뜻하는 것은?', '가상 모델의 상대 생산 속도', ['Glucose당 ATP 80개', 'Oxygen 분자 80개', '미토콘드리아 80개'], '축의 단위는 relative rate예요.']
  ]);

anatomyLesson(0, 'enzyme-regulation', 'Enzyme Regulation & Experimental Controls',
  'Substrate 농도를 바꿔 보며 inhibition 모델과 실험 설계를 함께 검토해요.',
  'Substrate를 늘리면 inhibitor의 영향이 사라질까?', 'Initial rate (relative units)', 100, [
    ['Low substrate', 'No inhibitor는 30, With inhibitor는 10이에요.', [['No inhibitor', 30], ['With inhibitor', 10]]],
    ['Medium substrate', 'No inhibitor는 70, With inhibitor는 40이에요.', [['No inhibitor', 70], ['With inhibitor', 40]]],
    ['High substrate', 'No inhibitor는 95, With inhibitor는 92예요. 두 조건의 속도 차이가 3으로 좁아졌어요.', [['No inhibitor', 95], ['With inhibitor', 92]]]
  ], [
    ['1. Lock-and-key와 induced fit', 'Lock-and-key 모델은 일부 substrate만 active site에 맞는다는 점을 강조해요. Induced fit 모델은 결합 중 enzyme과 substrate의 모양이 달라질 수 있음을 보여줘요.', '그림이 딱딱한 퍼즐처럼 표현된다면 specificity는 설명하기 쉬워도 움직이는 분자의 모습을 보여주기는 어려워요. 어떤 설명이 실제로 필요한지 먼저 정하면 모델의 장단점을 비교할 수 있어요.'],
    ['2. Cofactors, coenzymes와 regulation', '일부 enzyme은 cofactors의 도움을 받아요. 일부 cofactors는 금속 ion이고, coenzyme은 organic cofactor입니다. NAD⁺는 electron을 받아 NADH가 될 수 있는 예예요.', 'Allosteric regulation에서는 물질이 active site와 다른 위치에 결합해 enzyme의 활동을 바꿔요. Feedback inhibition에서는 경로의 산물이 앞 단계 enzyme의 활동을 낮춰 산물이 계속 쌓이는 것을 줄일 수 있어요.'],
    ['3. Competitive inhibition의 예상 자료', 'Competitive inhibitor가 active site를 두고 substrate와 경쟁하면 substrate 농도가 낮은 조건에서 초기 속도 차이가 커질 수 있어요. 충분히 높은 substrate에서는 경쟁에서 substrate가 차지하는 비중이 커져 두 속도가 가까워질 수 있어요.', '이 그래프와 일치하는 설명일 뿐, 막대 세 쌍만으로 binding site를 확정할 수는 없어요. 어떤 inhibitor 효과는 substrate를 늘려도 큰 차이가 남을 수 있으므로 여러 농도에서 다시 비교해요.'],
    ['4. 공정하게 비교하기', '각 substrate 농도에서 enzyme 양, pH, temperature와 측정 시간을 맞춰요. Inhibitor가 들어간 조건과 들어가지 않은 조건을 같은 단위로 기록하고, 독립 반복에서 변동을 확인합니다.', 'Initial rate는 그래프 초반의 기울기에서 얻어요. 뒤쪽에서 substrate 감소나 product 축적이 나타날 수 있으므로 처리 조건마다 나중 시점의 총 product를 그대로 비교하면 다른 질문에 답하게 돼요.']
  ], ['자료를 보고 후속 실험 설계하기', '세 조건의 속도 차이를 계산하세요. Competitive inhibition 모델에 맞는지 설명한 뒤, 고정해야 하는 조건 두 가지와 반복 측정의 목적을 쓰세요.', '차이는 20, 30, 3이에요. 높은 substrate에서 차이가 좁아져 모델과 맞지만 binding site는 확정할 수 없어요. 예를 들어 pH와 enzyme 양을 고정하고 독립 반복으로 변동을 확인해요.', '속도 자료에서 inhibition의 가능한 설명을 고르고 공정한 비교를 설계한다.'], [
    ['Induced fit 모델이 추가로 설명하는 것은?', '결합하면서 모양이 달라질 수 있다.', ['모든 substrate의 분자량이 같다.', 'Enzyme이 없어도 항상 같은 속도다.', 'Active site가 없는 경우만 설명한다.'], '결합에 따른 모양 변화를 표현해요.'],
    ['Coenzyme의 분류는?', 'Organic cofactor', ['모든 metal ion', 'Type of tissue', '종류에 관계없는 모든 substrate'], 'Coenzyme은 enzyme을 돕는 organic molecule입니다.'],
    ['경로의 마지막 product가 앞 enzyme의 활동을 줄이면?', 'Feedback inhibition', ['Exocytosis', 'Osmosis', 'Transcription'], '경로의 산물이 앞 단계의 활동을 조절해요.'],
    ['낮은 substrate에서 두 속도의 차이는?', '20', ['10', '30', '40'], '30에서 10을 빼요.'],
    ['높은 substrate에서 격차가 크게 줄었어요. 해석은?', 'Competitive inhibition과 일치하지만 추가 근거가 필요하다.', ['Binding site가 확정됐다.', '모든 inhibitor가 같은 방식이다.', 'Enzyme 양이 반드시 늘었다.'], '속도 자료는 가능한 설명을 좁혀 줍니다.'],
    ['두 조건에서 pH도 다르면 생기는 문제는?', '속도 차이의 원인을 분리하기 어렵다.', ['pH가 자동으로 같아진다.', '그래프의 축이 필요 없다.', '반복 측정이 금지된다.'], 'pH도 enzyme activity에 영향을 줄 수 있어요.'],
    ['Initial rate는 어떤 자료에서 구하나요?', '반응 초반 product–time 그래프의 기울기', ['마지막 product의 색만', '반응이 끝난 뒤 용기 크기', '처음 pH의 숫자만'], '초반에 unit time당 product 증가량을 구해요.'],
    ['독립 반복을 하는 이유는?', '결과의 변동과 재현성을 확인한다.', ['모델의 가정을 참으로 만든다.', '대조 조건을 없앤다.', '항상 결과를 같게 만든다.'], '독립 관측 사이의 차이를 확인할 수 있어요.']
  ]);

anatomyLesson(1, 'organelles-pathways', 'Organelles & Protein Trafficking',
  '분비되는 Protein을 따라가며 organelle의 위치와 기능을 연결해요.',
  'Secreted protein의 경로', '', 0, [
    ['Rough ER', 'Ribosome이 Protein을 만들고 새 Protein이 Rough ER로 들어갑니다. Protein이 접히고 일부 처리가 시작돼요.', [0]],
    ['Golgi apparatus', 'Transport vesicle이 Protein을 Golgi apparatus로 가져가요. Golgi에서 Protein을 수정하고 어디로 보낼지 분류할 수 있어요.', [1]],
    ['Plasma membrane', 'Secretory vesicle이 plasma membrane과 합쳐지고 Protein이 밖으로 방출됩니다. 이 단계는 exocytosis예요.', [2]]
  ], [
    ['1. Nucleus와 Ribosome', 'Nucleus는 DNA를 보관하는 구획이에요. 여기서 만들어진 mRNA는 nuclear pore를 통해 cytosol로 이동할 수 있어요. Ribosome은 mRNA를 읽어 amino acids를 연결합니다.', 'Free ribosomes와 Rough ER에 붙은 ribosomes는 똑같은 종류의 기계를 다른 위치에서 사용하는 것으로 생각할 수 있어요. Protein에 있는 signal이 합성 중 Ribosome을 Rough ER로 이끄는 데 관여할 수 있어요.'],
    ['2. ER, Golgi apparatus, Vesicle', 'Rough ER에서는 일부 Protein의 folding과 처리가 시작돼요. Smooth ER은 lipid 합성 등 다른 일을 맡아요. Transport vesicle이 membrane으로 둘러싸인 화물을 다음 구획에 전달합니다.', 'Golgi apparatus는 화물을 받아 수정하고 여러 목적지로 분류해요. 분비될 Protein을 담은 vesicle이 plasma membrane에 도착해 합쳐지면 화물이 밖으로 나와요.'],
    ['3. Mitochondrion과 Lysosome', 'Mitochondrion은 일부 단계에서 ATP 생산에 기여해요. Lysosome은 내부의 enzyme을 사용해 일부 세포 성분과 들여온 물질을 분해하고 재활용에 필요한 작은 단위를 돌려보낼 수 있어요.', '구획의 역할을 장소와 연결해 보세요. Lysosome 내부와 cytosol은 서로 다른 화학적 환경을 유지할 수 있어요. 이 차이 덕분에 서로 다른 반응이 한 cell 안에서 일어날 수 있습니다.'],
    ['4. 자료에서 막힌 단계 찾기', '가상 관찰에서 Protein이 Rough ER에 쌓이고 Golgi와 cell 밖에서는 줄었다고 해요. ER에서 Golgi로 가는 이동이 줄었을 가능성이 있어요. 새 Protein이 어느 구획에서 얼마나 오래 남는지 시간별로 확인하면 경로를 좁힐 수 있습니다.', '한 위치에서 많은 양이 보이는 것은 그 위치에서 많이 만들어졌거나, 그 다음 단계로 이동이 느리거나, 분해가 덜 됐기 때문일 수 있어요. 서로 다른 시점의 분포를 비교해 보세요.']
  ], ['경로를 가리고 다시 그리기', '세 장면을 순서대로 본 다음, Rough ER 뒤에 있는 두 장소를 그림 없이 쓰세요. 마지막 vesicle fusion이 멈추면 Protein이 어디에 쌓일 수 있을지도 예측하세요.', 'Golgi apparatus, plasma membrane 순서예요. 마지막 fusion이 막히면 Secretory vesicle 안에 Protein이 쌓일 수 있어요.', 'Organelle의 기능을 연결해 secreted protein의 경로를 설명한다.'], [
    ['mRNA의 정보를 amino acid sequence로 읽는 구조는?', 'Ribosome', ['Lysosome', 'Golgi apparatus', 'Nuclear pore'], 'Translation은 ribosome에서 진행돼요.'],
    ['새 secreted protein이 처음 들어가는 구획은?', 'Rough ER', ['Lysosome', 'Mitochondrial matrix', 'Nucleus'], '이 사례에서 새 Protein은 Rough ER 경로로 들어가요.'],
    ['Protein 화물의 수정과 분류에 관여하는 곳은?', 'Golgi apparatus', ['Nuclear pore', 'Nucleolus', 'Mitochondrial matrix'], 'Golgi apparatus는 화물의 목적지별 분류에 관여해요.'],
    ['Membrane fusion으로 화물을 내보내는 과정은?', 'Exocytosis', ['Endocytosis', 'Glycolysis', 'Osmosis'], 'Secretory vesicle과 plasma membrane이 합쳐져요.'],
    ['분해와 재활용에 관여하는 구획은?', 'Lysosome', ['Rough ER의 ribosome', 'Golgi의 모든 면', 'Nuclear pore'], 'Lysosome의 enzyme들이 물질을 분해해요.'],
    ['Inner mitochondrial membrane에서 일어나는 것과 관련 있는 과정은?', 'Oxidative phosphorylation', ['Translation의 모든 단계', 'Exocytosis에서의 최종 fusion', 'RNA splicing'], 'Electron transport와 ATP synthase가 이 membrane에 있어요.'],
    ['새 Protein이 Rough ER에 늘고 Golgi에서 줄었어요. 가능한 설명은?', 'ER에서 Golgi로 전달이 느려졌다.', ['Plasma membrane까지 전달이 반드시 빨라졌다.', '모든 Protein이 이미 cell을 나갔다.', 'Golgi에서 만들어진 mRNA가 늘었다.'], '첫 구획에서 다음 구획으로 전달이 감소하면 이런 분포가 나타날 수 있어요.'],
    ['Protein이 한 시점에서 많이 보인다는 자료에 더해 무엇을 조사하나요?', '여러 시점의 구획별 분포', ['Organelle의 이름 길이', '한 사진의 색상만 바꾸기', '자료 단위 지우기'], '시간별로 이동하는 양상을 확인할 수 있어요.']
  ]);

anatomyLesson(1, 'tissue-identification', 'Tissue Identification & Structure–Function',
  '형태가 다른 epithelial tissues의 단면을 보고 보호와 교환에 적합한 구조를 찾아요.',
  'Epithelial tissue의 단면 비교', '', 0, [
    ['Simple squamous', '납작한 cell 한 층이 있어요. 짧은 확산 경로가 필요한 곳과 연결해서 생각해 보세요.', [0]],
    ['Simple columnar', '길쭉한 cell 한 층이 있어요. 그림의 lumen 쪽에는 흡수 면적을 늘리는 microvilli가 있어요.', [1]],
    ['Stratified squamous', 'Cell이 여러 층이며 lumen 쪽 가장 위 cell이 납작해요. 여러 층은 물리적 마찰이 있는 표면을 보호할 수 있어요.', [2]]
  ], [
    ['1. Microscopy 단면을 읽는 순서', '먼저 빈 공간 또는 표면을 찾고 lumen 쪽과 아래 조직 쪽을 나눠요. 그 다음 cell layers를 세고 표면 cell의 모양을 봅니다. Stratified라는 이름은 여러 층이라는 뜻이에요.', '비뚤어진 단면 하나로 정확한 층 수를 세기 어려울 수 있어요. 여러 field of view를 비교하고 basal 쪽 경계가 보이는 구역을 고르세요.'],
    ['2. Simple squamous와 diffusion', 'Simple squamous epithelium은 납작한 cell 한 층으로 이루어져요. 짧은 이동 거리가 중요한 장소에서 이 구조를 찾을 수 있어요. 예를 들어 alveolar surface에는 gas exchange를 돕는 매우 얇은 부분이 있습니다.', '얇은 모양은 빠른 교환에 유리할 수 있지만 실제 exchange rate는 면적, gradient, 혈류 등과도 관련돼요. 모양 관찰과 실제 기능 측정을 구분하세요.'],
    ['3. Simple columnar와 absorption', 'Intestine에서는 tall cells로 이루어진 simple columnar epithelium이 나타나요. 일부 세포의 apical surface에 있는 microvilli는 membrane surface area를 늘려 줘요.', 'Microvilli는 같은 cell 표면의 작은 돌기이고 villus는 여러 cell과 조직이 함께 만든 구조예요. 둘 모두 표면적과 관련 있지만 어느 규모를 그린 그림인지 확인해야 해요.'],
    ['4. Stratified squamous와 protection', '여러 cell layer가 있는 stratified squamous epithelium은 표면 마찰이 있는 곳에 적합할 수 있어요. 가장 위쪽 cell의 모양을 기준으로 이름을 붙이므로, 아래쪽 cell이 둥글어 보여도 표면 위치를 먼저 확인해요.', '처음 보는 단면에서 기능을 판단하려면 관찰 두 가지를 근거로 말해 보세요. 예를 들어 여러 층과 납작한 표면 cell을 확인한 뒤 물리적 보호와 연결합니다.']
  ], ['처음 보는 단면에서 근거 두 가지 찾기', '정체를 가린 조직에 여러 층과 납작한 표면 cell이 있어요. 이름과 예상 기능을 적고, 확신을 높일 추가 관찰을 고르세요.', 'Stratified squamous이고 마찰에 대한 보호가 예상돼요. 경계가 선명한 다른 단면에서도 표면 모양과 층을 확인할 수 있어요.', 'Cell layers와 표면 cell 모양을 근거로 epithelial tissue를 구분한다.'], [
    ['단면을 읽을 때 먼저 찾을 위치는?', 'Lumen 또는 노출된 surface', ['세포의 모든 DNA', '가장 진한 염색 부분만', '어디서나 같은 중앙점'], '표면과 아래 방향을 정해야 층과 모양을 비교할 수 있어요.'],
    ['얇고 납작한 cell 한 층의 이름은?', 'Simple squamous', ['Simple columnar', 'Stratified squamous', 'Muscle tissue'], '한 층이며 표면 cell이 납작합니다.'],
    ['Alveolar surface의 얇은 부분이 돕는 것은?', 'Gas diffusion', ['물리적 마찰 최대화', 'ATP storage', 'DNA replication만'], 'Diffusion 경로를 짧게 하는 구조예요.'],
    ['Microvilli의 주요 구조적 효과는?', 'Apical surface area 증가', ['세포 층을 여러 겹으로 추가', 'Cell 수 감소', 'Lumen이 항상 없어짐'], '한 cell 표면의 돌기로 막 면적이 늘어나요.'],
    ['Villus와 microvillus를 구별하는 기준은?', '여러 cell이 만든 구조와 한 cell 표면의 돌기', ['이름에 따라 둘 다 같은 구조', '둘 다 항상 조직 바깥에만 있음', '큰 구조가 항상 microvillus'], '관찰하는 크기와 구조가 다릅니다.'],
    ['Stratified squamous의 모양을 판단하는 cell은?', '표면 cell', ['아래쪽 cell만', '가운데 cell만', '다른 장기의 cell'], 'Stratified epithelia는 surface cell의 모양으로 분류해요.'],
    ['비스듬한 단면에서 층 구분이 애매하면?', '다른 field of view와 경계를 함께 본다.', ['가장 어두운 점을 층으로 센다.', '기능만 추측하고 분류를 확정한다.', '모든 조직을 한 층으로 본다.'], '다른 관찰에서 같은 모양과 층이 반복되는지 확인해요.'],
    ['여러 층의 납작한 표면이 시사하는 기능은?', '마찰에 대한 보호', ['최단 확산 경로', '모든 Protein의 synthesis', 'Vesicle이 없는 흡수'], '여러 층이 표면의 마찰을 견디는 데 도움이 될 수 있어요.']
  ]);

const foundationCheckpoints = {
  'enzyme-regulation': {
    prompt: '새 실험에서 pH 6의 초기 속도는 14, 15, 16이고 pH 8에서는 25, 27, 26이에요. Mean을 구하고, pH 8이 absolute optimum이라는 결론을 평가하세요. 추가 실험에서 바꿀 조건과 유지할 조건을 각각 적으세요.',
    solution: 'Mean은 15와 26이에요. 두 pH 중 pH 8에서 빨랐지만 optimum은 아직 알 수 없어요. pH 8 전후를 더 촘촘히 비교하고 temperature, substrate, enzyme 양을 맞추세요.',
    rubric: '3점 · 두 Mean 계산 1점, 두 조건으로는 optimum을 확정할 수 없는 이유 1점, 유효한 후속 조작과 통제 1점.'
  },
  'tissue-identification': {
    prompt: '가상 조직 A는 길쭉한 cell 한 층과 apical microvilli가 있고, B는 납작한 표면 cell 아래에 여러 층이 있어요. 각 조직을 분류하고 흡수에 더 적합한 쪽의 근거를 두 가지 쓰세요. Substance가 A를 가로지르려면 어느 두 면을 지나야 하나요?',
    solution: 'A는 simple columnar, B는 stratified squamous예요. A에는 surface area를 늘리는 microvilli가 있고 cell 한 층이 교환 경로를 이뤄요. 먼저 apical surface, 다음에 basolateral surface를 지나야 해요.',
    rubric: '3점 · 두 tissue 분류 1점, 흡수 구조 근거 두 가지 1점, 지나가는 membrane 두 면을 순서대로 설명 1점.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const checkpoint = foundationCheckpoints[lesson.theme];
  if (!checkpoint) return;
  const panel = document.createElement('aside');
  panel.className = 'study-guided';
  const title = document.createElement('h3');
  title.textContent = '단원 종합 연습';
  const prompt = document.createElement('p');
  prompt.textContent = checkpoint.prompt;
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '풀이와 채점 기준 보기';
  const solution = document.createElement('p');
  solution.textContent = checkpoint.solution;
  const rubric = document.createElement('p');
  rubric.textContent = checkpoint.rubric;
  details.append(summary, solution, rubric);
  panel.append(title, prompt, details);
  document.getElementById('worksheet').append(panel);
});

anatomyReferences['molecule-structure'] = [organicCompounds];
anatomyReferences['osmosis-investigation'] = [cellMembrane];

anatomyLesson(0, 'molecule-structure', 'Molecular Structure, Bonds & Hydrolysis',
  '분자의 구성 단위와 결합을 비교하고, hydrolysis가 일어난 뒤 어떤 산물을 찾아야 하는지 판단해요.',
  'Starch가 분해될 때 분자 수 비교', 'Count in a simplified model', 16, [
    ['Start', '모델은 glucose 단위 12개가 연결된 선형 사슬 하나로 시작해요. Free glucose는 0개예요.', [['Fragments', 1], ['Free glucose', 0]]],
    ['Partial hydrolysis', '결합 세 개가 끊어져 길이 5, 4, 2, 1의 조각이 되었어요. 단일 glucose를 포함해 조각은 4개예요.', [['Fragments', 4], ['Free glucose', 1]]],
    ['Complete hydrolysis', '나머지 결합 8개도 끊어졌어요. 조각 12개 모두 free glucose입니다.', [['Fragments', 12], ['Free glucose', 12]]]
  ], [
    ['1. Carbohydrates · 결합 위치와 가지', 'Glucose는 monosaccharide이고 두 단위 사이에 glycosidic bond가 생길 수 있어요. Starch에는 사슬이 거의 가지 없는 형태와 가지가 있는 형태가 있고, glycogen은 가지가 많은 저장 carbohydrate예요.', '같은 glucose 단위로 이루어진 cellulose도 결합 배치가 달라요. 사람의 starch 분해 enzyme이 cellulose의 결합을 같은 방식으로 끊을 수 없다는 점은 단위의 종류만으로 기능을 설명하기 어렵다는 예예요.'],
    ['2. Lipids · 저장과 bilayer', 'Triglyceride에는 glycerol과 fatty acid 세 개가 ester bonds로 연결돼요. 흔한 membrane phospholipid는 두 hydrophobic tails와 phosphate를 포함한 hydrophilic head를 가져요.', 'Water 안에서 head와 tail이 자리 잡는 방식이 bilayer 형성에 중요해요. Cis unsaturated fatty acid의 굽은 형태는 인접한 tails가 촘촘히 배열되는 정도에도 영향을 줄 수 있어요.'],
    ['3. Proteins와 nucleic acids', 'Amino acids는 peptide bonds로 연결되고, 순서와 주변 환경은 Protein의 folding에 영향을 줘요. Denaturation으로 folding이 달라져도 peptide bonds가 모두 끊기는 것은 아니에요.', 'Nucleotides는 phosphodiester bonds로 이어져 DNA나 RNA의 backbone을 이룹니다. DNA의 두 사슬 사이에서 상보적인 bases가 이루는 hydrogen bonds는 backbone의 결합과 구별하세요.'],
    ['4. Dehydration synthesis와 hydrolysis의 수지', '간단한 결합 모델에서 두 단위를 잇는 dehydration synthesis는 water의 형성을, 결합 하나를 끊는 hydrolysis는 water의 사용을 동반해요. 가지 없는 사슬에서 단위가 12개라면 연결 결합은 11개예요.', '결합 세 개가 끊어지면 조각이 네 개가 되지만 free glucose가 반드시 네 개라는 뜻은 아니에요. 그래프에서 Free glucose는 Fragments에 포함되므로 두 막대를 더하면 중복 계산이 됩니다.']
  ], ['두 enzyme 결과 비교', 'Enzyme A 처리 후 길이 4와 8의 두 조각, B 처리 후 길이 1과 11의 두 조각을 얻었어요. 끊어진 결합 수와 free glucose 수를 각각 비교하세요.', '둘 다 결합 1개가 끊어졌어요. A는 free glucose가 0개, B는 1개예요. 절단 위치에 따라 산물이 달라져요.', 'Biological molecule의 구성 단위와 결합 유형을 연결하고 hydrolysis 산물을 추론한다.'], [
    ['Glucose 두 단위 사이에 형성되는 결합은?', 'Glycosidic bond', ['Peptide bond', 'Phosphodiester bond', '두 가닥 사이의 hydrogen bond'], 'Carbohydrate의 단위 사이에 glycosidic bond가 생길 수 있어요.'],
    ['Cellulose와 starch가 모두 glucose로 구성돼도 성질이 다른 이유는?', 'Glucose를 연결하는 결합의 배치가 다르다.', ['Cellulose에만 amino acids가 있다.', 'Starch에만 ester bonds가 있다.', '둘은 항상 같은 경로로 소화된다.'], '연결 방식이 전체 구조와 enzyme 작용에 영향을 줘요.'],
    ['Triglyceride의 구성은?', 'Glycerol과 fatty acids 세 개', ['Glucose 세 개와 phosphate', 'Amino acids 세 개', 'Nucleotides와 glycerol'], 'Fatty acids가 glycerol에 ester bonds로 결합해요.'],
    ['Bilayer를 만드는 데 도움이 되는 phospholipid의 성질은?', 'Hydrophilic head와 hydrophobic tails를 모두 갖는다.', ['Head와 tails가 모두 강한 전하를 띤다.', '모든 부분이 water를 피한다.', 'Peptide bonds가 두 가닥을 잇는다.'], 'Water와 상호작용하는 부분과 피하는 부분이 함께 있어요.'],
    ['Protein의 folding이 풀려도 남을 수 있는 결합은?', 'Peptide bonds', ['DNA 사슬 사이의 모든 결합', 'Glucose의 glycosidic bonds만', 'RNA의 모든 backbone 결합'], 'Denaturation이 amino acid 사슬의 절단을 뜻하지는 않아요.'],
    ['DNA backbone에서 nucleotide 사이를 잇는 결합은?', 'Phosphodiester bond', ['Peptide bond', 'Glycosidic bond만', '두 사슬 사이의 hydrogen bond'], 'Phosphodiester bonds가 한 사슬의 backbone에 있어요.'],
    ['Glucose 단위 12개의 선형 사슬을 모두 free glucose로 나누려면?', '결합 11개를 끊는다.', ['결합 12개를 끊는다.', '결합 6개를 끊는다.', '결합 하나만 끊는다.'], '단위 수에서 1을 빼면 선형 사슬의 연결 수예요.'],
    ['Partial hydrolysis에서 Fragments와 Free glucose를 더하면 안 되는 이유는?', 'Free glucose가 이미 Fragments에 포함돼 있다.', ['두 값이 항상 같다.', 'Free glucose는 물질의 이름이 아니다.', 'Fragments가 0일 때만 그래프에 나온다.'], '단위 하나로 된 조각을 두 번 세게 돼요.']
  ]);

anatomyLesson(1, 'osmosis-investigation', 'Osmosis Investigation & Evidence',
  '가상 샘플의 mass를 시간별로 비교하고, 변화율과 반복 측정으로 관찰을 해석해요.',
  '서로 다른 초기 mass를 같은 기준으로 비교', 'Mass (% of initial mass)', 140, [
    ['0 min', 'A와 B는 각각 10.0 g, 12.0 g으로 시작했어요. 각 시작 질량을 100%로 놓았어요.', [['Sample A', 100], ['Sample B', 100]]],
    ['15 min', 'A는 11.0 g으로 110%, B는 11.4 g으로 95%예요. 같은 15분 동안 방향이 달라요.', [['Sample A', 110], ['Sample B', 95]]],
    ['30 min', 'A는 12.0 g으로 120%, B는 10.8 g으로 90%예요. 같은 시간에 A는 20% 증가, B는 10% 감소했어요.', [['Sample A', 120], ['Sample B', 90]]]
  ], [
    ['1. 가설 세우기', '가상 모델의 membrane은 water를 통과시키고 비교하는 용질은 통과시키지 않아요. 내부 용액을 같게 둔 채 바깥 용액의 농도를 바꾸면 water의 net movement 방향을 예상할 수 있어요.', '바깥의 nonpenetrating solute 농도가 낮으면 안쪽으로 water가 더 들어올 수 있고, 바깥 농도가 높으면 반대 방향이 예상돼요. 샘플의 membrane이 새거나 solute도 이동한다면 이 가정은 다시 점검해야 해요.'],
    ['2. 같은 기준으로 숫자 바꾸기', 'Mass change (%)는 final mass에서 initial mass를 뺀 후 initial mass로 나누고 100을 곱해요. B의 30분 값은 (10.8−12.0)/12.0 × 100 = −10%예요.', '그래프의 90%는 남은 질량의 비율이고, 변화율은 −10%입니다. 두 샘플에서 같은 1 g 차이가 나도 시작 질량이 다르면 변화율은 다를 수 있어요.'],
    ['3. Variables, control과 uncertainty', 'Independent variable은 바깥 용액의 농도이고 dependent variable은 같은 시간 동안의 mass change예요. Temperature, 샘플 크기와 membrane 면적을 가능한 한 맞추고, 표면에 묻은 물을 제거하는 방법도 일정하게 유지해요.', '한 샘플을 여러 시점에 재는 것은 궤적을 보여줘요. 서로 다른 샘플을 같은 조건에서 반복해야 샘플 간 변동도 확인할 수 있습니다. Mean과 함께 range를 제시하면 처리 조건 간 차이를 평가하기 쉬워요.'],
    ['4. 중간 농도 추정하기', '농도 0.20 mol/L에서 평균 변화율이 +4%, 0.30 mol/L에서 −2%라면 두 값 사이에 0% 부근이 있을 수 있어요. 두 점 사이가 가깝게 직선이라고 가정하면 0.20에서 0.10의 4/6만큼 이동한 약 0.27 mol/L를 추정할 수 있어요.', '이는 가상의 보간값이에요. 정확히 그 농도에서 측정한 값이 아니므로 0.25–0.30 mol/L 범위에서 농도 간격을 줄이고 독립 반복을 하세요. 시간에 따라 값이 달라질 수 있으니 측정 시간도 함께 보고해요.']
  ], ['반복 자료 해석', '새 조건 C의 세 독립 샘플에서 30분 변화율이 −1%, 0%, +1%였어요. Mean과 range를 쓰고, 이 자료로 어느 한 샘플에서 water가 반드시 움직이지 않았다고 말할 수 있는지 판단하세요.', 'Mean은 0%, 관찰 범위는 −1%에서 +1%예요. 개별 샘플에는 변화가 있고, 0%인 샘플도 water의 양방향 이동이 균형을 이루었을 수 있어요.', 'Mass change를 계산하고 tonicity에 대한 추론의 근거와 한계를 설명한다.'], [
    ['B가 12.0 g에서 10.8 g으로 변했어요. 변화율은?', '−10%', ['90%', '−1.2%', '+10%'], '차이 −1.2 g을 처음 12.0 g으로 나눠요.'],
    ['A의 30분 그래프 값 120%는?', '시작 질량 대비 20% 증가', ['시작 질량 대비 120% 증가', '20% 감소', '120 g 증가'], '축은 처음 값을 100%로 둔 비율이에요.'],
    ['시작 질량이 다른 샘플을 비교할 때 적절한 값은?', '각 시작 질량을 분모로 한 mass change (%)', ['최종 질량만', '각 샘플의 이름', '질량계 화면 크기'], '자기 시작값을 기준으로 비교할 수 있어요.'],
    ['Independent variable로 바꾸는 것은?', '바깥 용액의 농도', ['샘플에 묻은 물을 제거하는 방법', '측정 시간과 온도를 동시에', 'Membrane 면적과 샘플 종류를 동시에'], '바깥 농도의 효과를 확인할 수 있게 다른 조건을 맞춰요.'],
    ['샘플 간 변동을 알려면?', '같은 조건에서 독립 샘플을 여러 개 사용한다.', ['한 샘플을 여러 번 확대한다.', '한 샘플만 두 시점에 잰다.', '가장 큰 값 하나만 남긴다.'], '시간에 따른 변화와 독립 샘플 간 변동을 구별해요.'],
    ['같은 처리에서 샘플에 표면 물이 서로 다르게 묻어 있으면?', '기록된 mass 차이가 달라질 수 있다.', ['Mass change가 반드시 0이다.', 'Tonicity를 확정할 수 있다.', '초기 질량을 재지 않아도 된다.'], '표면에 남은 물도 저울에 함께 올라가요.'],
    ['0.20 mol/L에서 +4%, 0.30 mol/L에서 −2%예요. 직선 모델의 0% 예측은?', '약 0.27 mol/L', ['정확히 0.20 mol/L', '정확히 0.30 mol/L', '0.10 mol/L'], '변화율 6 percentage points 중 4만큼 떨어지는 위치예요.'],
    ['Mean 0%는 무엇을 뜻하나요?', '평균 mass change가 0에 가까웠다.', ['Water molecule이 이동을 멈췄다.', '모든 개별 샘플이 같은 값을 보였다.', 'Membrane이 항상 water를 막는다.'], 'Mean은 개별 값도, molecule의 양방향 이동도 보여주지 않아요.']
  ]);

anatomyUnits[0].lessons.splice(1, 0, anatomyUnits[0].lessons.pop());
anatomyUnits[1].lessons.splice(2, 0, anatomyUnits[1].lessons.pop());
