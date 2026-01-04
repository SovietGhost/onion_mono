// Common types shared across the workspace
export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Post {
  id: string;
  content: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}
