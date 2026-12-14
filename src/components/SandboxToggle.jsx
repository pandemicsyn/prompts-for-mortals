import { bindSandboxHelp } from "../beachside";

/** @param {{guide?: string, onChange?: import("react").ChangeEventHandler<HTMLInputElement>}} props */
export default function SandboxToggle({ guide, onChange }) {
  return (
    <div className="sandbox-option" hidden={!onChange} data-guide={guide}>
      <label>
        <input type="checkbox" role="switch" aria-controls="prompt" aria-describedby="sandbox-tip" onChange={onChange} />
        Build in a sandbox
      </label>
      <button type="button" className="sandbox-help" aria-label="What is a sandbox?" aria-describedby="sandbox-tip" ref={bindSandboxHelp}>?</button>
      <span id="sandbox-tip" role="tooltip" hidden>
        A sandbox is a temporary workspace away from your computer. This adds instructions to use Beachside with your chosen provider.
      </span>
    </div>
  );
}
