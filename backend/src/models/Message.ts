import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Conversation } from './Conversation';

@Table({
  tableName: 'messages',
  timestamps: true,
})
export class Message extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @ForeignKey(() => Conversation)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  conversationId!: string;

  @BelongsTo(() => Conversation)
  conversation!: Conversation;

  @Column({
    type: DataType.ENUM('user', 'assistant', 'system'),
    allowNull: false,
  })
  role!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  content!: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  metadata?: {
    tokens?: number;
    model?: string;
    responseTime?: number;
    confidence?: number;
  };

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  isError!: boolean;
}
