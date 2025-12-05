import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable('b_et_expense_details_tbl', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true
    },
    header_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'b_et_expense_headers_tbl',
        key: 'id'
      },
      onDelete: 'CASCADE'
    },
    category: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'b_et_categories_tbl',
        key: 'id'
      }
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    price: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false
    },
    updated_at: DataTypes.DATE,
    deleted_at: DataTypes.DATE,

    created_by: {
      type: DataTypes.STRING(75),
      allowNull: false,
      references: {
        model: 'b_et_users_tbl',
        key: 'username'
      }
    },
    updated_by: {
      type: DataTypes.STRING(75),
      references: {
        model: 'b_et_users_tbl',
        key: 'username'
      }
    },
    deleted_by: {
      type: DataTypes.STRING(75),
      references: {
        model: 'b_et_users_tbl',
        key: 'username'
      }
    }
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable('b_et_expense_details_tbl');
}
