export interface FacialImagePayload {
  s3ImageKey: string;
  uploadDate: string;
  facialFeatures: number[];
  primary: boolean;
  user: {
    userId: string;
  };
}
