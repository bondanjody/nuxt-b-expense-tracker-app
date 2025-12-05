# B-ExpenseTracker App

An app for tracking expenses. Made with love by Bondan Jody.

## Requirements 📋

1. Git CLI v2.43.0 (or later).
1. Node.js v24.11.1 (or later).
1. PostgreSQL v16.11 (or later).

## Installation 🔧

1. Clone repository :

```bash
git clone https://github.com/bondanjody/nuxt-b-expense-tracker-app.git
```

2. Go into cloned repository :

```bash
cd nuxt-b-expense-tracker-app
```

3. Install required packages :

```bash
npm install
```

4. Make `.env` file in the root of the project. Fill with lines from `.env.example` and make adjustment for the environment.

5. Make sure required database is created.

6. Run the following command of migration :

```bash
npx sequelize-cli db:migrate
```

## Optional 🔄

A. Initial Superadmin 

I have created a seeder file for users with the `superadmin` role for initial account requirements. You can run it immediately or change the account and password values in the `001-seed-superadmin.ts` file.
Run the following command to execute the superadmin seeder:

```bash
npx sequelize-cli db:seed --seed 001-seed-superadmin.ts
```
