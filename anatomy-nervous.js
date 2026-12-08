'use strict';

anatomyUnits.push({ id: 'bio-nervous', title: 'Nervous System', lessons: [] });
const nervousUnitIndex = anatomyUnits.length - 1;
const nervousSources = {
  'neuron-anatomy': ['12-1-basic-structure-and-function-of-the-nervous-system', '12-2-nervous-tissue'],
  'membrane-potential': ['12-4-the-action-potential'],
  'synaptic-integration': ['12-5-communication-between-neurons'],
  'reflex-pathways': ['14-3-motor-responses'],
  'autonomic-control': ['15-1-divisions-of-the-autonomic-nervous-system']
};
for (const [theme, chapters] of Object.entries(nervousSources)) {
  anatomyReferences[theme] = chapters.map(chapter => ['OpenStax · ' + chapter.split('-').slice(0, 2).join('.'), openStaxAnatomy + chapter]);
}

anatomyLesson(nervousUnitIndex, 'neuron-anatomy', 'CNS, PNS & Neuron Anatomy',
  'Nervous System의 큰 구획부터 neuron 하나의 신호 경로까지 두 규모의 지도를 읽어요.',
  'Neuron에서 신호가 지나는 순서', '', 0, [
    ['Input', 'Dendrites와 cell body가 입력을 받을 수 있어요. 예시 경로의 첫 단계예요.', [0]],
    ['Conduction', 'Axon initial segment에서 시작된 action potential이 axon을 따라 전해져요.', [1]],
    ['Output', 'Axon terminals에서 다음 cell과 신호를 주고받는 단계로 이어져요.', [2]]
  ], [
    ['1. CNS와 PNS를 나누는 기준', 'Central nervous system은 brain과 spinal cord를 포함해요. Peripheral nervous system에는 그 바깥의 nerves와 ganglia가 포함됩니다.', '신호의 방향은 CNS를 기준으로 표현해요. Afferent pathway는 정보를 CNS 쪽으로, efferent pathway는 CNS에서 target 쪽으로 전달합니다.'],
    ['2. Neuron의 세 구획', 'Dendrites와 cell body는 여러 입력을 받을 수 있어요. Axon initial segment에서 충분히 depolarize되면 action potential이 생길 수 있습니다.', 'Axon terminals는 다음 neuron, muscle cell 또는 gland cell에 신호를 전달할 수 있어요. Neuron 하나에서 입력이 들어온 위치와 다음 cell로 출력이 전달되는 위치를 구분하세요.'],
    ['3. Myelin과 glial cells', 'Myelin은 일부 axon을 둘러싸요. CNS에서는 oligodendrocytes, PNS에서는 Schwann cells가 myelin을 형성합니다.', 'Myelin 사이의 nodes of Ranvier에서 action potential이 재생돼요. Glial cells에는 myelin을 만드는 역할 이외에도 neuron 주변 환경을 유지하는 등 여러 역할이 있어요.'],
    ['4. Cell body와 axon을 다른 규모에서 읽기', 'Nerve는 PNS에서 여러 axons가 묶인 구조예요. Nerve 전체와 그 안에 포함된 neuron 하나를 같은 대상으로 생각하면 어떤 경로가 영향을 받았는지 판단하기 어려워요.', '같은 nerve에 감각과 운동을 전달하는 fibers가 함께 들어갈 수 있어요. 신호 방향을 알고 싶다면 이름만 보고 판단하기보다 출발점과 도착점을 표시하세요.']
  ], ['경로의 방향 추적', '피부 receptor에서 spinal cord로 가는 신호와 spinal cord에서 skeletal muscle로 가는 신호를 분류하고, neuron 내부에서 axon terminals가 맡는 일을 설명하세요.', '첫 경로는 afferent, 둘째는 efferent예요. Axon terminals는 다음 target cell에 신호를 전달하는 데 관여해요.', 'CNS와 PNS를 구분하고 구조와 방향을 근거로 신호 경로를 설명한다.'], [
    ['CNS에 속하는 것은?', 'Spinal cord', ['Peripheral nerve', 'Dorsal root ganglion', 'Skeletal muscle'], 'Brain과 spinal cord는 CNS에 속해요.'],
    ['Skin에서 CNS로 신호가 향하면?', 'Afferent pathway', ['Efferent pathway', 'Endocrine axis', 'Exocytosis만'], 'CNS 쪽으로 들어오는 방향이에요.'],
    ['일반적인 neuron에서 다음 cell에 출력을 전달하는 곳은?', 'Axon terminals', ['Nuclear envelope', 'Dendrites만', 'Myelin sheath'], 'Axon terminals는 신호를 다음 target에 전달해요.'],
    ['PNS의 myelin을 형성하는 것은?', 'Schwann cells', ['Oligodendrocytes', 'Skeletal muscle fibers', 'Sensory receptors만'], 'Schwann cells는 PNS에서 myelin을 만들어요.'],
    ['Nodes of Ranvier는 어디에 있나요?', 'Axon의 myelin 구간 사이', ['Neuron의 nucleus 내부', '두 dendrites의 접합점', 'Spinal cord 전체를 감싼 표면'], 'Myelin 사이의 노출된 구간입니다.'],
    ['Nerve의 정의에 더 잘 맞는 것은?', 'PNS에 있는 axons의 묶음', ['Neuron 하나의 cell body만', 'CNS 전체', '한 가닥의 myelin만'], 'Nerve는 여러 axons를 포함할 수 있어요.'],
    ['일반적인 neuron에서 action potential이 처음 생길 수 있는 곳은?', 'Axon initial segment', ['Axon terminals에서만', 'Nucleus', 'Myelin sheath의 중심'], '입력이 충분하면 이 구간에서 threshold에 도달할 수 있어요.'],
    ['한 nerve 안의 fiber가 afferent인지 구분하려면?', '신호의 출발점과 CNS를 기준으로 한 도착점을 본다.', ['Nerve의 길이만 잰다.', '모든 fibers가 같은 방향이라 가정한다.', 'Axon의 색만 확인한다.'], '방향이 분류 기준입니다.']
  ]);

