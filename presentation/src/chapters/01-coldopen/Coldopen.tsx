import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

const painMapSrc = `${import.meta.env.BASE_URL}images/coldopen-pain-map.jpg`;
const anatomySrc = `${import.meta.env.BASE_URL}images/coldopen-region-reference.jpg`;

function Step0() {
  return (
    <div className="co-scene scene-pad">
      <header className="masthead">
        <span className="brand">误诊钩子</span>
        <span className="issue">臀上皮神经卡压 · Cold Open</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="co-grid">
        <section className="co-copy">
          <div className="kicker">症状先行</div>
          <h1 className="co-title">
            屁股上沿疼
            <br />
            腰眼旁边酸
            <br />
            久坐后站不利索
          </h1>
          <p className="co-summary">
            先别急着往腰椎上套。腰臀交界上外侧这条疼痛带，本身就很会伪装。
          </p>
        </section>

        <section className="co-image-card card">
          <div className="co-image-shell">
            <img
              src={painMapSrc}
              alt="臀上皮神经卡压常见疼痛分布示意"
              className="co-image co-image-pain"
            />
            <div className="co-hotspot co-hotspot-upper" />
            <div className="co-hotspot co-hotspot-lateral" />
          </div>
          <div className="co-caption label-mono">
            常见痛区：腰臀交界上外侧
          </div>
        </section>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="co-scene scene-pad">
      <header className="masthead">
        <span className="brand">误诊惯性</span>
        <span className="issue">Patient Thought vs Clinical Trap</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="co-grid co-grid-step2">
        <section className="co-image-card card co-image-card-question">
          <div className="co-question-overlay">
            <span className="co-question-label label-mono">很多人的第一反应</span>
            <strong className="co-question-text">腰突了？</strong>
          </div>
          <img
            src={painMapSrc}
            alt="腰臀痛容易被误认为腰椎问题的疼痛区域示意"
            className="co-image co-image-question"
          />
        </section>

        <section className="co-trap card">
          <div className="kicker">为什么老会想偏</div>
          <ul className="co-trap-list">
            <li>疼的位置和腰突、梨状肌太像</li>
            <li>患者主诉经常只有一句“屁股疼”</li>
            <li>查得不细，就会往常见病名上靠</li>
          </ul>
          <div className="co-trap-tags">
            <span className="co-tag">腰突</span>
            <span className="co-tag">梨状肌</span>
            <span className="co-tag">骶髂</span>
            <span className="co-tag">劳损</span>
          </div>
        </section>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="co-scene scene-pad">
      <header className="masthead">
        <span className="brand">问题真身</span>
        <span className="issue">Superior Cluneal Nerve Entrapment</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="co-grid co-grid-step3">
        <section className="co-reveal">
          <div className="kicker">但还真不一定</div>
          <h2 className="co-reveal-title">臀上皮神经卡压</h2>
          <div className="pull-quote co-quote">
            同样是腰臀痛，真正的问题未必在腰椎，
            <span className="co-quote-accent"> 也可能是表浅神经在卡压点被刺激了。</span>
          </div>
          <p className="co-summary">
            下一章再讲它到底是什么。现在先记住一句话：别一疼就默认是腰突。
          </p>
        </section>

        <section className="co-image-card card co-anatomy-card">
          <div className="co-image-shell co-image-shell-anatomy">
            <img
              src={anatomySrc}
              alt="臀上皮神经与腰臀交界区域的简化解剖示意"
              className="co-image co-image-anatomy"
            />
            <div className="co-anatomy-rail" />
            <div className="co-anatomy-node co-anatomy-node-top" />
            <div className="co-anatomy-node co-anatomy-node-mid" />
            <div className="co-anatomy-node co-anatomy-node-low" />
          </div>
          <div className="co-caption label-mono">
            表浅神经 + 狭窄穿出处 = 很容易伪装成别的问题
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ColdopenChapter({ step }: ChapterStepProps) {
  if (step === 0) return <Step0 />;
  if (step === 1) return <Step1 />;
  if (step === 2) return <Step2 />;
  return null;
}
