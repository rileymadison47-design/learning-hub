'use strict';

anatomyUnits.push({ id: 'bio-reproductive', title: 'Reproductive System', lessons: [] });
const reproductiveIndex = anatomyUnits.length - 1;
function reproductiveLesson(theme, title, intro, lab, axis, max, states, chapters, exercise, questions, sources) {
  anatomyReferences[theme] = sources;
  anatomyLesson(reproductiveIndex, theme, title, intro, lab, axis, max, states, chapters, exercise,
    questions.map(([q, answer, a, b, c, reason]) => [q, answer, [a, b, c], reason]));
}
const ovarianSource = ['OpenStax · Ovarian Reproductive System', openStaxAnatomy + '27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system'];

reproductiveLesson('gametogenesis','Reproductive Anatomy & Gametogenesis','Sperm와 oocyte가 어디에서 형성되고 이동하는지 구조에 연결해요.','두 gamete의 출발점과 이동 경로','',0,[
 ['Sperm pathway','Sperm는 seminiferous tubules에서 만들어지고 epididymis에서 성숙한 뒤 ductus deferens로 이동할 수 있어요.',[0]],
 ['Oocyte pathway','Oocyte는 ovary의 follicle에서 발달하고 ovulation 뒤 uterine tube에 들어갈 수 있어요.',[1]],
 ['Meiosis','Meiosis를 거치면 chromosome sets가 diploid에서 haploid로 줄어요. 두 haploid gametes가 만나면 diploid zygote가 형성될 수 있어요.',[2]]
 ],[
 ['1. Testes와 sperm 경로','Seminiferous tubules에서는 germ cells가 단계적으로 발달해요. Sertoli cells는 발달을 지원하고 Leydig cells는 testosterone을 분비합니다.','Sperm는 epididymis에서 성숙하고 ductus deferens 등으로 이어져요. Seminal vesicles와 prostate의 분비물이 합쳐진 semen과 sperm cell 자체는 구분하세요.'],
 ['2. Ovaries, uterine tubes와 uterus','Ovary의 follicle은 발달하는 oocyte를 둘러싸요. 배출된 oocyte가 uterine tube에 들어가면 cilia와 관의 움직임이 이동에 기여할 수 있어요.','Uterus 안쪽의 endometrium은 cycle에 따라 달라져요. Cervix는 uterus의 아래 부분으로 vagina 쪽과 연결됩니다.'],
 ['3. Spermatogenesis와 oogenesis','Spermatogenesis에서 한 primary spermatocyte는 meiosis를 통해 네 haploid spermatids를 만들 수 있어요. 그 뒤 형태를 갖추는 과정이 이어집니다.','Oogenesis에서는 cytoplasm 분배가 비대칭이에요. 일반적으로 한 큰 기능적 cell과 작은 polar bodies가 생겨요. Ovulation 때 배출된 secondary oocyte의 meiosis II는 보통 fertilization에 반응해 완결됩니다.'],
 ['4. Chromosome set와 단계 비교','Diploid와 haploid는 chromosome sets의 수를 나타내요. DNA replication으로 DNA 양이 늘어도 새로운 chromosome set을 얻었다는 의미는 아니에요.','기관, cell 이름, chromosome set을 별도의 열에 적어 보세요. 경로에 있는 모든 cell이 같은 단계의 meiosis를 겪는다고 가정하지 않아요.']
 ],['두 경로 맞추기','Sperm가 생성되고 성숙하는 위치를 차례로 쓰고, ovulation 뒤 oocyte가 들어갈 수 있는 관을 표시하세요.','Seminiferous tubules → epididymis 순서예요. Oocyte는 ovary에서 나와 uterine tube에 들어갈 수 있어요.','Reproductive structures를 찾고 meiosis 산물과 gamete 이동을 추적한다.'],[
 ['Sperm 생성 장소는?','Seminiferous tubules','Prostate','Uterus','Ureter','Testes의 seminiferous tubules에서 발달해요.'],
 ['Sperm의 성숙과 관련된 곳은?','Epididymis','Endometrium','Thymus','Renal pelvis','생성 뒤 epididymis를 지나며 성숙해요.'],
 ['Testosterone을 분비하는 세포는?','Leydig cells','Sertoli cells만','Platelets','Ciliated epithelial cells만','Leydig cells가 steroid hormone을 분비해요.'],
 ['Oocyte를 둘러싸는 ovarian 구조는?','Follicle','Villus','Alveolus','Nephron','Follicle이 oocyte 발달에 관여해요.'],
 ['Ovulation 뒤 oocyte가 들어갈 수 있는 곳은?','Uterine tube','Ureter','Aorta','Ductus deferens','Ovary와 uterus 사이의 대표 이동 경로예요.'],
 ['한 primary spermatocyte에서 나올 수 있는 haploid spermatids 수는?','네 개','한 개만','두 개만','항상 여덟 개','Meiosis 결과 네 spermatids가 생길 수 있어요.'],
 ['Oogenesis에서 cytoplasm 분배가 비대칭인 결과는?','큰 cell 하나와 작은 polar bodies','같은 크기의 모든 산물','네 개의 diploid ova','Chromosome sets가 늘어남','대부분의 cytoplasm이 큰 cell에 남아요.'],
 ['두 haploid gametes가 결합한 결과는?','Diploid zygote','Haploid zygote만','두 polar bodies','같은 sperm 두 개','각 gamete가 한 set을 제공해요.']
 ],[ovarianSource,['OpenStax · Testicular Reproductive System',openStaxAnatomy+'27-1-anatomy-and-physiology-of-the-testicular-reproductive-system']]);

