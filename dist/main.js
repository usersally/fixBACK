"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    try {
        const app = await core_1.NestFactory.create(app_module_1.AppModule);
        app.setGlobalPrefix('api');
        app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
        app.enableCors();
        const config = new swagger_1.DocumentBuilder()
            .setTitle('FixIt API')
            .setDescription('Plateforme de services à domicile')
            .setVersion('1.0')
            .addBearerAuth()
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('api/docs', app, document);
        const port = process.env.PORT || 3000;
        await app.listen(port, '0.0.0.0');
        console.log(`FixIt API running on port ${port}`);
        console.log(`Swagger docs at http://localhost:${port}/api/docs`);
    }
    catch (error) {
        console.error('Bootstrap error:', error);
        process.exit(1);
    }
}
bootstrap();
//# sourceMappingURL=main.js.map