# 知遇 - 前端应用

## 项目简介

知遇前端是一个基于 Vue 3 + TypeScript + Vant 的移动端伙伴匹配应用，提供用户注册登录、队伍管理、实时聊天、用户匹配等功能。

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | 3.2.25 | 渐进式JavaScript框架 |
| TypeScript | 4.5.4 | 类型安全的JavaScript超集 |
| Vite | 2.9.5 | 下一代前端构建工具 |
| Vue Router | 4 | Vue.js 官方路由 |
| Vant | 3.4.8 | 移动端Vue组件库 |
| Axios | 0.27.2 | HTTP请求库 |

## 项目结构

```
src/
├── assets/                 # 静态资源
│   ├── logo.png
│   ├── ikun.png
│   └── 1.jpg
├── components/             # 公共组件
│   ├── TeamCardList.vue    # 队伍卡片列表
│   └── UserCardList.vue    # 用户卡片列表
├── config/                 # 配置文件
│   └── route.ts            # 路由配置
├── constants/              # 常量定义
│   └── team.ts             # 队伍相关常量
├── layouts/                # 布局组件
│   └── BasicLayout.vue     # 基础布局
├── models/                 # 类型定义
│   ├── team.d.ts           # 队伍类型
│   └── user.d.ts           # 用户类型
├── pages/                  # 页面组件
│   ├── Index.vue           # 首页
│   ├── UserLoginPage.vue   # 登录页
│   ├── RegisterPage.vue    # 注册页
│   ├── ForgetPage.vue      # 忘记密码页
│   ├── UserPage.vue        # 个人中心
│   ├── UserUpdatePage.vue  # 更新用户信息
│   ├── UserEditPage.vue    # 编辑用户信息
│   ├── UserTagPage.vue     # 编辑标签页
│   ├── SearchPage.vue      # 搜索页
│   ├── SearchResultPage.vue# 搜索结果页
│   ├── TeamPage.vue        # 队伍列表页
│   ├── TeamAddPage.vue     # 创建队伍页
│   ├── TeamUpdatePage.vue  # 更新队伍页
│   ├── UserTeamCreatePage.vue  # 我创建的队伍
│   ├── UserTeamJoinPage.vue    # 我加入的队伍
│   ├── JoinUsers.vue       # 队员列表页
│   └── TokenPage.vue       # 聊天室页面
├── plugins/                # 插件配置
│   └── myAxios.ts          # Axios封装
├── services/               # API服务
│   └── user.ts             # 用户相关API
├── states/                 # 状态管理
│   ├── user.ts             # 用户状态
│   └── currentID.ts        # 当前用户ID
├── App.vue                 # 根组件
├── main.ts                 # 入口文件
└── env.d.ts                # 环境变量类型
```

## 页面功能

### 主要页面

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | Index | 首页，展示推荐用户 |
| `/user/login` | UserLoginPage | 用户登录 |
| `/user/register` | UserRegisterPage | 用户注册 |
| `/user/forget` | ForgetPage | 忘记密码 |
| `/user` | UserPage | 个人中心 |
| `/user/update` | UserUpdatePage | 更新用户信息 |
| `/user/edit` | UserEditPage | 编辑用户信息 |
| `/user/edit/tag` | UserTagPage | 编辑标签 |
| `/search` | SearchPage | 搜索用户 |
| `/user/list` | SearchResultPage | 搜索结果 |
| `/team` | TeamPage | 队伍列表 |
| `/team/add` | TeamAddPage | 创建队伍 |
| `/team/update` | TeamUpdatePage | 更新队伍 |
| `/user/team/create` | UserTeamCreatePage | 我创建的队伍 |
| `/user/team/join` | UserTeamJoinPage | 我加入的队伍 |
| `/user/team/users` | JoinUsersPage | 队员列表 |
| `/user/Token` | TokenPage | 聊天室 |

## 核心功能

### 1. 用户模块
- 用户注册（邮箱验证码验证）
- 用户登录/退出
- 忘记密码（邮箱重置）
- 个人信息展示与编辑
- 标签管理

### 2. 队伍模块
- 浏览公开队伍
- 创建队伍（公开/私有/加密）
- 加入/退出队伍
- 编辑/解散队伍
- 查看队伍成员

### 3. 搜索与匹配
- 按标签搜索用户
- 用户推荐
- 最佳匹配用户

### 4. 实时聊天
- WebSocket 实时通讯
- 在线聊天

## 快速开始

### 环境要求
- Node.js 16+
- npm 或 yarn

### 安装依赖
```bash
cd front
npm install
# 或
yarn install
```

### 开发模式
```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本
```bash
npm run build
# 或
yarn build
```

### 预览生产版本
```bash
npm run preview
# 或
yarn preview
```

## 配置说明

### API 地址配置

修改 `src/plugins/myAxios.ts` 文件中的 `baseURL`：

```typescript
const myAxios = axios.create({
    baseURL: 'http://localhost:8090/api',  // 本地开发
    // baseURL: 'http://your-server-ip:8090/api',  // 生产环境
    timeout: 10000,
    withCredentials: true
});
```

### WebSocket 配置

修改聊天页面中的 WebSocket 连接地址：

```typescript
// 本地开发
const socket = new WebSocket('ws://localhost:8090/api/chat');

// 生产环境
const socket = new WebSocket('ws://your-server-ip:8090/api/chat');
```

## 项目特点

1. **移动端优先** - 基于 Vant 组件库，适配移动端体验
2. **TypeScript 支持** - 完整的类型定义，提升开发体验
3. **组件化开发** - 公共组件复用，代码结构清晰
4. **路由守卫** - 登录状态校验，权限控制
5. **响应式布局** - 适配不同屏幕尺寸
