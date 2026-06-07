import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';

import { UsersModule } from './users/users.module';
import { CoursesModule } from './courses/courses.module';

import { LoggerMiddleware } from './common/logger/logger.middleware';

class DevConfigService {
  getMode() {
    return 'development';
  }
}

@Module({
  imports: [UsersModule, CoursesModule],

  providers: [
    {
      provide: 'APP_NAME',
      useValue: 'School Management System',
    },
    {
      provide: 'CONFIG_SERVICE',
      useClass: DevConfigService,
    },
    {
      provide: 'CURRENT_TIME',
      useFactory: () => {
        return new Date().toISOString();
      },
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
