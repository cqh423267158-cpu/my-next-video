import type { ChapterStepProps } from "../../registry/types";
import "./Symptoms.css";

function Step0() {
  return (
    <div className="sy-scene scene-pad">
      <header className="masthead">
        <span className="brand">疼痛定位</span>
        <span className="issue">Pain Location</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="sy-grid">
        <section className="sy-copy">
          <div className="kicker">最典型的位置</div>
          <h2 className="sy-title">
            腰带下面
            <br />
            屁股上外侧
          </h2>
          <div className="sy-detail">
            <span className="sy-detail-label label-mono">解剖标志</span>
            <span className="sy-detail-text">髂嵴附近 — 腰带上方突出的骨沿下方和后方</span>
          </div>
        </section>

        <section className="sy-map card">
          <div className="sy-map-shell">
            <div className="sy-map-body">
              <div className="sy-spine" />
              <div className="sy-pelvis" />
              <div className="sy-zone-main" />
              <div className="sy-zone-label sy-label-main">常见痛区</div>
            </div>
          </div>
          <div className="sy-map-caption label-mono">
            腰臀交界上外侧 · 髂嵴下方
          </div>
        </section>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="sy-scene scene-pad">
      <header className="masthead">
        <span className="brand">疼痛性质</span>
        <span className="issue">Pain Quality</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="sy-center">
        <div className="kicker">患者怎么形容这种疼</div>
        <div className="sy-qualities">
          <div className="sy-quality card">
            <span className="sy-quality-num">01</span>
            <span className="sy-quality-word">刺痛</span>
            <span className="sy-quality-desc">像针扎或电流感，皮肤底下</span>
          </div>
          <div className="sy-quality card">
            <span className="sy-quality-num">02</span>
            <span className="sy-quality-word">酸胀</span>
            <span className="sy-quality-desc">持续性的沉重和发胀感</span>
          </div>
          <div className="sy-quality card">
            <span className="sy-quality-num">03</span>
            <span className="sy-quality-word">筋拉着</span>
            <span className="sy-quality-desc">像一根筋被扯住，活动受限</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="sy-scene scene-pad">
      <header className="masthead">
        <span className="brand">放射特点</span>
        <span className="issue">Radiation Pattern</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="sy-grid sy-grid-rad">
        <section className="sy-rad-copy">
          <div className="kicker">关键区分点</div>
          <h2 className="sy-rad-title">
            可以往大腿后侧或外侧跑
            <br />
            <span className="sy-rad-accent">但一般不过膝</span>
          </h2>
          <div className="sy-rad-note">
            <span className="dot-accent" />
            <span>如果疼窜到小腿、脚背或脚底，优先排查坐骨神经或腰椎问题</span>
          </div>
        </section>

        <section className="sy-rad-map card">
          <div className="sy-rad-shell">
            <div className="sy-rad-body">
              <div className="sy-rad-spine" />
              <div className="sy-rad-pelvis" />
              <div className="sy-rad-line" />
              <div className="sy-rad-knee" />
              <div className="sy-rad-stop" />
            </div>
          </div>
          <div className="sy-rad-caption label-mono">
            放射路径：臀 → 大腿后/外侧 → 止于膝上
          </div>
        </section>
      </div>
    </div>
  );
}

function Step3() {
  return (
    <div className="sy-scene scene-pad">
      <header className="masthead">
        <span className="brand">动态特征</span>
        <span className="issue">Aggravating / Relieving</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="sy-center">
        <div className="kicker">什么时候加重 · 什么时候缓解</div>
        <div className="sy-dynamics">
          <div className="sy-dyn-card card sy-dyn-bad">
            <div className="sy-dyn-badge label-mono">加重</div>
            <ul className="sy-dyn-list">
              <li>久坐后起身那一下最难受</li>
              <li>弯腰、扭身子时加重</li>
              <li>局部受凉后症状加重</li>
            </ul>
          </div>
          <div className="sy-dyn-arrow">→</div>
          <div className="sy-dyn-card card sy-dyn-good">
            <div className="sy-dyn-badge label-mono">缓解</div>
            <ul className="sy-dyn-list">
              <li>活动活动反而轻一点</li>
              <li>平躺休息通常能缓解</li>
              <li>局部热敷后有所改善</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SymptomsChapter({ step }: ChapterStepProps) {
  if (step === 0) return <Step0 />;
  if (step === 1) return <Step1 />;
  if (step === 2) return <Step2 />;
  if (step === 3) return <Step3 />;
  return null;
}
