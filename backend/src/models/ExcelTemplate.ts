import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { User } from './User';

@Table({
  tableName: 'excel_templates',
  timestamps: true,
})
export class ExcelTemplate extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  userId!: string;

  @BelongsTo(() => User)
  user!: User;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description?: string;

  @Column({
    type: DataType.ENUM('formula_generator', 'data_validator', 'cleaner', 'vba_generator', 'forecaster'),
    allowNull: false,
  })
  type!: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  config?: {
    validationRules?: object[];
    cleaningRules?: object[];
    formulaTemplate?: string;
  };

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  usageCount!: number;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  isPublic!: boolean;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: true,
  })
  price?: number;
}
