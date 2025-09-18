import type { IData } from '@/types'
import { create } from 'zustand'

type Store = {
  students: IData[]
  setStudents: (payload: IData) => void
  updateStudents: (payload: IData) => void
  deleteStudent: (payload: number | string) => void
  udpatingStudent: IData | null
  udpateStudent: (payload: IData | null) => void
}

export const useStore = create<Store>()((set) => ({
  students: [],
  setStudents: (payload: IData) => set((state) => ({ students: [...state.students, payload] })),
  updateStudents: (payload: IData) => set((state) => ({ students: state.students.map((student) => student.id == payload.id ? payload : student) })),
  deleteStudent: (payload: number | string) => set((state) => ({ students: state.students.filter((student) => student.id != payload) })),
  udpatingStudent: null,
  udpateStudent: (payload: IData | null) => set(() => ({ udpatingStudent: payload }))
}))