reproductiveLesson('ovarian-cycle','Hormonal Regulation & Cycle Data','Ovarian events와 endometrium 변화를 같은 시간 순서에 놓고 hormone 자료를 해석해요.','가상 cycle의 hormone signal','Relative signal (model units)',100,[
 ['Follicular','LH 15, Progesterone 10이에요. Follicle이 발달하는 구간의 예예요.',[['LH',15],['Progesterone',10]]],
 ['Periovulatory','LH가 90, Progesterone은 15예요. LH surge 주변의 한 시점이에요.',[['LH',90],['Progesterone',15]]],
 ['Luteal','LH 15, Progesterone 75예요. Corpus luteum의 활동과 연결해 해석해요.',[['LH',15],['Progesterone',75]]]
 ],[
 ['1. Hypothalamus에서 gonads까지','Hypothalamus의 GnRH가 anterior pituitary의 FSH와 LH 분비에 관여해요. FSH와 LH는 ovaries와 testes의 기능을 조절할 수 있어요.','Ovary에서 FSH는 follicle 발달에 기여하고 LH surge는 ovulation과 연결돼요. Testes에서는 LH가 Leydig cells에, FSH가 Sertoli cells의 기능에 영향을 줄 수 있어요.'],
 ['2. Follicular phase와 ovulation','Follicle이 발달하며 estradiol 신호가 달라져요. 많은 시기에 feedback이 억제 방향이지만, ovulation 전 일정 시간 높은 estradiol은 LH surge를 촉진할 수 있어요.','이 positive feedback 구간은 전체 cycle을 설명하는 규칙 하나가 아니에요. 시점에 따라 같은 hormone이 축에 미치는 영향을 나눠 생각하세요.'],
 ['3. Luteal phase와 endometrium','Ovulation 후 남은 follicle은 corpus luteum이 되어 progesterone을 분비할 수 있어요. Progesterone은 endometrium이 secretory phase를 유지하는 데 관여해요.','임신이 성립하지 않는 cycle에서 corpus luteum 기능이 떨어지면 progesterone과 estradiol이 감소할 수 있고, endometrium의 일부가 탈락하면서 menstruation이 일어납니다.'],
 ['4. 그래프는 일정표가 아니에요','Day 1은 보통 bleeding이 시작된 날로 기록하지만 cycle length와 ovulation 시점은 다를 수 있어요. 그래프의 높이는 가상 상대 신호이며 개인의 실제 hormone 농도가 아니에요.','세 장면만으로 LH surge가 시작된 정확한 시각이나 지속 시간은 알 수 없어요. 시점을 좁히려면 더 촘촘한 연속 자료가 필요합니다.']
 ],['두 cycle을 같은 줄에','LH peak 장면과 progesterone이 높은 장면을 고르고, 각각 관련 ovarian 구조 또는 사건을 연결하세요.','Periovulatory LH surge는 ovulation과 연결돼요. Luteal progesterone은 corpus luteum과 연결할 수 있어요.','Ovarian cycle과 endometrial response를 구분하고 hormone 시계열을 해석한다.'],[
 ['GnRH를 내보내는 곳은?','Hypothalamus','Uterine tube','Corpus luteum만','Adrenal medulla','Hypothalamus가 축의 상류에 있어요.'],
 ['FSH가 ovary에서 돕는 과정은?','Follicle development','Ureter transport','Gas diffusion','Fibrin removal','Follicle 성장에 관여해요.'],
 ['Ovulation과 관련된 짧은 신호 증가는?','LH surge','ADH surge만','Cortisol 감소만','Bicarbonate 증가','LH가 급증하는 구간과 연결돼요.'],
 ['Corpus luteum의 대표 분비 물질은?','Progesterone','Bile','Hemoglobin','Amylase','Luteal phase에 progesterone이 증가할 수 있어요.'],
 ['모형의 Luteal progesterone은?','75','15','90','10','Luteal 장면의 progesterone 막대예요.'],
 ['Sustained high estradiol이 ovulation 전 LH 증가를 촉진하는 것은?','Positive feedback','Filtration','Diffusion만','Negative feedback만','특정 구간에서는 앞 단계 자극을 확대해요.'],
 ['Cycle 모델만 보고 알기 어려운 것은?','개인의 정확한 ovulation 날짜','자료에서 LH가 높은 장면','Luteal 막대의 값','축에 표시된 단위','Cycle timing은 사람과 시기에 따라 달라요.'],
 ['Corpus luteum 기능이 감소할 때 흔한 변화는?','Progesterone이 줄 수 있다.','모든 hormone이 반드시 증가한다.','Haploid cells가 diploid로 바뀐다.','LH surge가 항상 그 즉시 발생한다.','Progesterone을 공급하던 구조의 활동이 감소해요.']
 ],[ovarianSource]);