anatomyLesson(nervousUnitIndex, 'membrane-potential', 'Resting Potential & Action Potentials',
  'Membrane potential 곡선에서 어떤 ion movement가 일어나고 있는지 추론해요.',
  'Action potential의 세 구간', '', 0, [
    ['Rest and threshold', '막 안쪽이 바깥보다 음전하 쪽에 있어요. Depolarization이 threshold에 닿으면 빠른 상승이 시작될 수 있어요.', [0]],
    ['Depolarization', 'Voltage-gated sodium channels가 열리고 Na⁺가 들어오면서 membrane potential이 급하게 올라가요.', [1]],
    ['Repolarization', 'Sodium channels가 inactivate되고 K⁺ 유출이 커져요. Membrane potential이 내려가고 잠깐 resting level보다 낮아질 수 있어요.', [2]]
  ], [
    ['1. Resting membrane potential', 'Ion gradients와 membrane의 selective permeability가 안과 밖의 전위차에 기여해요. 특히 resting 상태에서 K⁺가 통과할 수 있는 경로가 중요합니다.', 'Sodium–potassium pump는 시간에 걸쳐 gradients를 유지해요. 한 번의 action potential에서 급상승과 하강을 직접 만드는 주요 원인은 voltage-gated channels를 통한 ion 흐름이에요.'],
    ['2. Graded potential에서 threshold까지', 'Graded potentials의 크기는 입력에 따라 달라질 수 있어요. 이 변화가 axon initial segment에서 threshold에 도달하면 action potential이 시작될 수 있습니다.', '같은 axon에서 threshold 이상의 입력을 더 세게 준다고 개별 action potential이 그만큼 커지는 것은 아니에요. 일정 시간 안에 발생하는 횟수가 달라질 수 있어요.'],
    ['3. Na⁺ in, K⁺ out', 'Depolarization 동안 Na⁺ 유입이 커져 전위가 상승해요. 이후 sodium channels의 inactivation과 potassium channels의 열림이 겹치며 K⁺ 유출이 repolarization에 기여합니다.', 'Potassium channels가 늦게 닫히면 전위가 잠시 resting level보다 낮아질 수 있어요. 그래프에서 전위가 음수라는 사실과 지금 전위가 내려가고 있다는 사실을 구별하세요.'],
    ['4. Refractory period와 myelin', 'Absolute refractory period에는 이미 작동한 sodium channels가 다시 열릴 수 없는 상태여서 새 action potential이 시작되지 않아요. Relative refractory period에는 더 강한 입력이 필요할 수 있어요.', 'Myelinated axon에서는 한 node에서 생긴 전위 변화가 다음 node를 depolarize해 action potential의 재생으로 이어져요. 이동 시간이 짧아져도 신호가 지나는 방향과 크기 조절 방식은 각각 따로 살펴요.']
  ], ['그래프의 위치로 기전 찾기', '상승 구간과 하강 구간에서 주요 ion과 이동 방향을 적고, 시작 직후에 다시 강한 자극을 줬을 때 두 번째 spike가 없을 수 있는 이유를 설명하세요.', '상승은 Na⁺ 유입, 하강은 K⁺ 유출과 Na⁺ channel inactivation이 핵심이에요. Absolute refractory period에는 새 spike가 발생하지 않아요.', 'Action potential 곡선의 기울기를 ion movement 및 channel 상태와 연결한다.'], [
    ['Resting potential을 형성하는 요인으로 적절한 것은?', 'Ion gradients와 selective permeability', ['DNA replication만', '모든 ion의 농도가 같음', '모든 channel이 열린 상태'], '농도 차이와 통과 가능성의 차이가 전위에 기여해요.'],
    ['Neuron의 depolarization에서 주로 일어나는 것은?', 'Na⁺ 유입', ['Na⁺ 유출만', 'K⁺ 유출만', 'ATP가 synapse를 건너감'], 'Voltage-gated sodium channels가 열리면 Na⁺가 들어와요.'],
    ['Repolarization에 기여하는 것은?', 'K⁺ 유출', ['Na⁺의 지속적인 유입만', 'Myelin 합성만', 'Nucleus의 탈수'], 'K⁺가 나가며 전위가 낮아지는 데 기여해요.'],
    ['같은 axon에 더 강한 지속 자극을 주면 무엇이 달라질 수 있나요?', 'Action potential의 빈도', ['각 spike의 크기가 무한히 증가', 'Axon의 5′ 방향', 'DNA의 base pairing'], '시간당 발생 횟수가 자극 강도 정보를 담을 수 있어요.'],
    ['Sodium–potassium pump의 핵심 역할은?', '시간에 걸쳐 ion gradients를 유지한다.', ['각 spike의 급상승을 직접 만들어 낸다.', 'Sodium channel을 전부 없앤다.', 'Axon 밖의 Na⁺를 0으로 만든다.'], '빠른 spike와 장기적인 gradient 유지를 구분하세요.'],
    ['Absolute refractory period의 특징은?', '그 구간에서는 새 action potential이 발생하지 않는다.', ['작은 입력에도 새 spike가 여러 개 생긴다.', 'Threshold가 영구적으로 사라진다.', '항상 synapse만 관여한다.'], 'Sodium channels가 재활성화 준비를 마치지 못한 시기예요.'],
    ['Myelinated axon에서 action potential이 재생되는 곳은?', 'Nodes of Ranvier', ['Nucleus', 'Dendrites의 모든 표면', 'Myelin 자체'], 'Nodes에 있는 channels가 신호를 재생해요.'],
    ['그래프의 −40 mV 점이 상승 중이라면?', '전위는 음수이지만 더 높은 쪽으로 변하는 중이다.', ['음수이므로 반드시 하강 중이다.', 'Resting 상태임이 확실하다.', 'Channel 상태와 관계없이 신호가 끝났다.'], '전위값의 부호와 기울기는 다른 정보예요.']
  ]);

