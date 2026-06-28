import { Task, TAG_COLOR } from "@/lib/data";

interface TaskCardProps {
  task: Task;
  onAdvance: (id: string) => void;
  isLastStage: boolean;
}

export default function TaskCard({ task, onAdvance, isLastStage }: TaskCardProps) {
  const dueLabel =
    task.dueInDays === 0
      ? "Done"
      : task.dueInDays === 1
        ? "Due tomorrow"
        : `Due in ${task.dueInDays}d`;

  return (
    <div className="rounded-lg border border-hairline bg-panel-raised p-3 shadow-sm transition-colors hover:border-amber/50">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm leading-snug text-paper">{task.title}</p>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span
          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${TAG_COLOR[task.tag]}`}
        >
          {task.tag}
        </span>
        <span className="font-mono text-[10px] text-paper-dim">{dueLabel}</span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-teal/20 text-[11px] font-semibold text-teal">
          {task.owner.charAt(0)}
        </span>
        {!isLastStage && (
          <button
            type="button"
            onClick={() => onAdvance(task.id)}
            className="font-mono text-[10px] uppercase tracking-wide text-amber transition-opacity hover:opacity-70"
          >
            Move →
          </button>
        )}
      </div>
    </div>
  );
}
