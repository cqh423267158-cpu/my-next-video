import type { ChapterStepProps } from "../../registry/types";
import "./WhatIsIt.css";

function Step0() {
  return (
    <div className="wi-scene scene-pad">
      <header className="masthead">
        <span className="brand">问题真身</span>
        <span className="issue">Superior Cluneal Nerve</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="wi-grid">
        <section className="wi-copy">
          <div className="kicker">名字拗口 · 先记特点</div>
          <h1 className="wi-title">
            臀上皮
            <br />
            神经卡压
          </h1>
          <div className="wi-name-note">
            <span className="wi-name-label label-mono">医学全称</span>
            <span className="wi-name-en">
              Superior Cluneal Nerve Entrapment
            </span>
          </div>
        </section>

        <section className="wi-trait card">
          <div className="kicker">核心特征</div>
          <div className="wi-trait-body">
            <div className="wi-trait-item">
              <span className="wi-trait-num">01</span>
              <span className="wi-trait-text">
                疼痛位置和腰突、梨状肌高度重叠
              </span>
            </div>
            <div className="wi-trait-item">
              <span className="wi-trait-num">02</span>
              <span className="wi-trait-text">
                临床上经常被漏诊、误诊
              </span>
            </div>
            <div className="wi-trait-item">
              <span className="wi-trait-num">03</span>
              <span className="wi-trait-text">
                其实是表浅神经受刺激，不是深部骨骼问题
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="wi-scene scene-pad">
      <header className="masthead">
        <span className="brand">误诊体质</span>
        <span className="issue">Why It Gets Missed</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="wi-center">
        <div className="kicker">最突出的特点</div>
        <h2 className="wi-miss-title">
          老是被误诊
        </h2>
        <div className="wi-miss-grid">
          <div className="wi-miss-card card">
            <span className="wi-miss-icon">↔</span>
            <span className="wi-miss-label">位置重叠</span>
            <span className="wi-miss-desc">和腰突、梨状肌疼在同一带</span>
          </div>
          <div className="wi-miss-card card">
            <span className="wi-miss-icon">💬</span>
            <span className="wi-miss-label">主诉笼统</span>
            <span className="wi-miss-desc">患者只说“屁股疼”“腰腿疼”</span>
          </div>
          <div className="wi-miss-card card">
            <span className="wi-miss-icon">🔍</span>
            <span className="wi-miss-label">查体不细</span>
            <span className="wi-miss-desc">稍不注意就往常见病名上靠</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="wi-scene scene-pad">
      <header className="masthead">
        <span className="brand">高危人群</span>
        <span className="issue">Common Triggers</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="wi-grid wi-grid-step2">
        <section className="wi-triggers">
          <div className="kicker">什么样的人容易中招</div>
          <div className="wi-trigger-list">
            <div className="wi-trigger card">
              <span className="wi-trigger-num">01</span>
              <div className="wi-trigger-body">
                <strong>久坐族</strong>
                <p>椅子硬、腰悬空，一坐三四个小时不起身</p>
              </div>
            </div>
            <div className="wi-trigger card">
              <span className="wi-trigger-num">02</span>
              <div className="wi-trigger-body">
                <strong>急性扭伤</strong>
                <p>突然弯腰搬东西、转身够东西</p>
              </div>
            </div>
            <div className="wi-trigger card">
              <span className="wi-trigger-num">03</span>
              <div className="wi-trigger-body">
                <strong>局部受压</strong>
                <p>腰带勒得紧，裤兜里塞满东西，长期压着腰臀交界</p>
              </div>
            </div>
            <div className="wi-trigger card">
              <span className="wi-trigger-num">04</span>
              <div className="wi-trigger-body">
                <strong>受凉刺激</strong>
                <p>寒冷刺激或局部受凉后症状加重</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wi-trigger-visual card">
          <div className="wi-vis-shell">
            <div className="wi-vis-title label-mono">腰臀交界区</div>
            <div className="wi-vis-body">
              <div className="wi-vis-spine" />
              <div className="wi-vis-pelvis" />
              <div className="wi-vis-nerve" />
              <div className="wi-vis-hotspot" />
            </div>
            <div className="wi-vis-caption">
              久坐 / 扭伤 / 受压 / 受凉 → 神经受刺激 → 疼痛
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function WhatIsItChapter({ step }: ChapterStepProps) {
  if (step === 0) return <Step0 />;
  if (step === 1) return <Step1 />;
  if (step === 2) return <Step2 />;
  return null;
}
