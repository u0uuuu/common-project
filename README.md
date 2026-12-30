# common-project

前后端分目录维护，后端使用 Spring Boot，前端使用 React 和 Vite。

## 后端

进入 `common-api/api`，使用 JDK 21 和 Maven Wrapper。将 `src/main/resources/application.example.yml` 复制为同目录的 `application.yml`，按模板填写本地配置或设置环境变量。

- MySQL 使用 `DB_URL`、`DB_USERNAME` 和 `DB_PASSWORD`。数据库升级脚本位于 `sql/`。
- Redis 使用 `REDIS_HOST`、`REDIS_PASSWORD`，JetCache 使用 `REDIS_URI`，两处端口默认均为 16379。
- AI 服务使用 `AI_API_KEY` 和 `AI_BASE_URL`。
- 对象存储使用 `S3_ACCESS_KEY` 和 `S3_SECRET_KEY`。

在 Windows PowerShell 中运行 `.\mvnw.cmd spring-boot:run`。默认接口前缀为 `http://localhost:8081/api/v1`。

## 前端

进入 `common-web`，使用 pnpm 10.12.1，依次运行 `pnpm install --frozen-lockfile` 和 `pnpm dev`。开发代理配置见 `vite.config.ts`。
