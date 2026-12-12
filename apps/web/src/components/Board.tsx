import {
  closestCorners, DndContext, DragOverlay, KeyboardSensor, MouseSensor, TouchSensor,
  useDroppable, useSensor, useSensors, type DragEndEvent, type DragOverEvent,
} from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useState } from 'react'
import type { Priority, Status, Task } from '../api'
import { COLUMNS } from './columns'

const PRIORITY: Record<Priority, { text: string; className: string }> = {
  HIGH: { text: 'High priority', className: 'text-high' },
  MEDIUM: { text: 'Medium priority', className: 'text-medium' },
  LOW: { text: 'Low priority', className: 'text-low' },
}

function CardBody({ task }: { task: Task }) {
  return (
    <>
      <h3 className={`font-sans text-[0.95rem] leading-snug font-semibold tracking-normal ${task.status === 'DONE' ? 'text-muted line-through' : ''}`}>
        {task.title}
      </h3>
      {task.description && <p className="mt-1 line-clamp-3 text-sm text-muted">{task.description}</p>}
      <p className={`mt-2 text-xs font-semibold ${PRIORITY[task.priority].className}`}>{PRIORITY[task.priority].text}</p>
    </>
  )
}

const cardClass = 'rounded-lg border border-line bg-surface p-3'

function Card({ task, onOpen }: { task: Task; onOpen: (task: Task) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id })
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={`${cardClass} cursor-grab touch-manipulation hover:border-ink/30 ${isDragging ? 'opacity-30' : ''}`}
      {...attributes}
      {...listeners}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !isDragging) {
          e.preventDefault()
          onOpen(task)
        } else listeners?.onKeyDown(e)
      }}
    >
      <CardBody task={task} />
    </li>
  )
}

function Column({ status, title, empty, tasks, onOpen, onAdd }: {
  status: Status
  title: string
  empty: string
  tasks: Task[]
  onOpen: (task: Task) => void
  onAdd: (status: Status) => void
}) {
  const { setNodeRef } = useDroppable({ id: status })
  return (
    <section ref={setNodeRef} className="flex min-w-0 flex-col rounded-xl bg-ink/[0.045] p-2" aria-label={title}>
      <h2 className="flex items-baseline gap-2 px-1 py-1 text-lg font-semibold">
        {title} <span className="text-sm font-normal text-muted">{tasks.length}</span>
      </h2>
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <ul className="mt-1 flex-1 space-y-2">
          {tasks.map((task) => <Card key={task.id} task={task} onOpen={onOpen} />)}
        </ul>
      </SortableContext>
      {tasks.length === 0 && <p className="px-1 py-3 text-sm text-muted">{empty}</p>}
      <button className="btn btn-quiet mt-2 justify-start" onClick={() => onAdd(status)}>Add task</button>
    </section>
  )
}

/** `onMove` updates the screen while dragging; `onDrop` saves the final layout. */
export function Board({ tasks, onMove, onDrop, onOpen, onAdd }: {
  tasks: Task[]
  onMove: (tasks: Task[]) => void
  onDrop: (tasks: Task[]) => void
  onOpen: (task: Task) => void
  onAdd: (status: Status) => void
}) {
  const [active, setActive] = useState<Task | null>(null)
  const [before, setBefore] = useState<Task[]>([])
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      keyboardCodes: { start: ['Space'], end: ['Space'], cancel: ['Escape'] },
    }),
  )

  const statusOf = (id: string) =>
    COLUMNS.find((c) => c.status === id)?.status ?? tasks.find((t) => t.id === id)?.status

  function dragOver({ active, over }: DragOverEvent) {
    if (!over) return
    const to = statusOf(String(over.id))
    const task = tasks.find((t) => t.id === active.id)
    if (!task || !to || task.status === to) return
    const rest = tasks.filter((t) => t.id !== task.id)
    const at = rest.findIndex((t) => t.id === over.id)
    rest.splice(at < 0 ? rest.length : at, 0, { ...task, status: to })
    onMove(rest)
  }

  function dragEnd({ active, over }: DragEndEvent) {
    setActive(null)
    const from = tasks.findIndex((t) => t.id === active.id)
    const to = tasks.findIndex((t) => t.id === over?.id)
    const next = to >= 0 && from !== to ? arrayMove(tasks, from, to) : tasks
    const changed = next.some((t, i) => before[i]?.id !== t.id || before[i]?.status !== t.status)
    if (changed) onDrop(next)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={({ active }) => { setActive(tasks.find((t) => t.id === active.id) ?? null); setBefore(tasks) }}
      onDragOver={dragOver}
      onDragEnd={dragEnd}
      onDragCancel={() => { setActive(null); onMove(before) }}
    >
      <p className="sr-only">Press Space to pick up a task and the arrow keys to move it. Press Enter to edit it.</p>
      <div className="grid gap-3 md:grid-cols-3">
        {COLUMNS.map((column) => (
          <Column
            key={column.status}
            {...column}
            tasks={tasks.filter((t) => t.status === column.status)}
            onOpen={onOpen}
            onAdd={onAdd}
          />
        ))}
      </div>
      <DragOverlay>
        {active && <div className={`${cardClass} cursor-grabbing shadow-xl`}><CardBody task={active} /></div>}
      </DragOverlay>
    </DndContext>
  )
}
