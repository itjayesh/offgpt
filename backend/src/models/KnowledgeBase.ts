import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Chatbot } from './Chatbot';

@Table({
  tableName: 'knowledge_bases',
  timestamps: true,
})
export class KnowledgeBase extends Model {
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
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.ENUM('pdf', 'url', 'text', 'csv', 'docx'),
    allowNull: false,
  })
  type!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  content?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  sourceUrl?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  fileUrl?: string;

  @Column({
    type: DataType.ENUM('processing', 'ready', 'failed'),
    defaultValue: 'processing',
  })
  status!: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  chunkCount?: number;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  metadata?: {
    size?: number;
    pages?: number;
    processingTime?: number;
  };
}
