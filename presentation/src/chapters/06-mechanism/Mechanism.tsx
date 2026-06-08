import type { ChapterStepProps } from "../../registry/types";
import "./Mechanism.css";

function Step0() {
  return (
    <div className="mc-scene scene-pad">
      <header className="masthead">
        <span className="brand">解剖定位</span>
        <span className="issue">Anatomy</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="mc-grid">
        <section className="mc-copy">
          <div className="kicker">一条表浅神经</div>
          <h2 className="mc-title">
            从腰部发出
            <br />
            分布到臀上外侧皮肤
          </h2>
          <p className="mc-desc">
            臀上皮神经是从腰部发出来，经过腰臀交界处，分布到臀部上外侧皮肤的一条表浅神经。
          </p>
        </section>

        <section className="mc-map card">
          <div className="mc-map-shell">
            <div className="mc-map-body">
              <div className="mc-node mc-node-lumbar">
                <span className="mc-node-label">腰部</span>
              </div>
              <div className="mc-rail" />
              <div className="mc-node mc-node-junction">
                <span className="mc-node-label">腰臀交界</span>
              </div>
              <div className="mc-rail" />
              <div className="mc-node mc-node-buttock">
                <span className="mc-node-label">臀上外侧皮肤</span>
              </div>
            </div>
          </div>
          <div className="mc-map-caption label-mono">
            走行路径：腰 → 腰臀交界 → 臀上外侧
          </div>
        </section>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="mc-scene scene-pad">
      <header className="masthead">
        <span className="brand">易损点</span>
        <span className="issue">Narrow Points</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="mc-center">
        <div className="kicker">卡压发生的位置</div>
        <h2 className="mc-narrow-title">
          有几个位置要从
          <br />
          <span className="mc-accent">深层筋膜之间穿出来</span>
        </h2>
        <div className="mc-narrow-note">
          这些地方相对狭窄，是解剖结构上的天然易损点
        </div>
        <div className="mc-narrow-visual card">
          <div className="mc-fascia-shell">
            <div className="mc-fascia-layer" />
            <div className="mc-fascia-gap">
              <span className="mc-fascia-label label-mono">狭窄穿出点</span>
            </div>
            <div className="mc-fascia-layer" />
            <div className="mc-nerve-through" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="mc-scene scene-pad">
      <header className="masthead">
        <span className="brand">触发因素</span>
        <span className="issue">Triggers</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="mc-center">
        <div className="kicker">什么会让它受刺激</div>
        <div className="mc-triggers">
          <div className="mc-trigger card">
            <span className="mc-trigger-icon">🪑</span>
            <span className="mc-trigger-name">久坐</span>
            <span className="mc-trigger-desc">长时间保持同一姿势，局部压力累积</span>
          </div>
          <div className="mc-trigger card">
            <span className="mc-trigger-icon">🔄</span>
            <span className="mc-trigger-name">扭伤</span>
            <span className="mc-trigger-desc">突然的弯腰扭转，神经被牵拉或挤压</span>
          </div>
          <div className="mc-trigger card">
            <span className="mc-trigger-icon">❄️</span>
            <span className="mc-trigger-name">受凉</span>
            <span className="mc-trigger-desc">寒冷刺激导致局部肌肉紧张、血循下降</span>
          </div>
          <div className="mc-trigger card">
            <span className="mc-trigger-icon">🎯</span>
            <span className="mc-trigger-name">受压</span>
            <span className="mc-trigger-desc">腰带、裤袋物品长期压迫神经走行区</span>
          </div>
        </div>
        <div className="mc-arrow-flow">
          <span>刺激</span>
          <span className="mc-arrow">→</span>
          <span>神经激惹</span>
          <span className="mc-arrow">→</span>
          <span className="mc-accent">疼痛</span>
        </div>
      </div>
    </div>
  );
}

function Step3() {
  return (
    <div className="mc-scene scene-pad">
      <header className="masthead">
        <span className="brand">收住</span>
        <span className="issue">Enough Anatomy</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="mc-center">
        <div className="kicker">够用就行</div>
        <h2 className="mc-end-title">
          解剖就讲这么多
        </h2>
        <p className="mc-end-body">
          不再往下展开了。记住核心逻辑：表浅神经 + 狭窄穿出点 + 久坐/扭伤/受凉/受压 = 容易被误诊的腰臀痛。
        </p>
      </div>
    </div>
  );
}

export default function MechanismChapter({ step }: ChapterStepProps) {
  if (step === 0) return <Step0 />;
  if (step === 1) return <Step1 />;
  if (step === 2) return <Step2 />;
  if (step === 3) return <Step3 />;
  return null;
}
