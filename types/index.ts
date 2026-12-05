export type Flashcard={front:string;back:string};
export type QuizQuestion={question:string;options:[string,string,string,string];correctIndex:number;explanation:string};
export type StudySet={id:string;title:string;notes:string;flashcards:Flashcard[];quiz:QuizQuestion[];createdAt:string;source:string};