anatomyLesson(nervousUnitIndex, 'synaptic-integration', 'Chemical Synapses & Signal Integration',
  'Presynaptic signal이 다음 neuron의 발화 가능성을 어떻게 바꾸는지 비교해요.',
  'Threshold까지 남은 거리 비교', 'Distance to threshold (model mV)', 20, [
    ['Rest', '가상 neuron에서 axon initial segment는 threshold보다 15 mV 낮아요.', [['Gap', 15]]],
    ['Two excitatory inputs', '서로 가까운 시점에 두 excitatory inputs가 도착해 threshold까지 2 mV 남았어요.', [['Gap', 2]]],
    ['Excitation and inhibition', '같은 excitatory inputs에 inhibitory input이 더해져 threshold까지 8 mV 남았어요.', [['Gap', 8]]]
  ], [
    ['1. Presynaptic terminal', 'Action potential이 terminal에 닿으면 voltage-gated calcium channels가 열릴 수 있어요. Ca²⁺ 유입은 vesicles가 membrane과 합쳐져 neurotransmitter를 방출하도록 돕습니다.', 'Neurotransmitter는 synaptic cleft를 건너 postsynaptic receptors에 결합해요. Axon을 따라 움직인 전기적 변화와 cleft를 건너는 화학적 신호를 각각 구분하세요.'],
    ['2. EPSP와 IPSP', 'Excitatory postsynaptic potential(EPSP)은 다음 action potential이 발생할 가능성을 높이는 쪽으로 작용해요. Inhibitory postsynaptic potential(IPSP)은 그 가능성을 낮추는 방향입니다.', '어떤 neurotransmitter의 효과는 어느 receptor에 결합하는지에 따라 달라질 수 있어요. 같은 신호 물질의 이름만으로 다음 cell의 결과를 항상 예측할 수는 없어요.'],
    ['3. Temporal summation과 spatial summation', '같은 synapse에서 짧은 간격으로 온 변화가 겹칠 때 temporal summation이 나타날 수 있어요. 서로 다른 synapses에서 도착한 변화가 겹칠 때는 spatial summation이에요.', 'Axon initial segment에서 종합된 입력이 threshold에 이르렀는지 보세요. 앞 단계의 action potential이 관찰돼도 다음 neuron에 action potential이 반드시 생기지는 않아요.'],
    ['4. 신호가 끝나는 방식', 'Neurotransmitter는 reuptake, enzymatic breakdown 또는 diffusion 등으로 synaptic cleft에서 제거될 수 있어요. 신호의 종료 속도는 다음 입력과 겹치는 시간에 영향을 줄 수 있습니다.', '그래프는 threshold까지 남은 거리예요. 막대가 작으면 발화에 가까워졌다는 뜻이에요. 다른 neuron과 비교할 때는 같은 기준으로 gap을 계산했는지도 확인하세요.']
  ], ['Gap과 실제 발화 구별', '두 excitatory inputs일 때와 inhibitory input이 더해졌을 때 gap을 비교하세요. 어느 경우에 더 가까우며, 이 자료에서 action potential이 나타났나요?', '2 mV가 8 mV보다 가까워요. 두 경우 모두 gap이 남아 있으므로 이 그림의 시점에는 threshold에 도달하지 않았어요.', 'Synapse에서 전달과 통합의 결과를 분리하고 threshold까지의 거리를 해석한다.'], [
    ['Presynaptic terminal에 들어와 방출을 촉진하는 ion은?', 'Ca²⁺', ['CO₂', 'Glucose', 'Phosphate만'], 'Ca²⁺ 유입이 vesicle fusion을 도와요.'],
    ['Synaptic cleft를 건너는 화학 신호는?', 'Neurotransmitter', ['Myelin', 'DNA strand', 'Axon 전체'], '화학 물질이 틈을 건너 receptor에 결합해요.'],
    ['EPSP가 나타나면?', '발화 가능성이 높아질 수 있다.', ['매번 즉시 action potential이 생긴다.', '항상 input이 사라진다.', '다음 cell의 receptor가 없어진다.'], 'EPSP가 threshold에 도달하도록 돕는 방향이에요.'],
    ['같은 synapse의 연속 입력이 겹치면?', 'Temporal summation', ['Spatial summation만', 'Replication', 'Filtration'], '같은 위치의 입력이 시간상 겹쳐요.'],
    ['서로 다른 synapses의 입력이 겹치면?', 'Spatial summation', ['Temporal summation만', 'Osmosis', 'Translation'], '여러 위치의 신호가 한 neuron에서 합쳐져요.'],
    ['Gap 2 mV와 8 mV 중 threshold에 가까운 쪽은?', '2 mV', ['8 mV', '둘 다 같다.', '값만으로 전혀 비교할 수 없다.'], 'Gap이 작을수록 가까워요.'],
    ['Neurotransmitter의 효과를 구분하려면?', 'Postsynaptic receptor를 확인한다.', ['물질 이름만으로 항상 정한다.', 'Axon 길이만 본다.', '공기의 온도만 확인한다.'], 'Receptor 유형에 따라 작용이 달라질 수 있어요.'],
    ['Neurotransmitter가 cleft에서 제거될 수 있는 경로는?', 'Reuptake', ['DNA replication', 'Myelin loss만', 'Cytokinesis'], '일부는 transporter를 통해 다시 흡수돼요.']
  ]);

