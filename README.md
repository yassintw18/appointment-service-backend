# Appointment Service Backend

這是一個對應「後端外包考題」所實作的最小可行性 (MVP) 系統。系統採用 **Node.js + TypeScript + Koa** 架構並遵循要求的分層架構設計。

---

## 核心功能

### 1. 專案架構
專案已重構為標準的三層式架構，確保邏輯解耦：
- **Controllers**: 處理 HTTP 請求
- **Services**: 商務邏輯
- **Repositories**: 資料存取層
- **Models**: Sequelize 模型定義
- **Middlewares**: JWT 驗證與錯誤處理
- **Validation**: 使用 Joi 進行請求參數校驗

### 2. API 功能
- **會員系統**: 支援註冊 (密碼使用 bcrypt ) 與登入 (JWT)
- **服務 CRUD**: 
  - 公開查詢列表與單一服務
  - 需 JWT 權限之新增、更新、刪除
- **回應格式**: 統一採用 `{ data: ... }` 或 `{ error: { code, message } }`

### 3. 安全性與品質
- **密碼安全**: 使用 `bcryptjs` 進行雜湊
- **權限保護**: 使用 `authMiddleware` 驗證 JWT 並保護特定 API
- **參數校驗**: 所有寫入操作經 Joi 驗證
- **錯誤處理**: 使用 Error Handler
- **加分項 - Rate Limit**: 使用 `koa-ratelimit` 防止惡意刷 API
- **加分項 - 測試**: 整合 Jest 測試框架
- **加分項 - Lint**: 配置 ESLint 與 Prettier

---


### 1. 環境準備
使用 **Docker Desktop** 啟動 PostgreSQL，這是最快速且乾淨的方式也方便不同地方測試：

```powershell
docker run --name appointments-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=appointments -p 5432:5432 -d postgres
```

### 2. 設定環境變數
在根目錄建立 `.env`：
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=appointments
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=key
```

### 3. 安裝與初始化
```bash
npm install
npm run migrate    # 建立資料表
npm run seed       # 匯入初始測試資料
```

### 4. 執行
```bash
npm run dev        # 開起服務
npm test           # 執行測試
```

---

## API 測試範例 (Postman)
將postman_collection 檔案匯到 Postman 測試：

1. **註冊**: `POST /api/auth/register` -> email, password, name
2. **登入**: `POST /api/auth/login` -> 取得 `token`
3. **公開列表**: `GET /api/services` -> 不需 token
4. **新增服務**: `POST /api/services` -> Header: `Authorization: Bearer <token>`
5. **更新/刪除**: `PUT/DELETE /api/services/:id` -> :id 使用公開列表其中一筆id 來測試