reproductiveLesson('fertilization-implantation','Fertilization, Implantation & Pregnancy','Fertilization과 implantation을 위치와 시간으로 구분하고 placenta의 교환을 설명해요.','Uterine tube에서 endometrium까지','',0,[
 ['Fertilization','Sperm와 oocyte가 만나는 대표 위치는 uterine tube의 ampulla예요. 결합 뒤 diploid zygote가 형성될 수 있어요.',[0]],
 ['Cleavage','Zygote가 uterine tube를 이동하는 동안 cell divisions가 일어나요. 초기에는 cell 수가 늘어도 전체 크기가 크게 늘지 않아요.',[1]],
 ['Implantation','Blastocyst가 uterus에 도착하면 endometrium에 자리 잡을 수 있어요. 이 과정은 fertilization 뒤에 일어나요.',[2]]
 ],[
 ['1. Fertilization의 위치','Fertilization은 보통 uterine tube에서 일어나요. Sperm와 oocyte의 membrane이 융합한 뒤 두 gametes의 chromosome sets가 한 cell의 발달에 기여합니다.','Oocyte의 변화가 추가 sperm과의 결합을 제한하는 데 기여해요. Zygote의 형성과 uterus 벽에 자리 잡는 일을 시간 순서로 나눠요.'],
 ['2. Cleavage와 blastocyst','초기 cleavage에서는 한 cell이 여러 작은 cells로 나뉘어요. 이동하는 동안 초기 구조가 발달해 blastocyst가 형성될 수 있습니다.','Blastocyst가 endometrium에 자리 잡는 것이 implantation이에요. Fertilization이 일어나도 implantation 결과나 이후 발달을 그 사실만으로 확정할 수 없어요.'],
 ['3. hCG와 초기 endocrine support','초기에는 발달 중인 trophoblast에서 나오는 hCG가 corpus luteum의 기능을 유지하는 데 기여해요. Corpus luteum의 progesterone은 endometrium 유지에 관여합니다.','이후 placenta가 progesterone을 비롯한 hormones의 주요 공급원으로 역할을 이어받아요. 신호가 처음 나오는 위치와 표적을 순서대로 표시하세요.'],
 ['4. Placenta와 두 circulation','Placenta에서는 maternal blood와 fetal blood가 일반적으로 각자의 통로에 있으며, 두 흐름이 가까워져 gases와 nutrients 등을 교환할 수 있어요.','Umbilical vessels는 fetal circulation을 placenta와 연결해요. 물질이 두 쪽 사이를 이동할 수 있다는 사실과 두 혈액이 그대로 한 공간에 섞인다는 주장은 달라요.']
 ],['위치와 시간 구분','Fertilization과 implantation을 각각 어디에서 일어나는지 표시하고 두 사건 사이의 발달 단계 하나를 쓰세요.','Fertilization은 보통 uterine tube, implantation은 uterine endometrium이에요. 그 사이에 cleavage와 blastocyst 형성이 일어날 수 있어요.','Fertilization에서 implantation까지 경로를 그리며 초기 호르몬과 placenta의 역할을 설명한다.'],[
 ['Fertilization이 일반적으로 일어나는 곳은?','Uterine tube','Endometrium에서만','Bladder','Urethra','Ampulla가 대표적인 위치예요.'],
 ['Cleavage에서 먼저 증가하는 것은?','Cell 수','Chromosome sets가 매번 두 배','전체 embryo 크기만','Uterus의 수','초기에는 더 작은 cells로 나뉘어요.'],
 ['Implantation에서 자리를 잡는 구조는?','Blastocyst','Sperm만','Corpus luteum','Placenta 전체가 먼저 형성된 뒤의 zygote','Blastocyst가 endometrium에 자리 잡아요.'],
 ['Implantation이 일어나는 조직은?','Endometrium','Epididymis','Renal cortex','Seminiferous tubule','Uterus 안쪽 조직이에요.'],
 ['초기 corpus luteum 유지에 기여하는 신호는?','hCG','ADH','TSH','Amylase','Trophoblast의 hCG가 관련돼요.'],
 ['초기 corpus luteum의 progesterone이 도울 수 있는 것은?','Endometrium 유지','Sperm maturation만','Oxygen을 직접 합성','Urethra 확장만','임신 초기의 uterine 환경 유지에 기여해요.'],
 ['Placenta에서 gases가 교환된다는 것은?','분리된 두 순환 사이를 물질이 건널 수 있다.','두 혈액이 반드시 그대로 섞인다.','Fetal blood가 없다는 뜻이다.','두 혈액의 농도가 반드시 같다.','두 순환과 교환 경계를 구분해요.'],
 ['맞는 순서는?','Fertilization → cleavage → implantation','Implantation → fertilization → cleavage','Cleavage → implantation → fertilization','Implantation → cleavage → fertilization','Zygote 형성 뒤 divisions와 implantation이 이어져요.']
 ],[['OpenStax · Fertilization',openStaxAnatomy+'28-1-fertilization'],['OpenStax · Embryonic Development',openStaxAnatomy+'28-2-embryonic-development']]);

