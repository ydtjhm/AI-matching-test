import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

type Question = {
  id: string;
  text: string;
  options: string[];
  dimension: string;
};

const questions: Question[] = [
  {
    id: 'q1',
    text: '在社交场合中，你更倾向于：',
    options: ['主动与陌生人交流', '与熟悉的朋友聊天', '观察他人互动', '寻找安静角落'],
    dimension: 'personality'
  },
  {
    id: 'q2',
    text: '对于未来的规划，你认为最重要的是：',
    options: ['事业成功', '家庭幸福', '个人成长', '财务自由'],
    dimension: 'values'
  },
  {
    id: 'q3',
    text: '你的理想周末是：',
    options: ['户外运动或旅行', '在家休息看书', '与朋友聚会', '学习新技能'],
    dimension: 'habits'
  },
  {
    id: 'q4',
    text: '面对冲突时，你通常会：',
    options: ['直接表达观点', '寻求妥协方案', '暂时回避', '寻求第三方帮助'],
    dimension: 'personality'
  },
  {
    id: 'q5',
    text: '在感情关系中，你更看重：',
    options: ['相互理解', '共同兴趣', '经济稳定', '情感支持'],
    dimension: 'values'
  }
];

export const TestPage: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    // 这里可以保存答案到本地存储或发送到服务器
    localStorage.setItem('testAnswers', JSON.stringify(answers));
    // 跳转到分析页面
    navigate('/test-analysis');
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (isCompleted) {
    return (
      <div className="min-h-screen">
        {/* 背景渐变 */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-50 via-white to-blue-50" aria-hidden />
        
        {/* 顶部导航栏 */}
        <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-rose-600" aria-hidden />
              <span className="text-lg font-semibold">AI恋爱契合度</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link to="/" className="inline-flex rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50">返回首页</Link>
            </div>
          </div>
        </header>

        {/* 完成页面 */}
        <main className="relative">
          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
              <div className="h-20 w-20 rounded-full bg-green-100 mx-auto mb-6 flex items-center justify-center">
                <span className="text-green-600 text-3xl">✓</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
                测评完成！
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                感谢你完成测评，AI正在分析你的答案，为你生成个性化的契合度报告
              </p>
              <button
                onClick={handleSubmit}
                className="inline-flex items-center rounded-md bg-rose-600 px-8 py-3 text-white font-semibold shadow hover:bg-rose-500 transition-colors"
              >
                查看分析结果
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen">
      {/* 背景渐变 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-50 via-white to-blue-50" aria-hidden />
      
      {/* 顶部导航栏 */}
      <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-rose-600" aria-hidden />
            <span className="text-lg font-semibold">AI恋爱契合度</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50">返回首页</Link>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="relative">
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* 进度条 */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  问题 {currentQuestion + 1} / {questions.length}
                </span>
                <span className="text-sm text-gray-500">
                  {Math.round(progress)}% 完成
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-rose-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* 问题卡片 */}
            <div className="rounded-xl border bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {currentQ.text}
              </h2>
              
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(currentQ.id, option)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      answers[currentQ.id] === option
                        ? 'border-rose-500 bg-rose-50 text-rose-900'
                        : 'border-gray-200 hover:border-rose-300 hover:bg-rose-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-4 w-4 rounded-full border-2 ${
                        answers[currentQ.id] === option
                          ? 'border-rose-500 bg-rose-500'
                          : 'border-gray-300'
                      }`}>
                        {answers[currentQ.id] === option && (
                          <div className="h-2 w-2 rounded-full bg-white m-0.5"></div>
                        )}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* 导航按钮 */}
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  上一题
                </button>
                
                <button
                  onClick={handleNext}
                  disabled={!answers[currentQ.id]}
                  className="inline-flex items-center rounded-md bg-rose-600 px-6 py-2 text-white text-sm font-medium shadow hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {currentQuestion === questions.length - 1 ? '完成测评' : '下一题'}
                </button>
              </div>
            </div>

            {/* 提示信息 */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                请根据你的真实想法选择答案，这将帮助我们为你提供更准确的匹配建议
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
