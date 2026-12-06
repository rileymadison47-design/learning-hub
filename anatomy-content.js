'use strict';

const anatomyUnits = [
  { id: 'bio-molecules', title: 'Biological Molecules, Enzymes & Metabolism', lessons: [] },
  { id: 'bio-cells', title: 'Membrane Transport & Tissues', lessons: [] }
];
const bcAnatomy = ['B.C. Curriculum · Anatomy and Physiology 12', 'https://curriculum.gov.bc.ca/curriculum/science/12/anatomy-and-physiology'];

const openStaxAnatomy = 'https://openstax.org/books/anatomy-and-physiology-2e/pages/';
const organicCompounds = ['OpenStax · Organic Compounds', openStaxAnatomy + '2-5-organic-compounds-essential-to-human-functioning'];
const cellMembrane = ['OpenStax · The Cell Membrane', openStaxAnatomy + '3-1-the-cell-membrane'];
const anatomyReferences = {
  'biological-molecules': [['OpenStax · Inorganic Compounds', openStaxAnatomy + '2-4-inorganic-compounds-essential-to-human-functioning'], organicCompounds],
  'enzymes-metabolism': [organicCompounds],
  'membrane-transport': [cellMembrane],
  'osmosis-tissues': [cellMembrane, ['OpenStax · Epithelial Tissue', openStaxAnatomy + '4-2-epithelial-tissue']]
};

function anatomyLesson(unit, theme, title, intro, labTitle, axis, max, states, chapters, guided, questions) {
  const id = 'bio-120-' + theme;
  anatomyUnits[unit].lessons.push({
    id, theme, title, intro, heading: title, opening: '', notes: [],
    labTitle, instructions: '먼저 결과를 예상하세요. 장면을 하나씩 바꾸면서 같은 눈금에서 값을 비교해 보세요.',
    axis, max, states: states.map(([label, detail, values]) => ({ label, detail, values })),
    caption: '연습용 가상 자료입니다. 이 레슨의 모든 장면은 같은 눈금을 사용해요.',
    sources: [bcAnatomy, ...anatomyReferences[theme]], takeaway: ['이번 레슨에서 기억할 것', guided[3]],
    questions: []
  });
  addStudy(id, [guided[3], '그림과 사례에서 판단을 뒷받침하는 근거를 선택한다.'], chapters, guided.slice(0, 3), questions);
}