anatomyLesson(nervousUnitIndex, 'reflex-pathways', 'Sensory, Motor & Reflex Pathways',
  'Reflex arc를 따라가며 기록이 끊긴 위치를 근거로 가능한 원인을 좁혀요.',
  'Stretch reflex의 입력에서 출력까지', '', 0, [
    ['Sensory input', 'Muscle spindle이 stretch를 감지하고 sensory neuron이 spinal cord로 신호를 보내요.', [0]],
    ['Spinal connection', 'Spinal cord에서 sensory input이 motor neuron에 전달됩니다. 모든 reflex가 같은 수의 synapses를 갖지는 않아요.', [1]],
    ['Motor output', 'Somatic motor neuron이 skeletal muscle에 신호를 보내 수축을 일으킬 수 있어요.', [2]]
  ], [
    ['1. Receptor에서 afferent signal까지', 'Stretch reflex에서는 muscle spindle이 muscle 길이 변화를 감지해요. Sensory neuron의 신호는 spinal cord 쪽으로 들어갑니다.', 'Sensory signal이 관찰되면 입력 경로의 적어도 일부가 작동했다는 뜻이에요. 이 자료만으로 motor output까지 보장되지는 않아요.'],
    ['2. Spinal integration', '대표적인 stretch reflex에서 sensory neuron이 같은 muscle을 움직이는 motor neuron에 직접 excitatory input을 줄 수 있어요. 다른 근육의 억제에는 interneuron이 관여할 수 있어요.', 'Withdrawal reflex에는 여러 신호가 통합될 수 있어요. Reflex라는 이름만 보고 모든 경로가 monosynaptic이라고 가정하지 마세요.'],
    ['3. Efferent signal에서 수축까지', 'Motor neuron의 action potential은 skeletal muscle과 만나는 neuromuscular junction에 도착해요. 전달이 이루어지면 muscle membrane의 반응이 이어지고 수축이 일어날 수 있어요.', 'Motor axon에 신호가 있는데 수축이 없다면 neuromuscular junction이나 muscle 자체를 살펴볼 근거가 됩니다. 어디에서 motor signal을 측정했는지도 확인해야 해요.'],
    ['4. Reflex와 의식적인 반응', 'Spinal reflex의 빠른 반응은 의식적으로 결정을 내리기 전에 시작될 수 있어요. 감각 정보의 일부가 brain으로도 전달되므로 그 뒤 자극을 알아차릴 수 있습니다.', '세 단계의 시간 기록에서 어느 신호가 먼저 도착했는지 비교해 보세요. 시간 순서는 가능한 경로를 좁혀 주지만 빠진 측정 구간의 원인을 확정하지는 못해요.']
  ], ['신호는 있는데 수축이 없을 때', 'Sensory signal과 muscle에 가까운 motor signal을 기록했는데 수축이 없었어요. 추가로 확인할 두 위치를 고르고 이유를 설명하세요.', 'Neuromuscular junction과 skeletal muscle을 확인할 수 있어요. Motor signal이 그 근처까지 도달했으므로 이후 전달이나 수축 단계가 후보예요.', 'Reflex arc를 순서대로 추적하고 측정이 가리키는 구간을 식별한다.'], [
    ['Stretch reflex의 receptor 예는?', 'Muscle spindle', ['Pancreatic islet', 'Alveolus', 'Thyroid follicle'], 'Muscle spindle은 길이 변화에 반응해요.'],
    ['Sensory neuron이 spinal cord에 신호를 보낼 때 방향은?', 'Afferent', ['Efferent', 'Endocrine', 'Autocrine만'], 'CNS 쪽으로 들어오는 신호예요.'],
    ['간단한 stretch reflex에서 직접 excitatory input을 받을 수 있는 것은?', '같은 muscle에 가는 motor neuron', ['모든 감각 receptor가 동시에', 'Pancreatic beta cell', '골격의 모든 bone cell'], '해당 muscle의 motor neuron에 신호가 전달돼요.'],
    ['Reflex가 모두 monosynaptic인가요?', '일부 reflex에는 interneurons가 관여한다.', ['모든 reflex가 반드시 같은 한 접합을 쓴다.', '모든 reflex에 axon이 없다.', '모든 reflex가 hormone으로만 작동한다.'], '경로에 따라 synapse 수가 달라요.'],
    ['Skeletal muscle과 motor neuron이 만나는 곳은?', 'Neuromuscular junction', ['Dorsal root ganglion', 'Nuclear pore', 'Capillary lumen'], '이곳에서 neuron의 신호가 muscle로 전달돼요.'],
    ['Motor signal은 있는데 수축이 없을 때 우선 확인할 곳은?', 'Neuromuscular junction과 muscle', ['Sensory receptor만', 'DNA replication 여부만', 'Glucose hormone 수치만'], '관찰된 신호 뒤의 단계가 후보예요.'],
    ['의식적인 판단보다 먼저 spinal reflex가 시작될 수 있는 이유는?', 'Spinal cord에서 반응 경로를 연결할 수 있다.', ['Brain은 어떤 정보도 받지 못한다.', '모든 muscle이 자동으로만 움직인다.', 'Reflex는 tissue에 신호가 필요 없다.'], 'Spinal circuit에서 출력 신호가 시작될 수 있어요.'],
    ['Sensory signal만 확인됐을 때 확실히 말할 수 있는 것은?', '입력 경로의 일부가 작동했다.', ['Motor output과 수축이 반드시 일어났다.', '특정 synapse가 고장 난 것이 확실하다.', 'Brain의 활동이 모두 정지했다.'], '감각 입력과 이후 단계는 따로 관찰해요.']
  ]);

