import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { User } from './User';
import { Conversation } from './Conversation';
import { KnowledgeBase } from './KnowledgeBase';

@Table({
  tableName: 'chatbots',
  timestamps: true,
})
export class Chatbot extends Model {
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
    type: DataType.ENUM('customer_support', 'lead_generation', 'faq', 'personal_assistant', 'custom'),
    defaultValue: 'custom',
  })
  type!: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  flowConfig?: object;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  settings?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    systemPrompt?: string;
    welcomeMessage?: string;
  };

  @Column({
    type: DataType.ARRAY(DataType.STRING),
    defaultValue: [],
  })
  channels!: string[];

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  isActive!: boolean;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  avatarUrl?: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  analytics?: {
    totalConversations?: number;
    totalMessages?: number;
    averageResponseTime?: number;
    satisfactionScore?: number;
  };

  @HasMany(() => Conversation)
  conversations!: Conversation[];

  @HasMany(() => KnowledgeBase)
  knowledgeBases!: KnowledgeBase[];
}