reproductiveLesson('contraception-evidence','Contraception, Fertility & Evidence','Mechanism과 관찰 outcome을 나누고 가상 연구의 분모와 기간을 확인해요.','가상 집단의 12개월 관찰','Observed pregnancy (%)',20,[
 ['Equal groups','방법 A는 200명 중 8건, B는 200명 중 16건이에요. 비율은 4%와 8%예요.',[['Method A',4],['Method B',8]]],
 ['Equal counts','같은 6건이 A는 300명 중, B는 150명 중 관찰됐어요. 비율은 2%와 4%예요.',[['Method A',2],['Method B',4]]],
 ['Different use patterns','가상의 같은 방법에서 Typical use는 10%, Consistent use는 2%예요. 비교 조건을 함께 읽으세요.',[['Typical',10],['Consistent',2]]]
 ],[
 ['1. 어떤 단계를 바꾸는가','Barrier methods는 sperm가 oocyte에 도달할 가능성을 줄이는 방식으로 작용해요. 여러 hormonal methods는 ovulation이나 cervical mucus 등에 영향을 줄 수 있습니다.','방법 이름을 암기하기 전에 작용하는 구조와 과정을 표시하세요. Pregnancy prevention과 STI prevention은 별도의 outcome으로 비교합니다.'],
 ['2. Typical use와 consistent use','Typical-use 자료는 정해진 방법을 실제 생활에서 사용하는 여러 경우를 포함해요. 사용이 연구 조건대로 일정했던 집단이나 perfect-use 추정과 비교하면 결과가 달라질 수 있습니다.','연구마다 사용 조건의 정의가 다를 수 있어요. 12개월 누적 관찰률과 한 번의 사건에서의 확률을 같은 수치처럼 비교하지 않아요.'],
 ['3. Fertility의 여러 단계','Fertilization에 이르려면 gamete 형성, 이동, ovulation과 만나는 시간 등 여러 조건이 맞아야 해요. Implantation과 이후 발달에는 또 다른 조건이 관여합니다.','서로 다른 fertility interventions는 다른 단계에 초점을 둬요. 예를 들어 IVF에서는 fertilization을 몸 밖에서 진행할 수 있지만 이후 implantation은 별개의 과정이에요.'],
 ['4. Absolute와 relative 비교','4%와 8%의 차이는 4 percentage points이고 4%는 8%의 절반이에요. 어느 방식으로 비교했는지 문장에 표시하세요.','표는 계산용 가상 자료예요. 실제 비교에서는 추적 기간, outcome, 표본 수, 참가자 차이와 중도 이탈 사례도 읽어야 해요.']
 ],['건수와 비율을 구분','Equal counts에서 두 방법의 비율을 계산하고 건수만 비교할 때 무엇이 빠지는지 쓰세요.','A 2%, B 4%예요. 건수는 같지만 분모가 달라요. 추적 기간과 outcome 정의도 같아야 해요.','가상 자료에서 분모와 outcome을 확인하고 fertility 및 contraception의 기전을 연결한다.'],[
 ['Barrier method의 대표적인 작용은?','Sperm의 이동을 제한한다.','모든 경우에 ovulation을 직접 멈춘다.','Embryo의 cleavage를 늘린다.','모든 hormone 분비를 멈춘다.','Sperm가 oocyte에 닿는 경로에 작용해요.'],
 ['일부 hormonal methods가 바꿀 수 있는 것은?','Ovulation 또는 cervical mucus','Ureter에서 urine 운반','Alveolar pressure만','Bile production만','Hormonal signals가 reproductive 과정에 영향을 줘요.'],
 ['6건/300명의 비율은?','2%','4%','6%','18%','6÷300×100이에요.'],
 ['6건/150명의 비율은?','4%','2%','6%','15%','6÷150×100이에요.'],
 ['4%와 8%의 절대 차이는?','4 percentage points','50 percentage points','12 percentage points','0 percentage points','8에서 4를 빼요.'],
 ['Typical-use rate를 읽을 때 확인할 것은?','추적 기간과 사용 조건의 정의','막대 색만','표의 줄 수','참가자의 이름만','사용 조건과 시간 범위를 알아야 해요.'],
 ['IVF에서 몸 밖에서 진행할 수 있는 단계는?','Fertilization','Uterine implantation 자체','Placental blood flow의 모든 단계','Childbirth','Fertilization과 implantation은 구분해요.'],
 ['Pregnancy outcome만 조사한 표로 알기 어려운 것은?','STI prevention 효과','가상 집단의 pregnancy 비율','그래프에서 두 막대 차이','분모가 동일한지','별개의 outcome은 별도로 측정해야 해요.']
 ],[['CDC · Contraception and Birth Control Methods','https://www.cdc.gov/contraception/about/']]);

