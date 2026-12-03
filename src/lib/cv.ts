import fs from "node:fs";
import path from "node:path";
import { profileData } from "@/data/profile";

export interface CvAvailability {
  isAvailable: boolean;
  isDevelopment: boolean;
  filePath: string;
  fileName: string;
  label: string;
  viewLabel: string;
}

export function getCvAvailability(): CvAvailability {
  const absoluteFile = path.join(
    process.cwd(),
    "public",
    profileData.cv.filePath.replace(/^\//, "")
  );
  const fileExists = fs.existsSync(absoluteFile);
  const isAvailable = profileData.cv.isAvailable && fileExists;

  return {
    isAvailable,
    isDevelopment: process.env.NODE_ENV !== "production",
    filePath: profileData.cv.filePath,
    fileName: profileData.cv.fileName,
    label: profileData.cv.label,
    viewLabel: profileData.cv.viewLabel,
  };
}
