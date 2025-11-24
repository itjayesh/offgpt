import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { Chatbot } from './Chatbot';
import { Message } from './Message';

@Table({
  tableName: 'conversations',
  timestamps: true,
})
export class Conversation extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @ForeignKey(() => Chatbot)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  chatbotId!: string;

  @BelongsTo(() => Chatbot)
  chatbot!: Chatbot;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  sessionId?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  channel?: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  metadata?: {
    userAgent?: string;
    ipAddress?: string;
    location?: string;
    referrer?: string;
  };

  @Column({
    type: DataType.ENUM('active', 'resolved', 'abandoned'),
    defaultValue: 'active',
  })
  status!: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  satisfactionRating?: number;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  endedAt?: Date;

  @HasMany(() => Message)
  messages!: Message[];
}
