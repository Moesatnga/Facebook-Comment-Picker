
export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
  isQualified?: boolean;
}

export interface PickerConfig {
  minWords: number;
  mustContain: string;
  includeDuplicates: boolean;
  winnerCount: number;
  useAiFiltering: boolean;
}

export interface Winner {
  comment: Comment;
  drawTime: string;
}