anatomyLesson(0, 'biological-molecules', 'Water, pH & Biological Molecules',
  'Water가 물질을 녹이는 이유부터 carbohydrates, lipids, proteins, nucleic acids의 구조와 역할까지 연결해요.',
  'Acid를 같은 양만큼 넣으면', 'pH', 14, [
    ['첨가 전', '두 샘플의 시작 pH는 모두 7.0입니다. 출발점이 같아도 첨가 후 반응은 다를 수 있어요.', [['Water', 7], ['Buffer', 7]]],
    ['Acid 소량 첨가', 'Water는 pH 4.0, Buffer는 6.8이에요. 시작점 대비 각각 3.0과 0.2만큼 내려갔어요.', [['Water', 4], ['Buffer', 6.8]]],
    ['Acid 추가 첨가', 'Water는 pH 3.0, Buffer는 5.2예요. Buffer의 pH도 내려가므로 변화에 저항하는 능력에는 한계가 있어요.', [['Water', 3], ['Buffer', 5.2]]]
  ],[
    ['1. Water와 polarity',
     'Water에서는 oxygen 쪽이 부분적으로 음전하를, hydrogen 쪽이 부분적으로 양전하를 띱니다. 이런 polarity 때문에 water는 다른 water와 hydrogen bonds를 만들 수 있어요. 이 결합들은 개별적으로 끊어지고 다시 형성되며, 집단적으로는 water의 성질에 큰 영향을 줍니다.',
     'Salt가 녹을 때 water의 oxygen 쪽은 양전하를 띤 sodium ion 주변으로 향하고, hydrogen 쪽은 음전하를 띤 chloride ion 주변으로 향해요. 반면 oil에는 nonpolar 구조가 많아 water와 잘 섞이지 않아요. 같은 원리가 phospholipid의 서로 다른 두 부분을 이해하는 데 쓰입니다.'],
    ['2. pH와 buffer',
     'pH는 hydrogen ion activity를 로그 눈금으로 표현해요. 묽은 용액에서 pH 6과 7을 비교하면 pH 6의 hydrogen ion concentration은 대략 10배이고, pH 5라면 pH 7의 약 100배예요. pH 차이 2를 농도 차이 2배로 해석하면 안 됩니다.',
     'Buffer는 소량의 acid나 base가 들어올 때 일부를 받아들이거나 내어주어 pH 변화를 작게 해요. 비교 실험에서 시작 pH와 넣는 양은 같게 맞춥니다. 그래야 이후 변화량의 차이가 buffer의 존재와 관련 있는지 판단할 수 있어요.'],
    ['3. Dehydration synthesis와 hydrolysis',
     'Dehydration synthesis의 간단한 모델에서는 두 작은 단위가 결합하면서 water가 생겨요. Hydrolysis에서는 water가 사용되면서 결합이 끊어집니다. 예를 들어 digestion의 여러 단계에서 enzyme이 hydrolysis를 도와 큰 carbohydrate를 더 작은 단위로 나눕니다.',
     'Carbohydrates에는 glucose처럼 작은 단위와 glycogen처럼 여러 glucose가 연결된 저장 형태가 있어요. Lipids에는 triglycerides와 phospholipids가 포함돼요. Triglyceride는 glycerol에 fatty acids 세 개가 결합한 형태이며, 같은 monomer가 길게 반복되는 사슬 모델을 적용하기는 어려워요.'],
    ['4. Proteins와 nucleic acids',
     'Protein의 amino acid sequence는 어떻게 접힐지를 좌우합니다. 접힌 구조에서 어떤 부분이 표면에 드러나는지에 따라 결합할 상대가 달라져요. 예를 들어 transporter와 enzyme은 모두 protein일 수 있지만, 기능을 알아보려면 구조가 어디에 있고 무엇과 상호작용하는지 봐야 해요.',
     'DNA와 RNA는 nucleotide로 이루어진 nucleic acids예요. DNA에서는 nucleotide의 순서가 정보 저장에 중요합니다. ATP도 nucleotide이며, 세포가 에너지를 전달하는 반응에서 쓰여요. ATP의 작용은 다음 레슨에서 ATP hydrolysis가 다른 반응과 어떻게 연결되는지 살펴봅니다.']
  ], ['같은 출발점의 두 샘플', 'Acid 소량 첨가를 보기 전에 어느 샘플의 pH 변화 폭이 작을지 예상하세요. 첨가 전후 값을 각각 뺀 다음, 추가 첨가 장면으로 buffer가 계속 같은 pH를 유지하는지 확인하세요.', '첫 첨가에서 Water는 3.0, Buffer는 0.2만큼 내려갑니다. 추가 첨가 때 Buffer도 5.2까지 내려가므로 완충 효과에 한계가 있어요.', 'Water의 polarity와 pH의 로그 눈금, 각 biological molecule의 구조와 기능을 자료에 적용한다.'], [
    ['Sodium ion 주변으로 주로 향하는 water의 부분은?', 'Oxygen 쪽', ['Hydrogen 쪽', 'Water의 양 끝이 같은 방향', 'Fatty acid tail'], 'Oxygen 쪽은 부분 음전하를 띠어 양전하를 띤 sodium ion 쪽으로 향합니다.'],
    ['pH 5를 pH 7과 비교하면 hydrogen ion activity는?', '약 100배', ['약 2배', '약 20배', '약 1/100'], 'pH가 한 단위 낮아질 때 activity는 10배가 됩니다.'],
    ['Buffer 효과를 비교할 때 가장 적절한 실험은?', '시작 pH와 acid 첨가량을 맞춰 두 샘플을 비교한다.', ['서로 다른 acid를 서로 다른 양으로 넣는다.', 'Water의 최종 pH만 기록한다.', 'Buffer 샘플에만 acid를 넣는다.'], '초기 조건과 처리량을 통제해야 pH 변화 폭을 비교할 수 있어요.'],
    ['Acid를 더 넣자 Buffer의 pH가 6.8에서 5.2로 내려갔어요. 해석은?', 'Buffer는 pH 변화에 저항하지만 한계가 있다.', ['Buffer는 pH를 항상 정확히 7.0으로 유지한다.', 'Buffer가 첫 첨가에서도 아무 효과가 없었다.', '최종 pH를 보면 acid 첨가량을 정확히 알 수 있다.'], '첫 첨가의 변화는 작았고 추가 첨가 이후에는 더 크게 내려갔어요.'],
    ['Hydrolysis로 carbohydrate를 나눌 때 water의 역할은?', '결합을 끊는 반응에 사용된다.', ['결합이 생길 때만 사용된다.', 'DNA로 바뀐다.', '반응에서 언제나 새로 생성된다.'], 'Hydrolysis에서는 water가 반응물로 사용됩니다.'],
    ['Glycogen의 반복 단위에 해당하는 것은?', 'Glucose', ['Amino acid', 'Fatty acid', 'Nucleotide'], 'Glycogen은 여러 glucose 단위가 연결된 carbohydrate예요.'],
    ['Protein이 접힌 구조가 달라지고 결합 능력을 잃었어요. 가장 직접적인 설명은?', '결합에 필요한 표면의 모양과 성질이 바뀌었다.', ['DNA가 항상 없어졌다.', 'Protein이 triglyceride로 바뀌었다.', '반드시 모든 peptide bond가 끊어졌다.'], '전체 사슬이 잘리지 않아도 결합 부위의 공간적인 구조는 달라질 수 있어요.'],
    ['DNA에 정보가 다르게 저장되려면 무엇이 달라질 수 있나요?', 'Nucleotide의 순서', ['Water의 pH 눈금', 'Fatty acid의 개수', 'Glycogen의 가지 수'], 'DNA의 정보는 nucleotide의 순서에 담겨요.']
  ]);

