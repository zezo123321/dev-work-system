# Dev Work System - Backend API

نظام إدارة العمل التنموي - Backend (MVP Sprint 1)

## 🎯 Sprint 1 Status

### ✅ Completed
- Prisma Schema (User, VolunteerProfile, Roles, Status)
- JWT Authentication (Register, Login)
- Users Module (CRUD + Role-based access)
- Volunteers Module (Register, Review, Approve/Reject)
- Guards & Decorators للصلاحيات

### ⏳ Setup Required
1. PostgreSQL installation
2. Database creation
3. Environment variables
4. Migration

---

## 🚀 Quick Start

### 1. Install PostgreSQL

Download: https://www.postgresql.org/download/windows/
- Install with default settings
- Remember your password (e.g., `postgres`)
- Port: 5432

### 2. Create Database

```powershell
psql -U postgres -c "CREATE DATABASE dev_work_system;"
```

أو استخدم pgAdmin.

### 3. Setup Environment

Create `.env` file:

```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/dev_work_system?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
```

### 4. Run Migration

```bash
npx prisma migrate dev --name init
```

### 5. Start Server

```bash
npm run start:dev
```

Server: http://localhost:3000

---

## 📡 API Endpoints

### Auth (Public)
- `POST /auth/register` - Create new user
- `POST /auth/login` - Login

### Users (Protected)
- `POST /users` - Create user (SUPER_ADMIN, EXECUTIVE_DIRECTOR)
- `GET /users` - List users
- `GET /users/:id` - Get user
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user (SUPER_ADMIN only)

### Volunteers
- `POST /volunteers/register` - Register volunteer (Public)
- `GET /volunteers/pending` - Pending volunteers (Protected)
- `GET /volunteers` - All volunteers (Protected)
- `PATCH /volunteers/:id/review` - Review volunteer (Protected)

---

## 🧪 Testing

### 1. Register Super Admin

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "Admin123!",
    "role": "SUPER_ADMIN"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "Admin123!"
  }'
```

Save the `access_token`.

### 3. Register Volunteer

```bash
curl -X POST http://localhost:3000/volunteers/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "volunteer@example.com",
    "password": "Pass123!",
    "fullName": "أحمد محمد",
    "phone": "01234567890"
  }'
```

### 4. Review Volunteer

```bash
curl -X PATCH http://localhost:3000/volunteers/VOLUNTEER_ID/review \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "APPROVED"}'
```

---

## 🏗️ Project Structure

```
src/
├── auth/              # Authentication & Authorization
│   ├── dto/
│   ├── auth.service.ts
│   ├── auth.controller.ts
│   ├── jwt.strategy.ts
│   ├── jwt-auth.guard.ts
│   ├── roles.guard.ts
│   └── decorators/
├── users/             # User management
│   ├── dto/
│   ├── users.service.ts
│   └── users.controller.ts
├── volunteers/        # Volunteer management
│   ├── dto/
│   ├── volunteers.service.ts
│   └── volunteers.controller.ts
├── prisma/            # Database service
│   ├── prisma.service.ts
│   └── prisma.module.ts
└── main.ts
```

---

## 🔐 Roles (Sprint 1)

1. `SUPER_ADMIN` - Full system access
2. `EXECUTIVE_DIRECTOR` - Manage users and volunteers
3. `DEPARTMENT_HEAD` - View and review volunteers
4. `PROJECT_MANAGER` - (Future sprints)
5. `VOLUNTEER` - Basic volunteer access

---

## 📝 Notes

- البساطة أولاً - no over-engineering
- التزام صارم بـ MVP scope
- كل endpoint محمي بصلاحيات واضحة
- Password hashing مع bcrypt
- JWT expires in 7 days

---

## ⚡ Original NestJS Commands

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