anatomyLesson(nervousUnitIndex, 'autonomic-control', 'Autonomic Control & Organ Responses',
  '같은 상황에서도 heart와 digestive tract의 반응이 어떻게 다른지 해석해요.',
  '장면별 organ activity 비교', 'Activity (% of own baseline)', 160, [
    ['Baseline', 'Heart와 Gut activity를 각자의 기준값인 100%로 놓았어요.', [['Heart', 100], ['Gut', 100]]],
    ['Brief stressor', '이 가상 장면에서 Heart는 140%, Gut은 65%예요. 한 상황에서 두 표적이 다른 방향으로 반응했어요.', [['Heart', 140], ['Gut', 65]]],
    ['Recovery', 'Heart는 102%, Gut은 95%예요. 두 값이 각자 100%에 가까워져요.', [['Heart', 102], ['Gut', 95]]]
  ], [
    ['1. Autonomic과 somatic 출력', 'Somatic motor pathways는 skeletal muscle에 신호를 보내요. Autonomic pathways는 cardiac muscle, smooth muscle과 glands의 기능을 조절하는 데 관여해요.', '많은 autonomic 경로에는 CNS에서 ganglion까지의 preganglionic neuron과, ganglion에서 target으로 이어지는 postganglionic neuron이 있어요. Reflex의 출력이 어느 조직에 향하는지 먼저 확인하세요.'],
    ['2. Sympathetic과 parasympathetic', 'Sympathetic과 parasympathetic divisions는 여러 장기에 다른 영향을 줄 수 있어요. 예를 들어 이 가상 stressor에서는 heart activity가 높아지고 일부 gut activity가 낮아지는 패턴을 사용했어요.', '모든 organ에 두 division이 같은 방식으로 들어오는 것은 아니에요. 상황의 이름만 보고 모든 장기가 일제히 같은 방향으로 움직인다고 가정하지 마세요.'],
    ['3. Target과 receptor의 중요성', '같은 neurotransmitter가 방출돼도 target의 receptor와 downstream response에 따라 결과가 달라져요. 이를 이해하면 한 autonomic division이 여러 장기에 다른 효과를 낼 수 있다는 점을 설명할 수 있어요.', '예를 들어 heart와 digestive tract는 기능과 조절 신호가 달라요. 그래프에서 organ 이름, 측정한 activity의 종류, 각 막대를 나눈 기준값을 따로 적으세요.'],
    ['4. Recovery의 근거 읽기', 'Stress 직후와 recovery에서 어느 값이 기준에 가까워졌는지 계산해요. Heart는 140%에서 102%로, Gut은 65%에서 95%로 움직이므로 방향은 다르지만 둘 다 시작점에 가까워졌어요.', '이런 가상 자료는 organ activity의 결과를 보여줘요. 변화가 sympathetic signal 감소, parasympathetic signal 증가, 혹은 다른 요인과 관련 있는지 구별하려면 추가 측정이 필요해요.']
  ], ['두 organ의 회복량 비교', 'Stressor와 Recovery 사이에 각 baseline과의 거리가 얼마나 줄었는지 계산하세요. 하나의 신호가 두 organ에 똑같이 작용했다고 결론 내릴 수 있나요?', 'Heart는 40에서 2로 38 percentage points, Gut은 35에서 5로 30 percentage points 줄었어요. 그래프만으로 각 경로의 신호 변화를 확정할 수 없어요.', 'Autonomic target을 식별하고 여러 organ의 반응 방향과 회복을 비교한다.'], [
    ['Somatic motor output의 대표 표적은?', 'Skeletal muscle', ['Heart muscle만', 'Gland만', 'Smooth muscle만'], 'Somatic motor neuron은 skeletal muscle을 조절해요.'],
    ['Autonomic 경로에서 CNS와 가까운 첫 neuron은?', 'Preganglionic neuron', ['Postganglionic neuron', 'Muscle spindle', 'Epithelial cell'], '이 neuron이 CNS에서 autonomic ganglion 쪽으로 연결돼요.'],
    ['Postganglionic neuron은 어디를 연결하나요?', 'Ganglion과 target', ['두 DNA strands', 'Muscle과 bone을 직접 붙이는 곳', 'Nucleus와 ribosome만'], 'Ganglion에서 표적 조직으로 신호를 보내요.'],
    ['Brief stressor에서 Gut activity는?', '기준보다 낮다.', ['기준보다 높다.', '정확히 기준과 같다.', '140%다.'], '65%는 이 신호 자체 기준의 100%보다 낮아요.'],
    ['Recovery에서 Heart의 남은 편차는?', '2 percentage points', ['38 percentage points', '40 percentage points', '102 percentage points'], '102에서 100을 빼요.'],
    ['같은 neurotransmitter에 organ이 다르게 반응할 수 있는 이유는?', 'Receptor와 downstream response가 다를 수 있다.', ['모든 target에 같은 receptor만 있다.', 'Neurotransmitter는 절대 receptor와 만나지 않는다.', '모든 organ의 기능이 같다.'], '표적의 구조와 반응 경로가 결과에 영향을 줘요.'],
    ['Heart 140%, Gut 65%에서 140과 65를 직접 비교하면?', '각자의 baseline에서 얼마나 바뀌었는지 비교할 수 있다.', ['실제 동일 단위의 양이 정확히 75만큼 다르다.', '어떤 neuron이 작동했는지 확정할 수 있다.', 'Gut 자체의 baseline이 65%다.'], '각 막대의 분모는 서로 달라요.'],
    ['Organ activity만으로 알기 어려운 것은?', '어떤 경로의 neural signal이 변화를 일으켰는지', ['막대가 기준보다 높은지', 'Heart가 102%인지', 'Gut에서 편차가 줄었는지'], '가능한 조절 경로를 구분할 추가 자료가 필요해요.']
  ]);

