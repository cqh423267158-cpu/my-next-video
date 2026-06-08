import type { ChapterStepProps } from "../../registry/types";
import "./Closing.css";

function Step0() {
  return (
    <div className="cl-scene scene-pad">
      <header className="masthead">
        <span className="brand">常见困境</span>
        <span className="issue">Clinical Trap</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="cl-center">
        <div className="kicker">临床上最常遇到的情况</div>
        <div className="cl-trap card">
          <div className="cl-trap-label label-mono">真实案例缩影</div>
          <p className="cl-trap-text">
            有些患者屁股疼、腰臀疼，
            <strong>按腰突治了很久</strong>，
            药也吃了，理疗也做了，
            <span className="cl-accent">就是不见好。</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="cl-scene scene-pad">
      <header className="masthead">
        <span className="brand">真相</span>
        <span className="issue">The Real Cause</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="cl-center">
        <div className="kicker">后来查体发现</div>
        <h2 className="cl-reveal-title">
          压痛点根本
          <br />
          <span className="cl-accent">不在腰椎</span>
        </h2>
        <div className="cl-reveal-detail">
          而在腰臀交界处的臀上皮神经区域
        </div>
        <div className="cl-reveal-result">
          <span className="dot-accent" />
          <span>方向一对，处理思路就变了</span>
        </div>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="cl-scene scene-pad">
      <header className="masthead">
        <span className="brand">金句</span>
        <span className="issue">Take Home</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="cl-center">
        <div className="kicker">核心就一句话</div>
        <h2 className="cl-gold-title">
          先查清
          <br />
          <span className="cl-accent">再动手</span>
        </h2>
        <div className="cl-gold-sub">
          别按着别人的诊断一直治
        </div>
        <div className="cl-gold-tags">
          <span className="cl-gold-tag">治的方向错了</span>
          <span className="cl-gold-tag">时间花了</span>
          <span className="cl-gold-tag">钱花了</span>
          <span className="cl-gold-tag">还受罪</span>
        </div>
      </div>
    </div>
  );
}

function Step3() {
  return (
    <div className="cl-scene scene-pad">
      <header className="masthead">
        <span className="brand">提醒</span>
        <span className="issue">Remind Your Doctor</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="cl-center">
        <div className="kicker">症状对得上又查不出原因时</div>
        <div className="cl-remind card">
          <div className="cl-remind-label label-mono">提醒医生一句</div>
          <div className="pull-quote cl-remind-quote">
            会不会是
            <span className="cl-accent">臀上皮神经</span>
            的问题？
          </div>
        </div>
        <div className="cl-remind-list">
          <span className="cl-remind-item">屁股上沿疼</span>
          <span className="cl-remind-item">久坐后站不起</span>
          <span className="cl-remind-item">腰臀交界酸胀</span>
          <span className="cl-remind-item">不一定是腰突</span>
        </div>
      </div>
    </div>
  );
}

function Step4() {
  return (
    <div className="cl-scene scene-pad">
      <header className="masthead">
        <span className="brand">收尾</span>
        <span className="issue">Closing</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="cl-center">
        <div className="cl-end-title">
          臀上皮神经卡压
        </div>
        <div className="cl-end-sub">
          临床上不少见，但经常被漏掉
        </div>
        <div className="cl-end-cta">
          <div className="cl-cta-row">
            <span className="cl-cta-icon">⭐</span>
            <span>觉得有用可以收藏</span>
          </div>
          <div className="cl-cta-row">
            <span className="cl-cta-icon">🏥</span>
            <span>有具体问题线下就诊</span>
          </div>
          <div className="cl-cta-row">
            <span className="cl-cta-icon">⚠️</span>
            <span>不要自己硬扛</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ClosingChapter({ step }: ChapterStepProps) {
  if (step === 0) return <Step0 />;
  if (step === 1) return <Step1 />;
  if (step === 2) return <Step2 />;
  if (step === 3) return <Step3 />;
  if (step === 4) return <Step4 />;
  return null;
}
