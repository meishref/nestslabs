import { diskStorage } from 'multer';
import { extname } from 'path';
import { mkdir } from 'fs/promises';
import { existsSync } from 'fs';

type Callback = (error: Error | null, result?: any) => void;

interface MulterFile {
  originalname: string;
}

export const multerConfig = {
  storage: diskStorage({
    destination: (
      req: any,
      file: any,
      cb: Callback,
    ) => {
      const uploadPath = 'uploads/users';
      if (!existsSync(uploadPath)) {
        mkdir(uploadPath, { recursive: true }).catch(
          () => {
            // Directory already exists or error creating it
          },
        );
      }
      cb(null, uploadPath);
    },
    filename: (
      req: any,
      file: MulterFile,
      cb: Callback,
    ) => {
      const randomName = Array(32)
        .fill(null)
        .map(() =>
          Math.round(Math.random() * 16).toString(
            16,
          ),
        )
        .join('');
      cb(
        null,
        `${randomName}${extname(
          file.originalname as string,
        )}`,
      );
    },
  }),
  fileFilter: (
    req: any,
    file: Express.Multer.File,
    cb: Callback,
  ) => {
    const allowedMimes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
    ];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error('Only image files are allowed'),
      );
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
};