foundationCheckpoints['contraception-evidence'] = {
 prompt: '가상 cycle X에서는 한 시점 LH가 85 units이고 이후 progesterone이 70 units예요. 두 관찰을 ovarian events와 연결하고 fertilization과 implantation의 위치를 각각 쓰세요. 별도 12개월 관찰에서 A는 8/400, B는 12/300이에요. 비율과 절대 차이를 계산하세요.',
 solution: 'LH surge는 ovulation과, 이후 progesterone 증가는 corpus luteum과 연결할 수 있어요. Fertilization은 보통 uterine tube, implantation은 endometrium이에요. 관찰 비율은 A 2%, B 4%로 차이는 2 percentage points예요.',
 rubric: '5점 · 두 hormone 연결 각 1점, 두 위치 1점, 두 비율 1점, 절대 차이와 단위 1점.'
};

function drawReproductiveDiagram(theme,[stage],ctx,text,line,dot) {
  const ink='#193c48';
  ctx.fillStyle='#f8f1f5';
  ctx.fillRect(0,0,430,280);
  const development=theme==='fertilization-implantation';
  const rows=development
    ? [['Uterine tube','Fertilization'],['Tube transit','Cleavage'],['Endometrium','Implantation']]
    : [['Seminiferous tubules','→ Epididymis → Ductus deferens'],['Ovary','→ Uterine tube'],['Meiosis','Diploid → haploid']];
  text(development?'Fertilization to implantation':'Gametogenesis and transport',22,29,ink,18);
  rows.forEach(([title,detail],i)=>{
    const y=68+i*64;
    ctx.fillStyle=i===stage?'#e9cadf':'#ebe5eb';
    ctx.beginPath();
    ctx.roundRect(20,y,390,50,12);
    ctx.fill();
    dot(42,y+24,7,i===stage?'#793c77':'#a69ba8');
    text(title,61,y+20,ink,15);
    text(detail,61,y+38,ink,13);
    if(development&&i<2)line([[42,y+47],[42,y+64]],'#a67a9d',2);
  });
}
