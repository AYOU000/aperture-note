import type { Status } from '../api'

export const COLUMNS: { status: Status; title: string; empty: string }[] = [
  { status: 'TODO', title: 'To do', empty: 'Nothing waiting.' },
  { status: 'IN_PROGRESS', title: 'In progress', empty: 'Drag a task here when you start it.' },
  { status: 'DONE', title: 'Done', empty: 'Finished tasks land here.' },
]
