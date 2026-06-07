import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { createReadStream } from 'fs';
import { extname } from 'path';
import { AuthGuard } from '../common/auth/auth.guard';
import { RoleGuard } from '../common/role/role.guard';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { multerConfig } from '../common/upload/multer.config';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Post('/create')
  @UseGuards(AuthGuard, RoleGuard)
  create(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  @Post('/upload/:id')
  @UseGuards(AuthGuard, RoleGuard)
  @UseInterceptors(
    FileInterceptor('avatar', multerConfig),
  )
  uploadAvatar(
    @Param('id') id: string,
    @UploadedFile()
    file?: Express.Multer.File,
  ) {
    if (!file) {
      return {
        error: 'No file uploaded',
      };
    }
    return this.usersService.updateAvatar(
      +id,
      file.filename,
    );
  }

  @Get('/image/:filename')
  getImage(
    @Param('filename') filename: string,
    @Res() res: Response,
  ) {
    const filepath = `uploads/users/${filename}`;
    try {
      const file = createReadStream(filepath);
      const ext = extname(filename);

      const mimeTypes: Record<string, string> = {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.gif': 'image/gif',
        '.webp': 'image/webp',
      };

      res.setHeader(
        'Content-Type',
        mimeTypes[ext] || 'image/jpeg',
      );
      file.pipe(res);
    } catch {
      res.status(404).json({
        error: 'Image not found',
      });
    }
  }

  @Get('/users')
  @UseGuards(AuthGuard, RoleGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard, RoleGuard)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<CreateUserDto>,
  ) {
    return this.usersService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
