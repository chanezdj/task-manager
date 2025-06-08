export type Comment = {
  id: number;
  content: string;
  user: { id: number; firstname: string; lastname: string };
  created_at: string;
  files?: {
    id: number;
    file_name: string;
    file_type: string;
    file_path: string;
  }[];
  activity: {
    id: number;
    title: string;
  };
};
