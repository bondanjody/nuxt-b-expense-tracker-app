import { QueryInterface } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  await queryInterface.sequelize.query(`
    CREATE TYPE "enum_b_et_users_tbl_role" AS ENUM (
      'B.ET.SUPERADMIN',
      'B.ET.ADMIN',
      'B.ET.USER'
    );
  `);
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.sequelize.query(`
    DROP TYPE "enum_b_et_users_tbl_role";
  `);
}
