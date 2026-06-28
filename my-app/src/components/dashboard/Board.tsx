"use client";

import { useState } from "react";
import { SAMPLE_TASKS, STAGES, StageId, Task } from "@/lib/data";
import TaskCard from "./TaskCard";

function nextStage(current: StageId): StageId {
  const order: StageId[] = ["backlog", "in-progress", "review", "done"];
  const index = order.indexOf(current);
  return order[Math.min(index + 1, order.length - 1)];
}

export default function Board() {
  const [tasks, setTasks] = useState<Task[]>(SAMPLE_TASKS);

  function advanceTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, stage: nextStage(task.stage) } : task,
      ),
    );
  }

  return (
    <div className="grid flex-1 grid-cols-4 gap-4 overflow-x-auto p-8">
      {STAGES.map((stage) => {
        const stageTasks = tasks.filter((t) => t.stage === stage.id);
        return (
          <div
            key={stage.id}
            className="flex min-w-[230px] flex-col rounded-xl border border-hairline bg-panel"
          >
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-paper">{stage.label}</p>
                <p className="font-mono text-[10px] text-paper-dim">{stage.hint}</p>
              </div>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-panel-raised font-mono text-xs text-paper-dim">
                {stageTasks.length}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-3">
              {stageTasks.length === 0 ? (
                <p className="rounded-md border border-dashed border-hairline p-4 text-center font-mono text-[10px] uppercase tracking-wide text-paper-dim">
                  Nothing here
                </p>
              ) : (
                stageTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onAdvance={advanceTask}
                    isLastStage={stage.id === "done"}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
