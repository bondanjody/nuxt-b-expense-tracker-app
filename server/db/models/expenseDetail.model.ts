import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../index';

interface ExpenseDetailAttributes {
  id: string;
  header_id: string;
  category: string;
  name: string;
  price: bigint;
  is_active?: boolean;
  created_at: Date;
  updated_at?: Date | null;
  deleted_at?: Date | null;
  created_by: string;
  updated_by?: string | null;
  deleted_by?: string | null;
}

interface ExpenseDetailCreationAttributes
  extends Optional<
    ExpenseDetailAttributes,
    'is_active' | 'updated_at' | 'deleted_at' | 'updated_by' | 'deleted_by'
  > {}

class ExpenseDetail
  extends Model<ExpenseDetailAttributes, ExpenseDetailCreationAttributes>
  implements ExpenseDetailAttributes
{
  public id!: string;
  public header_id!: string;
  public category!: string;
  public name!: string;
  public price!: bigint;
  public is_active!: boolean;
  public created_at!: Date;
  public updated_at?: Date;
  public deleted_at?: Date;
  public created_by!: string;
  public updated_by?: string;
  public deleted_by?: string;
}

ExpenseDetail.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true
    },
    header_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    category: {
      type: DataTypes.UUID,
      allowNull: false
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
    updated_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    created_by: {
      type: DataTypes.STRING(75),
      allowNull: false
    },
    updated_by: {
      type: DataTypes.STRING(75),
      allowNull: true
    },
    deleted_by: {
      type: DataTypes.STRING(75),
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: 'b_et_expense_details_tbl',
    timestamps: false
  }
);

export default ExpenseDetail;