anatomyLesson(0, 'enzymes-metabolism', 'Enzymes, ATP & Metabolism',
  'Activation energy와 ATP coupling을 구분하고, 반응 초기 속도 자료에서 enzyme의 작동 조건을 추론해요.',
  'Substrate를 늘리면 속도는 어디까지 오를까?', 'Initial rate (relative units)', 12, [
    ['낮은 substrate', 'Substrate가 적을 때는 기본 실험과 enzyme을 더 넣은 실험 모두 속도가 낮아요. 초기 관측값은 각각 2와 4입니다.', [['Enzyme 1×', 2], ['Enzyme 2×', 4]]],
    ['중간 substrate', '같은 enzyme 양에서 substrate를 늘리자 초기 속도가 각각 5와 10으로 올라갔어요.', [['Enzyme 1×', 5], ['Enzyme 2×', 10]]],
    ['높은 substrate', 'Substrate를 더 늘렸지만 초기 속도는 5와 10 근처입니다. 이 모델에서는 available active sites가 속도를 제한해요.', [['Enzyme 1×', 5], ['Enzyme 2×', 10]]]
  ], [
    ['1. Metabolism을 방향으로 분류하기',
     'Catabolism은 큰 물질을 더 작은 물질로 나누는 경로를 포함하고, 그 과정에서 얻을 수 있는 에너지의 일부를 ATP 등에 전달해요. Anabolism은 작은 단위로부터 더 복잡한 구조를 만드는 경로를 포함하며, 대개 에너지 공급이나 다른 반응과의 연결이 필요합니다.',
     '운동할 때 ATP가 사용되는 속도가 달라질 수 있어요. ATP를 소비하는 반응만 보면 저장량은 감소할 수 있지만, 세포는 ADP와 inorganic phosphate를 이용해 ATP를 재생합니다. 따라서 어느 순간의 ATP 양과 일정 시간 동안 소비한 ATP 양을 구분해야 해요.'],
    ['2. ATP hydrolysis와 coupling',
     'ATP가 ADP와 inorganic phosphate로 바뀌는 hydrolysis는 세포에서 사용 가능한 자유에너지 변화를 동반해요. 어떤 반응은 ATP의 phosphate가 다른 분자로 전달되면서 같은 반응 경로에 연결돼 진행하기 쉬워집니다.',
     '결합을 끊는 과정 자체에는 에너지가 들어가요. 전체 hydrolysis가 에너지를 공급할 수 있는지는 생성물까지 포함한 출발 상태와 도착 상태의 자유에너지 차이에서 판단합니다. ATP가 근처에 있어도 필요한 연결 과정이 없으면 다른 반응이 자동으로 진행되지는 않아요.'],
    ['3. Active site와 activation energy',
     'Enzyme은 특정 substrate가 결합할 수 있는 active site를 제공해 reaction pathway의 activation energy를 낮춰요. Induced fit 모델에서는 substrate가 결합하는 동안 enzyme의 모양도 조금 달라질 수 있어요. 최종 생성물이 떨어진 뒤 같은 enzyme이 다시 작동할 수 있습니다.',
     '같은 온도에서 enzyme을 첨가했더니 반응이 더 빠르면, 그것만으로 출발 물질과 생성물 사이의 자유에너지 차이가 바뀌었다고 판단할 수 없어요. Enzyme은 반응이 진행되는 속도에 영향을 주며, 평형의 위치는 바꾸지 않습니다.'],
    ['4. Saturation과 실험 비교',
     'Substrate가 적을 때는 enzyme과 만나는 기회가 늘수록 초기 속도가 증가할 수 있어요. Substrate가 충분히 많아 대부분의 active sites가 사용 중이면, substrate를 더 넣어도 초기 속도가 크게 늘지 않습니다. 이 조건에서 enzyme 양을 늘리면 동시에 처리할 수 있는 자리가 늘어날 수 있어요.',
     'pH나 temperature도 enzyme의 구조 또는 작동에 영향을 줄 수 있어요. pH만의 영향을 비교한다면 enzyme 양, 온도, substrate 농도와 측정 시간은 맞춰야 해요. 낮은 온도에서 느린 반응과 높은 온도에서 생긴 denaturation은 같은 현상으로 단정할 수 없어요.']
  ], ['Saturation 찾아보기', '장면을 낮은 값에서 높은 값으로 바꿔 보세요. 두 조건에서 속도가 거의 변하지 않기 시작하는 구간을 찾고, 그 구간에서 무엇을 늘리면 속도가 올라가는지 말해 보세요.', '중간→높은 substrate 구간에서 각 속도가 거의 일정해요. 같은 높은 substrate에서 enzyme 양을 늘리면 5에서 10으로 올라갑니다.', 'Enzyme의 속도 효과, ATP coupling, substrate saturation을 서로 구분한다.'], [
    ['Amino acids를 연결해 protein을 만드는 경로는?', 'Anabolism', ['Catabolism', 'Osmosis', 'Diffusion'], '작은 단위로 큰 구조를 만들어요.'],
    ['Enzyme이 낮추는 것은?', 'Activation energy', ['평형 상태의 생성물 농도', '반응 전체의 자유에너지 차이', '끝난 뒤 모든 생성물의 질량'], 'Enzyme은 더 낮은 activation energy를 가진 반응 경로를 제공해요.'],
    ['Induced fit 모델에서 관찰될 수 있는 일은?', '결합 중 active site의 모양이 조금 변한다.', ['모든 substrate가 같은 자리에 똑같이 붙는다.', '모든 enzyme이 반응할 때마다 사라진다.', 'Substrate가 ATP를 반드시 직접 소비한다.'], '결합하는 동안 enzyme의 형태가 달라질 수 있어요.'],
    ['Substrate를 많이 넣어도 속도가 유지되고 enzyme을 더 넣자 증가했어요. 가장 잘 맞는 해석은?', 'Available active sites가 높아진 substrate 조건에서 속도를 제한했다.', ['Substrate를 더 넣을수록 반응이 항상 정지한다.', 'Enzyme은 생성물로 한 번만 바뀐다.', '그림을 보면 enzyme의 pH 최적값을 알 수 있다.'], '포화에 가까울 때 enzyme 양을 늘리면 동시에 일할 active sites가 늘어나요.'],
    ['pH 효과를 시험할 때 어떤 설계가 적절한가요?', 'pH만 바꾸고 enzyme 양과 온도를 맞춘다.', ['두 샘플의 pH와 온도를 함께 바꾼다.', 'Substrate 양도 동시에 바꾼다.', '한 온도에서 pH를 전혀 바꾸지 않는다.'], '다른 주요 조건을 일정하게 유지합니다.'],
    ['ATP hydrolysis가 다른 반응을 돕는 데 필요한 것은?', '두 반응을 연결하는 coupling mechanism', ['같은 용액의 임의 위치에 ATP 존재', '온도가 반드시 두 배가 되는 일', '모든 enzyme의 denaturation'], 'Phosphate transfer 같은 경로를 통해 에너지 변화가 연결됩니다.'],
    ['높은 온도에서 활성이 떨어진 enzyme을 원래 온도로 돌려도 회복하지 않았어요. 가능한 설명은?', 'Denaturation으로 작동에 필요한 구조가 변했다.', ['낮은 온도가 항상 모든 enzyme을 파괴한다.', 'Activation energy가 0이 되었다.', 'Substrate 양이 반드시 2배가 되었다.'], '구조가 바뀌면 다시 원래 조건으로 돌려도 기능을 회복하지 못할 수 있어요.'],
    ['빠른 ATP 재생 덕분에 ATP 양이 일정했어요. 무엇을 알 수 있나요?', 'ATP가 일정한 양으로 유지되는 동안에도 소비와 재생이 일어날 수 있다.', ['ATP가 전혀 소비되지 않았다.', 'ADP가 생길 수 없었다.', '세포에 catabolism이 항상 중지됐다.'], '저장량이 일정하면 같은 기간에 소비와 재생이 비슷할 수 있어요.']
  ]);