foundationCheckpoints['autonomic-control'] = {
  prompt: '가상 reflex를 조사했어요. Stretch 뒤 sensory signal은 4 ms, spinal cord에서 나오는 motor signal은 11 ms에 기록됐지만 수축은 관찰되지 않았어요. 신호의 통과 지점을 순서대로 그려 보고 두 기록 사이의 시간차를 계산하세요. 이후 어느 두 곳을 조사할지와 현재 자료로 확정할 수 없는 원인을 설명하세요.',
  solution: 'Muscle spindle → sensory neuron → spinal cord → motor neuron → neuromuscular junction → skeletal muscle이에요. 두 기록 사이 차이는 7 ms예요. Motor signal이 기록된 위치 이후의 axon 전달 여부를 확인하고, neuromuscular junction과 muscle 반응을 조사할 수 있어요. 현재 자료만으로 전달 실패와 muscle 수축 실패를 구분할 수 없어요.',
  rubric: '4점 · 경로 순서 1점, 시간차 1점, 조사 위치와 이유 1점, 자료 한계 1점.'
};

function drawNervousDiagram(theme, [stage], ctx, text, line, dot) {
  const ink = '#193c48';
  const accent = '#753f86';
  ctx.fillStyle = '#eff8f7';
  ctx.fillRect(0, 0, 430, 280);

  if (theme === 'membrane-potential') {
    const samples = [[30,-70],[85,-70],[115,-55],[134,-28],[150,30],[165,35],[191,0],[218,-55],[245,-81],[266,-75],[298,-70],[356,-70]];
    const y = voltage => 42 + (40 - voltage) * 1.55;
    for (const voltage of [-80, -55, -30, 0, 30]) {
      line([[60, y(voltage)], [403, y(voltage)]], voltage === -55 ? '#8b5b78' : '#c1dbd8', 1);
      text(String(voltage), 22, y(voltage) + 4, ink, 13);
    }
    const points = samples.map(([x, voltage]) => [x * .95 + 39, y(voltage)]);
    const regions = [points.slice(0, 3), points.slice(2, 6), points.slice(5)];
    line(points, '#739b9d', 3);
    line(regions[stage], accent, 5);
    text('Membrane potential (mV)', 22, 26, ink, 17);
    text('Threshold', 322, y(-55) - 7, '#753f86', 13);
    text('Time →', 345, 263, ink, 15);
    return;
  }

  const reflex = theme === 'reflex-pathways';
  const labels = reflex
    ? [['Muscle spindle', 'Sensory input'], ['Spinal cord', 'Integration'], ['Skeletal muscle', 'Motor output']]
    : [['Dendrites', 'Cell body'], ['Axon', 'Myelin'], ['Axon terminals', 'Target cell']];
  text(reflex ? 'Stretch reflex pathway' : 'Signal through a neuron', 25, 43, ink, 20);
  labels.forEach(([main, sub], index) => {
    const x = 22 + index * 134;
    ctx.beginPath();
    ctx.fillStyle = index === stage ? '#e2cbe8' : '#d4ebe8';
    ctx.roundRect(x, 84, 117, 103, 14);
    ctx.fill();
    dot(x + 18, 103, 6, index === stage ? accent : '#457d85');
    text(main, x + 8, 139, ink, 13);
    text(sub, x + 8, 162, ink, 13);
    if (index < 2) text('→', x + 118, 139, ink, 17);
  });
  text(reflex ? ['Spindle senses stretch', 'Signal enters CNS', 'Muscle can contract'][stage] :
    ['Inputs arrive', 'Action potential travels', 'Signal reaches target'][stage], 25, 237, ink, 17);
}
