import React, { useState } from 'react';
import { 
  BookOpen, 
  Map, 
  Eye, 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  Trophy,
  AlertTriangle,
  UserCheck,
  Flag
} from 'lucide-react';

export default function BadmintonRulesApp() {
  const [activeTab, setActiveTab] = useState('rules');

  const renderContent = () => {
    switch (activeTab) {
      case 'rules': return <RulesSection />;
      case 'court': return <CourtSection />;
      case 'umpire': return <UmpireSection />;
      case 'quiz': return <QuizSection />;
      default: return <RulesSection />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-emerald-700 text-white shadow-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <Trophy size={28} className="text-yellow-400" />
          <h1 className="text-2xl font-bold tracking-wide">羽毛球规则与裁判指南</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto md:flex md:items-start md:gap-6 md:p-6 md:mt-4">
        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-col w-64 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
          <NavItem id="rules" icon={<BookOpen size={20} />} label="基础规则与计分" activeTab={activeTab} onClick={setActiveTab} />
          <NavItem id="court" icon={<Map size={20} />} label="互动场地解析" activeTab={activeTab} onClick={setActiveTab} />
          <NavItem id="umpire" icon={<Eye size={20} />} label="裁判执裁要点" activeTab={activeTab} onClick={setActiveTab} />
          <NavItem id="quiz" icon={<HelpCircle size={20} />} label="规则随堂测验" activeTab={activeTab} onClick={setActiveTab} />
        </nav>

        {/* Main Content */}
        <main className="flex-1 bg-white md:rounded-xl shadow-sm border border-slate-200 min-h-[70vh]">
          {renderContent()}
        </main>
      </div>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center h-16 z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <MobileNavItem id="rules" icon={<BookOpen size={24} />} label="规则" activeTab={activeTab} onClick={setActiveTab} />
        <MobileNavItem id="court" icon={<Map size={24} />} label="场地" activeTab={activeTab} onClick={setActiveTab} />
        <MobileNavItem id="umpire" icon={<Eye size={24} />} label="裁判" activeTab={activeTab} onClick={setActiveTab} />
        <MobileNavItem id="quiz" icon={<HelpCircle size={24} />} label="测验" activeTab={activeTab} onClick={setActiveTab} />
      </nav>
    </div>
  );
}

// --- Navigation Components ---
const NavItem = ({ id, icon, label, activeTab, onClick }) => {
  const isActive = activeTab === id;
  return (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center gap-3 px-5 py-4 text-left transition-colors font-medium border-l-4 ${
        isActive 
          ? 'bg-emerald-50 text-emerald-700 border-emerald-600' 
          : 'text-slate-600 border-transparent hover:bg-slate-50 hover:text-emerald-600'
      }`}
    >
      {icon}
      {label}
    </button>
  );
};

const MobileNavItem = ({ id, icon, label, activeTab, onClick }) => {
  const isActive = activeTab === id;
  return (
    <button
      onClick={() => onClick(id)}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
        isActive ? 'text-emerald-600' : 'text-slate-500'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
};

// --- Section 1: Rules ---
const RulesSection = () => (
  <div className="p-6 md:p-8 animate-fadeIn">
    <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-2 border-slate-100">基础规则与计分</h2>
    
    <div className="space-y-8">
      <RuleCard 
        title="得分机制 (21分制)" 
        items={[
          "现代羽毛球采用 21分制（每球得分制），即赢得该回合的一方得分。",
          "比赛通常采用 三局两胜制，先胜两局者赢得比赛。",
          "当比分达到 20平 时，需领先 2分 的一方胜出该局（例如 22-20）。",
          "如果比分一直胶着，先达到 30分 的一方胜出（即 29平 时，谁得第30分谁赢）。"
        ]}
      />
      
      <RuleCard 
        title="发球与接发球" 
        items={[
          "发球方得分为偶数（0, 2, 4...）时，在 右发球区 发球；得分为奇数（1, 3, 5...）时，在 左发球区 发球。",
          "双打中，只有发球方得分时，发球方两名球员才互换左右站位。接发球方站位保持不变。",
          "世界羽联最新规定：发球击球瞬间，整个羽毛球必须低于 1.15米（取消了传统的“过腰过手”判断，采用固定高度）。",
          "发球必须是连续向前的挥拍动作，不能有明显的停顿或假动作骗人。"
        ]}
      />
      
      <RuleCard 
        title="常见比赛犯规" 
        items={[
          "触网：比赛进行中，球员的球拍、身体或衣服触及球网。",
          "过网击球：在羽毛球越过网到达自己场地之前，提前伸过网击球（但击球后球拍顺势过网不犯规）。",
          "连击/两次击球：同一球员连续击球两次，或双打中两名球员各击球一次。",
          "界外球：羽毛球落点在边界线外（压线算界内），或从网下穿过，或碰到天花板/墙壁。"
        ]}
      />
    </div>
  </div>
);

const RuleCard = ({ title, items }) => (
  <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
    <h3 className="text-lg font-bold text-emerald-800 mb-3 flex items-center gap-2">
      <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
      {title}
    </h3>
    <ul className="space-y-2 text-slate-700 leading-relaxed">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span className="text-emerald-500 mt-1">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

// --- Section 2: Court Diagram (Interactive) ---
const CourtSection = () => {
  const [highlightMode, setHighlightMode] = useState('full'); // full, singlesServe, doublesServe, singlesPlay, doublesPlay

  return (
    <div className="p-6 md:p-8 animate-fadeIn flex flex-col h-full">
      <h2 className="text-2xl font-bold text-slate-800 mb-2 border-b pb-2 border-slate-100">互动场地解析</h2>
      <p className="text-sm text-slate-500 mb-6">点击下方按钮，查看不同比赛模式下的有效区域（绿色高亮部分为右半区发球时的有效落点或比赛边界）。</p>

      <div className="flex flex-wrap gap-2 mb-6">
        <CourtToggleButton active={highlightMode === 'full'} onClick={() => setHighlightMode('full')} label="完整场地" />
        <CourtToggleButton active={highlightMode === 'singlesServe'} onClick={() => setHighlightMode('singlesServe')} label="单打发球区域" />
        <CourtToggleButton active={highlightMode === 'doublesServe'} onClick={() => setHighlightMode('doublesServe')} label="双打发球区域" />
        <CourtToggleButton active={highlightMode === 'singlesPlay'} onClick={() => setHighlightMode('singlesPlay')} label="单打比赛边界" />
        <CourtToggleButton active={highlightMode === 'doublesPlay'} onClick={() => setHighlightMode('doublesPlay')} label="双打比赛边界" />
      </div>

      <div className="flex-1 flex items-center justify-center min-h-[400px] bg-slate-100 rounded-xl p-4 overflow-hidden relative">
        <BadmintonCourt diagramMode={highlightMode} />
        
        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-lg shadow-sm text-xs font-medium space-y-1">
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-700"></div> 界外 / 无效区</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-400"></div> 界内 / 有效区</div>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-emerald-50 text-emerald-800 rounded-lg text-sm">
        {highlightMode === 'full' && "羽毛球场地长13.40米，双打宽6.10米，单打宽5.18米。所有线宽40毫米。"}
        {highlightMode === 'singlesServe' && "单打发球区域：细长。前至前发球线，后至最外侧底线，侧至内侧边线。发球必须越过网及前发球线，落入对角区域。"}
        {highlightMode === 'doublesServe' && "双打发球区域：短宽。前至前发球线，后至内侧底线（双打后发球线），侧至最外侧边线。发球有效区域比单打短。"}
        {highlightMode === 'singlesPlay' && "单打比赛边界：发球后，单打有效范围为内侧边线、最外侧底线组成的区域。"}
        {highlightMode === 'doublesPlay' && "双打比赛边界：发球后，双打有效范围扩大到最外侧边线、最外侧底线（全场）。"}
      </div>
    </div>
  );
};

const CourtToggleButton = ({ active, onClick, label }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
      active 
        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' 
        : 'bg-white text-slate-600 border-slate-300 hover:bg-emerald-50'
    }`}
  >
    {label}
  </button>
);

const BadmintonCourt = ({ diagramMode }) => {
  // CSS Grid approach to proportion the court
  // Top half and Bottom half (Opponent vs Player)
  // Focusing on showing the target area for a serve from Bottom-Right to Top-Left

  const getAreaColor = (areaType) => {
    if (diagramMode === 'full') return 'bg-emerald-700';
    
    // 核心逻辑：判断当前区域是否位于内侧（即不属于双打专用的左右两边）
    const isInner = areaType.includes('inner');
    const isTopLeft = areaType.includes('topLeft');

    switch (diagramMode) {
      case 'singlesServe':
        // 单打发球：目标区域必须在对角线（左上），且在内侧，同时前后有效
        if (isTopLeft && isInner && (areaType.includes('front') || areaType.includes('back'))) {
          return 'bg-emerald-400 transition-colors duration-500';
        }
        return 'bg-emerald-800 opacity-60 transition-colors duration-500';
      
      case 'doublesServe':
        // 双打发球：目标区域必须在对角线（左上），包含外侧，但后方无效（发球线变短）
        if (isTopLeft && areaType.includes('front')) {
          return 'bg-emerald-400 transition-colors duration-500';
        }
        return 'bg-emerald-800 opacity-60 transition-colors duration-500';
      
      case 'singlesPlay':
        // 单打比赛边界：只要是内侧区域（含网前、中场、后场）都算有效界内
        if (isInner) {
          return 'bg-emerald-400 transition-colors duration-500';
        }
        return 'bg-emerald-800 opacity-60 transition-colors duration-500';

      case 'doublesPlay':
         // 双打比赛边界：全场有效
         return 'bg-emerald-400 transition-colors duration-500';

      default:
        return 'bg-emerald-700';
    }
  };

  return (
    <div className="relative w-full max-w-[280px] sm:max-w-xs md:max-w-sm aspect-[1/2.2] border-4 border-white shadow-xl rotate-0 md:rotate-0 flex flex-col">
      {/* Top Half (Opponent) */}
      <div className="flex-1 flex flex-col w-full relative">
        {/* Outer Back Line Zone */}
        <div className="flex w-full h-[7.5%] border-b-2 border-white">
          <div className={`w-[8%] border-r-2 border-white ${getAreaColor('topRight-outer-back')}`}></div>
          <div className={`w-[42%] border-r-2 border-white ${getAreaColor('topRight-inner-back')}`}></div>
          <div className={`w-[42%] border-r-2 border-white ${getAreaColor('topLeft-inner-back')}`}></div>
          <div className={`w-[8%] ${getAreaColor('topLeft-outer-back')}`}></div>
        </div>
        {/* Main Service Area (Front to Inner Back) */}
        <div className="flex w-full flex-1 border-b-2 border-white">
          <div className={`w-[8%] border-r-2 border-white ${getAreaColor('topRight-outer-front')}`}></div>
          <div className={`w-[42%] border-r-2 border-white ${getAreaColor('topRight-inner-front')}`}></div>
          <div className={`w-[42%] border-r-2 border-white flex items-center justify-center ${getAreaColor('topLeft-inner-front')}`}>
            {diagramMode.includes('Serve') && <span className="text-white/80 text-xs font-bold animate-pulse">落点区</span>}
          </div>
          <div className={`w-[8%] ${getAreaColor('topLeft-outer-front')}`}></div>
        </div>
        {/* Front Service Zone (Near Net) */}
        <div className="flex w-full h-[15%]">
           <div className={`w-[8%] border-r-2 border-white ${getAreaColor('topRight-outer-net')}`}></div>
           <div className={`w-[42%] border-r-2 border-white ${getAreaColor('topRight-inner-net')}`}></div>
           <div className={`w-[42%] border-r-2 border-white ${getAreaColor('topLeft-inner-net')}`}></div>
           <div className={`w-[8%] ${getAreaColor('topLeft-outer-net')}`}></div>
        </div>
      </div>

      {/* The Net */}
      <div className="h-2 w-[110%] -ml-[5%] bg-slate-300 border-y border-slate-400 shadow-sm z-10 relative">
        {/* Net Posts */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-4 bg-slate-800 rounded-sm"></div>
        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-2 h-4 bg-slate-800 rounded-sm"></div>
      </div>

      {/* Bottom Half (Player) */}
      <div className="flex-1 flex flex-col-reverse w-full relative">
        {/* Outer Back Line Zone */}
        <div className="flex w-full h-[7.5%] border-t-2 border-white">
          <div className={`w-[8%] border-r-2 border-white ${getAreaColor('bottomLeft-outer-back')}`}></div>
          <div className={`w-[42%] border-r-2 border-white ${getAreaColor('bottomLeft-inner-back')}`}></div>
          <div className={`w-[42%] border-r-2 border-white ${getAreaColor('bottomRight-inner-back')}`}></div>
          <div className={`w-[8%] ${getAreaColor('bottomRight-outer-back')}`}></div>
        </div>
        {/* Main Service Area (Front to Inner Back) */}
        <div className="flex w-full flex-1 border-t-2 border-white">
          <div className={`w-[8%] border-r-2 border-white ${getAreaColor('bottomLeft-outer-front')}`}></div>
          <div className={`w-[42%] border-r-2 border-white ${getAreaColor('bottomLeft-inner-front')}`}></div>
          <div className={`w-[42%] border-r-2 border-white flex items-center justify-center ${getAreaColor('bottomRight-inner-front')}`}>
             {diagramMode.includes('Serve') && <UserCheck size={20} className="text-white/80" />}
          </div>
          <div className={`w-[8%] ${getAreaColor('bottomRight-outer-front')}`}></div>
        </div>
        {/* Front Service Zone (Near Net) */}
        <div className="flex w-full h-[15%]">
           <div className={`w-[8%] border-r-2 border-white ${getAreaColor('bottomLeft-outer-net')}`}></div>
           <div className={`w-[42%] border-r-2 border-white ${getAreaColor('bottomLeft-inner-net')}`}></div>
           <div className={`w-[42%] border-r-2 border-white ${getAreaColor('bottomRight-inner-net')}`}></div>
           <div className={`w-[8%] ${getAreaColor('bottomRight-outer-net')}`}></div>
        </div>
      </div>
    </div>
  );
};

// --- Section 3: Umpire Guidelines ---
const UmpireSection = () => (
  <div className="p-6 md:p-8 animate-fadeIn">
    <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-2 border-slate-100">裁判执裁要点</h2>
    <p className="mb-6 text-slate-600">正规羽毛球比赛通常由裁判长、主裁（Umpire）、发球裁判（Service Judge）和司线员（Line Judges）组成。了解他们的职责能帮助我们更好地比赛和观赛。</p>

    <div className="grid md:grid-cols-2 gap-6">
      <RoleCard 
        icon={<UserCheck size={28} className="text-blue-600" />}
        title="主裁判 (Umpire)"
        bg="bg-blue-50"
        border="border-blue-200"
        items={[
          "全场最高负责人，掌控比赛节奏。",
          "负责报分，宣告比赛开始和结束。",
          "判断比赛中的违例（如触网、连击、过网击球等）。",
          "处理球员行为规范，有权出示黄牌（警告）、红牌（罚分）或黑牌（取消资格）。",
          "如遇司线员视线受挡，主裁需作出最终判定。"
        ]}
      />

      <RoleCard 
        icon={<Eye size={28} className="text-purple-600" />}
        title="发球裁判 (Service Judge)"
        bg="bg-purple-50"
        border="border-purple-200"
        items={[
          "坐在主裁对面的网柱旁。",
          "专注观察发球员的动作是否违例。",
          "核心检查点1：击球瞬间羽毛球是否超过 1.15米（现代比赛配有高度测量仪）。",
          "核心检查点2：发球动作是否连续，是否有停顿（Delay）。",
          "核心检查点3：双脚是否部分接触地面，且未踩线。"
        ]}
      />

      <RoleCard 
        icon={<Flag size={28} className="text-orange-600" />}
        title="司线员 (Line Judge)"
        bg="bg-orange-50"
        border="border-orange-200"
        items={[
          "负责观察球是否落入界内（In）或界外（Out）。",
          "界内：双手指向界内地面。",
          "界外：双臂平伸并大声喊 'Out'。",
          "视线被挡：双手遮住双眼，示意主裁自己没看清。",
          "现代高级别比赛引入了“鹰眼”系统（Hawk-Eye）辅助司线挑战。"
        ]}
      />

      <RoleCard 
        icon={<AlertTriangle size={28} className="text-red-600" />}
        title="业余比赛执裁建议"
        bg="bg-red-50"
        border="border-red-200"
        items={[
          "没有专职裁判时，通常实行“诚信制”，由球落点所在半区的球员报界内/外。",
          "对争议球，如果双方都无法确定，最友好的处理方式是 重发球 (Let)。",
          "发球时，尊重对手，不故意拖延或使用过分的假动作。",
          "发球高度在业余局较难精确测量，通常约定俗成为“击球点不过下击球者的腰部”。"
        ]}
      />
    </div>
  </div>
);

const RoleCard = ({ icon, title, bg, border, items }) => (
  <div className={`p-5 rounded-xl border ${bg} ${border}`}>
    <div className="flex items-center gap-3 mb-4">
      <div className="bg-white p-2 rounded-lg shadow-sm">{icon}</div>
      <h3 className="font-bold text-lg text-slate-800">{title}</h3>
    </div>
    <ul className="space-y-2 text-sm text-slate-700">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span className="text-slate-400 mt-0.5">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

// --- Section 4: Interactive Quiz ---
const QuizSection = () => {
  const questions = [
    {
      question: "决胜局（第三局）中，一方先得到多少分时，双方需要交换场地？",
      options: ["10分", "11分", "15分", "不交换场地"],
      correct: 1,
      explanation: "在21分制中，当任何一方比分率先达到11分时，双方会交换场地，并有最多60秒的休息时间。"
    },
    {
      question: "根据世界羽联(BWF)最新规则，发球时击球点最高不能超过？",
      options: ["自己的腰部", "自己的胸部", "固定高度 1.15米", "没有限制"],
      correct: 2,
      explanation: "2018年起，BWF正式推行了发球新规：发球击球瞬间，整个羽毛球需距地面1.15米以下，取代了旧版的“不能过腰”规则。"
    },
    {
      question: "单打比赛中，接发球时，如果球落在后场最外侧底线和内侧底线之间，应该判？",
      options: ["界内得分", "界外违例", "重发球"],
      correct: 0,
      explanation: "单打的发球后场边界是【最外侧底线】。双打的发球后场边界才是【内侧底线（双打后发球线）】。所以单打落在两线之间算界内。"
    },
    {
      question: "比赛进行中，击球后球拍顺势过网（未触碰球网），是否犯规？",
      options: ["犯规", "不犯规，合法动作"],
      correct: 1,
      explanation: "只要击球点在自己这一方场地，击球后的自然顺势动作过网是不犯规的（前提是不触网、不阻挡对手击球）。"
    },
    {
      question: "当前比分为 20-20 平局，需要达到什么条件才能赢得该局？",
      options: ["先得21分", "领先2分，或先得30分", "先得25分"],
      correct: 1,
      explanation: "20平后，需连胜2分（如22-20）才能赢。如果比分交替上升至29平，则先得第30分的一方获胜（即最高分封顶为30分）。"
    }
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
    setIsAnswered(true);
    if (idx === questions[currentQ].correct) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    return (
      <div className="p-8 animate-fadeIn flex flex-col items-center justify-center text-center h-full">
        <Trophy size={64} className="text-yellow-400 mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">测验完成！</h2>
        <p className="text-xl text-slate-600 mb-6">您的得分: <span className="text-emerald-600 font-bold">{score}</span> / {questions.length}</p>
        
        {score === questions.length ? (
          <p className="text-green-600 font-medium mb-8">太棒了！您完全掌握了羽毛球的基本规则，简直可以去当裁判了！</p>
        ) : score >= 3 ? (
          <p className="text-blue-600 font-medium mb-8">不错哦！您对羽毛球规则有很好的了解。多打球多看比赛会更熟练！</p>
        ) : (
          <p className="text-orange-600 font-medium mb-8">还需要多加了解哦！建议复习一下前面的规则和场地板块。</p>
        )}
        
        <button 
          onClick={resetQuiz}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
        >
          重新挑战
        </button>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="p-6 md:p-8 animate-fadeIn h-full flex flex-col">
      <div className="flex justify-between items-end border-b border-slate-100 pb-2 mb-6">
        <h2 className="text-2xl font-bold text-slate-800">规则测验</h2>
        <span className="text-sm font-medium text-slate-500">问题 {currentQ + 1} / {questions.length}</span>
      </div>

      <div className="flex-1 max-w-2xl mx-auto w-full">
        <h3 className="text-lg md:text-xl font-medium text-slate-800 mb-6 leading-relaxed">
          {q.question}
        </h3>

        <div className="space-y-3 mb-8">
          {q.options.map((opt, idx) => {
            let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ";
            
            if (!isAnswered) {
              btnClass += "border-slate-200 hover:border-emerald-400 hover:bg-slate-50 text-slate-700";
            } else {
              if (idx === q.correct) {
                btnClass += "border-green-500 bg-green-50 text-green-800"; // Correct answer is always green
              } else if (idx === selectedOpt) {
                btnClass += "border-red-500 bg-red-50 text-red-800"; // Wrong selected is red
              } else {
                btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-50"; // Others faded out
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={btnClass}
              >
                <div className="flex items-center justify-between">
                  <span>{opt}</span>
                  {isAnswered && idx === q.correct && <CheckCircle className="text-green-500" size={20} />}
                  {isAnswered && idx === selectedOpt && idx !== q.correct && <XCircle className="text-red-500" size={20} />}
                </div>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-6 animate-fadeIn">
            <h4 className="font-bold text-blue-800 mb-2 text-sm">解析：</h4>
            <p className="text-blue-700 text-sm">{q.explanation}</p>
          </div>
        )}

        <div className="flex justify-end">
          <button
            disabled={!isAnswered}
            onClick={nextQuestion}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              isAnswered 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {currentQ < questions.length - 1 ? '下一题' : '查看结果'}
          </button>
        </div>
      </div>
    </div>
  );
};