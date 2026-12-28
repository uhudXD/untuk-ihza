export type QuizOption = { id: string; label: string }
export type QuizQuestion = { id: string; question: string; options: QuizOption[]; correctOptionId: string; hint?: string }
export const quizQuestions: QuizQuestion[] = [
  { id: "q1", question: "Siapa yang paling sayang sama kamu?", options: [{id:"you",label:"Kamu."},{id:"neighbor",label:"Tetangga."},{id:"cat",label:"Kucing."},{id:"courier",label:"Tukang paket."}], correctOptionId:"you" },
  { id: "q2", question: "Kalau aku lagi ngambek, kamu harus apa?", options: [{id:"same",label:"Ikutan ngambek."},{id:"hug",label:"Peluk dan bujuk aku."},{id:"sleep",label:"Pura-pura tidur."},{id:"run",label:"Kabur."}], correctOptionId:"hug", hint:"Coba pikirkan cara paling manis untuk mencairkan hati." },
  { id: "q3", question: "Kalau kita lagi jalan berdua, siapa yang paling lucu?", options: [{id:"me",label:"Aku."},{id:"you",label:"Kamu."},{id:"both",label:"Kita berdua."},{id:"passerby",label:"Orang lewat."}], correctOptionId:"both" },
  { id: "q4", question: "Kalau aku bilang kangen, kamu jawab apa?", options: [{id:"oh",label:"Oh."},{id:"later",label:"Nanti aja."},{id:"miss",label:"Aku juga kangen."},{id:"who",label:"Siapa nih?"}], correctOptionId:"miss" },
  { id: "q5", question: "Kalau aku punya kejutan spesial, kamu mau lihat?", options: [{id:"yes",label:"Mau banget!"},{id:"tomorrow",label:"Besok aja."},{id:"secret",label:"Rahasia juga."},{id:"busy",label:"Lagi sibuk."}], correctOptionId:"yes" },
]

export const quizAssets = { waiting: "/character/flow-5-waiting-answer.webp", waitingAlt: "/character/flow-5-waiting-answer.webp", correct: "/character/flow-correct-answer.webp", incorrect: "/character/flow-incorect-answer.webp", celebration: "/character/flow-asking-virtual-hug.webp" } as const