anatomyLesson(1, 'membrane-transport', 'Cell Membranes & Transport',
  'Phospholipid bilayer를 통과하는 세 가지 조건에서 농도와 ATP 사용이 이동 방향에 어떤 영향을 주는지 확인해요.',
  '두 구획 사이의 particle 이동', 'Particles per equal volume', 12, [
    ['처음', '두 구획의 부피가 같아요. 바깥에 8개, 안쪽에 2개로 바깥 농도가 더 높아요.', [['Outside', 8], ['Inside', 2]]],
    ['Channel 열기', '이 particle을 통과시키는 channel을 열자 5개씩 나뉘었어요. 양방향 이동은 계속되지만 net movement는 0에 가까워져요.', [['Outside', 5], ['Inside', 5]]],
    ['Channel 닫고 pump 작동', 'Channel을 닫고 ATP를 사용하는 pump로 안쪽에 particle을 모아요. 바깥에 3개, 안쪽에 7개가 있어요.', [['Outside', 3], ['Inside', 7]]]
  ], [
    ['1. Selective permeability',
     'Phospholipid에는 water와 상호작용하는 hydrophilic head와 water를 피하는 hydrophobic tails가 있어요. Water에 둘러싸인 두 층에서 heads는 water 쪽을 향하고 tails는 가운데를 향합니다. 그 가운데 부분이 이동 가능한 종류를 제한해요.',
     'Oxygen 같은 작은 nonpolar molecule은 bilayer를 직접 지나갈 수 있지만, sodium ion 같은 charged particle은 안쪽을 쉽게 지나가지 못해요. 두 물질의 크기만 비교하면 왜 통과 가능성이 다른지 놓치기 쉬워요. 전하와 membrane 내부의 성질을 같이 보세요.'],
    ['2. Simple diffusion과 facilitated diffusion',
     'Diffusion은 particle의 무작위 움직임에서 생겨요. 다른 힘이 없는 단순한 조건에서 양쪽 통과가 가능하면, 농도가 높은 쪽에서 낮은 쪽으로 net movement가 나타납니다. 농도가 같아지면 양방향 이동이 균형을 이루어요.',
     'Facilitated diffusion도 net movement가 유리한 방향으로 일어납니다. 다만 channel이나 carrier가 통로를 마련해요. Ion의 방향을 판단할 때는 concentration gradient와 전압 차이를 함께 포함한 electrochemical gradient를 살펴야 합니다.'],
    ['3. Active transport와 vesicular transport',
     'Primary active transport에서는 pump가 ATP hydrolysis를 직접 사용해 물질을 유리하지 않은 방향으로 옮길 수 있어요. Secondary active transport에서는 한 물질이 자기 electrochemical gradient를 따라가면서 다른 물질의 이동을 돕습니다.',
     'Endocytosis에서는 membrane이 물질을 둘러 vesicle로 들여오고, exocytosis에서는 vesicle이 membrane과 합쳐져 내용물을 밖으로 보낼 수 있어요. 이 경우 큰 입자가 channel을 하나씩 통과한다고 가정하면 과정을 설명할 수 없어요.'],
    ['4. Transport 자료를 읽는 순서',
     'Particle 수를 비교할 때 구획의 부피부터 봅니다. 같은 6개라도 부피가 2인 구획의 농도는 부피 1인 구획의 절반이에요. 그림에서는 두 구획의 부피를 같게 두어 개수만으로 농도를 비교할 수 있습니다.',
     '지속적으로 한쪽에 particle이 더 많이 쌓이면 어떤 힘이 작용하는지 살펴요. 그림에서 전압과 다른 이동 경로가 없고 닫힌 channel 대신 pump만 작동하므로, ATP 사용과 농도 차이 형성 사이의 연결을 추적할 수 있어요.']
  ], ['농도 차이가 생기는 과정', 'Channel 장면에서 개수 변화와 양방향 이동을 구분하세요. Pump 장면에서는 농도가 더 높은 쪽으로 particle을 계속 모으려면 어떤 과정이 필요한지 설명해 보세요.', 'Channel이 열리면 net movement는 0에 가까워지지만 이동은 계속돼요. Pump는 ATP를 사용해 농도 차이를 만들어요.', 'Membrane의 구조와 gradient, transport pathway를 연결해 이동 방향을 판단한다.'], [
    ['Bilayer 가운데를 주로 이루는 부분은?', 'Hydrophobic tails', ['Hydrophilic heads', 'ATP phosphate groups', 'DNA nucleotides'], 'Tails는 water에서 먼 bilayer 중앙을 향해요.'],
    ['Oxygen이 bilayer를 쉽게 지나는 데 중요한 성질은?', '작은 nonpolar molecule이다.', ['양전하가 크다.', '항상 ATP를 스스로 사용한다.', '항상 vesicle에 담겨 있다.'], '작은 nonpolar molecule은 hydrophobic interior를 비교적 쉽게 지납니다.'],
    ['Channel이 열리고 중성 particle의 농도가 같아졌어요. 무슨 일이 계속 일어날 수 있나요?', '양방향 이동이 계속되지만 net movement는 거의 없다.', ['양방향 이동이 반드시 멈춘다.', '단방향 transport만 일어난다.', '농도 차이가 반드시 커진다.'], '농도가 같아도 개별 particle은 움직여요.'],
    ['Ion의 이동 방향을 알려면 concentration gradient 외에 무엇을 보나요?', '전압 차이', ['핵의 지름', 'ATP의 이름', '용기의 색'], '전기적 효과와 농도 차이가 electrochemical gradient를 이룹니다.'],
    ['Secondary active transport를 설명한 것은?', '한 물질의 gradient가 다른 물질의 이동을 돕는다.', ['항상 bilayer만 직접 지나간다.', '두 물질이 반드시 같은 방향으로 간다.', '모든 transporter가 ATP를 직접 분해한다.'], '직접적인 에너지원은 함께 이동하는 물질의 gradient입니다.'],
    ['Vesicle이 membrane과 합쳐져 바깥으로 내용물을 내보냈어요. 명칭은?', 'Exocytosis', ['Endocytosis', 'Osmosis', 'Simple diffusion'], 'Exocytosis는 vesicle의 내용물을 내보내요.'],
    ['각 구획에 6개가 있고 구획 A의 부피는 B의 두 배예요. A의 농도는?', 'B의 절반', ['B와 같다.', 'B의 두 배', 'B의 네 배'], '농도는 개수를 부피로 나눈 값입니다.'],
    ['그림에서 pump가 작동할 때 같은 부피의 Outside 3개, Inside 7개를 보였어요. 무엇을 추적하고 있나요?', 'ATP 사용과 함께 형성된 농도 차이', ['전압만으로 생긴 이동', '새로 만들어진 particle 3개', '양쪽으로 가는 particle이 완전히 사라짐'], '총수는 10개로 유지되고 분포가 바뀌었어요.']
  ]);

