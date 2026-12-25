export interface Choice {
    id: string;
    text: string;
  }
  
  export interface Question {
    id: string;
    question: string;
    image?: number | null;
    choices: Choice[];
    /** Set when choices refer to each other, e.g. "Both A and B" or "All of the above". */
    keepChoiceOrder?: boolean;
    correctAnswerId: string;
  }
  