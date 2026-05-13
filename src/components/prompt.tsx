import { PROMPTS } from "@/content/resources/_prompts";
import { CopyPrompt } from "./copy-prompt";

export function Prompt({ id }: { id: string }) {
  const text = PROMPTS[id];
  if (!text) {
    return (
      <div className="not-prose my-6 rounded-xl border hairline bg-(--color-card) p-4 font-mono text-[11px] text-(--color-oxblood-bright)">
        prompt missing: <code>{id}</code>
      </div>
    );
  }
  return <CopyPrompt text={text} />;
}