anatomyLesson(1, 'osmosis-tissues', 'Osmosis, Tonicity & Tissues',
  'Cell volume이 왜 달라지는지 예측한 뒤 epithelial tissue의 구조와 물질 교환을 연결해요.',
  '같은 시작 부피의 cell을 세 가지 조건에 넣기', 'Relative cell volume (%)', 140, [
    ['Isotonic', '시작과 관찰 시점이 모두 100%예요. Water는 양방향으로 움직이고 net movement는 관찰되지 않아요.', [['Start', 100], ['Observed', 100]]],
    ['Hypotonic', 'Cell volume이 100%에서 125%로 늘었어요. 이 모델에서는 바깥의 nonpenetrating solutes가 더 묽어요.', [['Start', 100], ['Observed', 125]]],
    ['Hypertonic', 'Cell volume이 100%에서 75%로 줄었어요. 바깥의 nonpenetrating solutes가 더 진해 water의 net movement가 밖으로 향해요.', [['Start', 100], ['Observed', 75]]]
  ], [
    ['1. Osmosis와 cell volume',
     'Osmosis에서는 water가 selectively permeable membrane을 가로질러 이동합니다. 압력 차이가 없는 이 모델에서 water는 통과하지 못하는 solutes가 더 진한 쪽으로 순이동해요. Aquaporin으로 water가 빠르게 이동할 수도 있습니다.',
     'Animal cell에 water가 들어오면 cell volume이 늘어날 수 있어요. 밖으로 나가면 줄어요. 관찰 시간이 짧으면 아직 부피가 변하는 중일 수 있으므로, 자료를 읽을 때는 어느 시점의 측정인지 같이 확인합니다.'],
    ['2. Tonicity는 어떤 solute를 세는가',
     'Hypotonic, isotonic, hypertonic은 용액이 특정 cell의 부피에 미치는 영향을 나타내요. 세 용어는 비교 대상이 있을 때 의미가 있습니다. 같은 용액이라도 cell membrane이 어떤 solute를 통과시키는지에 따라 결과가 달라질 수 있어요.',
     '예를 들어 총 particle 농도가 같은 두 용액이라도, 한쪽의 solute만 membrane을 쉽게 통과한다면 두 용액이 cell volume에 미치는 장기 효과는 다를 수 있어요. Osmolarity가 같다는 정보만으로 tonicity가 항상 같다고 결론 내릴 수 없습니다.'],
    ['3. Tissues의 역할',
     'Epithelial tissue는 표면을 덮고 공간의 안쪽을 내며, 위치에 따라 흡수·분비·보호를 맡습니다. Connective tissue는 지지하거나 연결하고, muscle tissue는 수축으로 힘을 내며, nervous tissue는 신호를 전달하고 처리합니다.',
     '기관에는 여러 tissue가 함께 있어요. 예를 들어 intestine의 epithelial tissue는 안쪽 공간과 마주하고, muscle tissue는 내용물을 이동시키는 데 관여해요. 한 개의 cell에서 관찰한 osmosis만으로 기관 전체의 물질 흐름을 설명하기는 어려워요.'],
    ['4. Epithelial transport로 연결하기',
     'Intestinal epithelium에서는 lumen을 향하는 쪽과 안쪽 tissue를 향하는 쪽에 서로 다른 transport proteins가 있을 수 있어요. 이 배치를 epithelial polarity라고 합니다. 그래서 어떤 물질이 cell로 들어오는 단계와 다른 쪽으로 나가는 단계를 따로 추적할 수 있어요.',
     '교환이 일어나는 면적이 넓어지면 다른 조건이 같을 때 이동에 쓰이는 표면이 커집니다. 반대로 확산 경로가 두꺼워지면 같은 시간에 통과하는 양이 줄어들 수 있어요. 표면적, 경로 길이, 농도 차이가 함께 바뀌면 어느 하나만의 효과로 해석하기 어려워요.']
  ], ['부피로 이동 방향 역추적하기', '세 그래프를 보기 전에 water의 net movement를 각각 예상하세요. 125%와 75%는 volume이 각각 몇 퍼센트 늘고 줄었다는 뜻인지 쓰고, 100%에서도 water가 움직일 수 있는지 설명해 보세요.', '25% 증가와 25% 감소예요. Isotonic에서도 water는 양방향으로 움직이고 net movement가 0에 가까워요.', 'Nonpenetrating solute와 tonicity로 cell volume을 예측하고 epithelial structure를 transport와 연결한다.'], [
    ['Cell volume이 100%에서 125%로 바뀌었어요. 변화량은?', '25% 증가', ['125% 증가', '75% 감소', '25% 감소'], '125에서 기준값 100을 빼고 기준값으로 나눕니다.'],
    ['Hypertonic 조건에서 초기 water의 net movement는?', 'Cell 밖으로', ['Cell 안으로', '항상 0', 'Vesicle에만 실려 안으로'], '바깥쪽에 nonpenetrating solutes가 더 진한 조건이에요.'],
    ['Isotonic에서 volume이 일정한 까닭은?', 'Water의 양방향 이동이 균형을 이룬다.', ['Water molecule이 모두 멈춘다.', 'Water는 한쪽으로만 움직인다.', 'Cell에 membrane이 없다.'], '이동 자체는 계속되고 순이동이 거의 없어요.'],
    ['같은 osmolarity의 두 용액이 volume에 다르게 작용했어요. 어떤 차이를 먼저 조사하나요?', '각 solute가 membrane을 통과하는 정도', ['용액 이름의 길이', '두 용액이 눈에 보이는지', 'Cell에 DNA가 있는지'], 'Tonicity에는 nonpenetrating solutes가 특히 중요해요.'],
    ['Intestine 안쪽 표면을 덮는 tissue는?', 'Epithelial tissue', ['Muscle tissue', 'Nervous tissue', 'Connective tissue'], 'Epithelial tissue가 lumen과 마주해요.'],
    ['Intestine에서 내용물을 앞으로 보내는 수축을 주로 담당하는 tissue는?', 'Muscle tissue', ['Epithelial tissue', 'Connective tissue', 'Cell membrane'], 'Muscle tissue가 힘을 내며 수축해요.'],
    ['Epithelial polarity를 보여주는 관찰은?', 'Lumen 쪽과 반대쪽 면에 다른 transport proteins가 있다.', ['양쪽 면은 모든 물질을 똑같이 통과시킨다.', 'Cell 외부에는 water가 없다.', '두 면의 기능을 구별할 방법이 없다.'], '두 면의 protein 배치가 물질이 조직을 건너는 경로를 만들어요.'],
    ['같은 농도 차이와 면적에서 확산 경로만 두꺼워지면?', '같은 시간에 이동하는 양이 줄어들 수 있다.', ['이동이 반드시 더 빨라진다.', '이동 방향이 반드시 바뀐다.', 'Cell이 항상 hypertonic해진다.'], 'Diffusion이 일어날 때 경로 길이는 이동 속도에 영향을 줍니다.']
  ]);
