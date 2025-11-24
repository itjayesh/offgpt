import OpenAI from 'openai';
import { Chatbot } from '../models/Chatbot';
import { Conversation } from '../models/Conversation';
import { Message } from '../models/Message';
import { AppError } from '../middlewares/errorHandler';
import { logger } from '../utils/logger';

export class OpenAIService {
  private client: OpenAI;

  constructor() {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not configured');
    }

    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async chat(userMessage: string, chatbot: Chatbot, conversationId?: string) {
    try {
      let conversation: Conversation;

      if (conversationId) {
        const existing = await Conversation.findByPk(conversationId, {
          include: [{ model: Message, limit: 10, order: [['createdAt', 'DESC']] }],
        });

        if (!existing) {
          throw new AppError('Conversation not found', 404);
        }
        conversation = existing;
      } else {
        conversation = await Conversation.create({
          chatbotId: chatbot.id,
          status: 'active',
        });
      }

      // Save user message
      await Message.create({
        conversationId: conversation.id,
        role: 'user',
        content: userMessage,
      });

      // Prepare messages for OpenAI
      const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];

      // Add system prompt if configured
      if (chatbot.settings?.systemPrompt) {
        messages.push({
          role: 'system',
          content: chatbot.settings.systemPrompt,
        });
      }

      // Add conversation history
      if (conversation.messages && conversation.messages.length > 0) {
        conversation.messages.reverse().forEach((msg) => {
          messages.push({
            role: msg.role as 'user' | 'assistant' | 'system',
            content: msg.content,
          });
        });
      }

      // Add current message
      messages.push({
        role: 'user',
        content: userMessage,
      });

      const startTime = Date.now();

      // Call OpenAI
      const completion = await this.client.chat.completions.create({
        model: chatbot.settings?.model || process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
        messages,
        temperature: chatbot.settings?.temperature || 0.7,
        max_tokens: chatbot.settings?.maxTokens || 1000,
      });

      const responseTime = Date.now() - startTime;
      const assistantMessage = completion.choices[0].message.content || 'I apologize, but I could not generate a response.';

      // Save assistant message
      await Message.create({
        conversationId: conversation.id,
        role: 'assistant',
        content: assistantMessage,
        metadata: {
          tokens: completion.usage?.total_tokens,
          model: completion.model,
          responseTime,
        },
      });

      logger.info(`OpenAI chat completed in ${responseTime}ms for chatbot ${chatbot.id}`);

      return {
        message: assistantMessage,
        conversationId: conversation.id,
        metadata: {
          tokens: completion.usage?.total_tokens,
          responseTime,
        },
      };
    } catch (error) {
      logger.error('OpenAI service error:', error);
      throw new AppError('Failed to generate response', 500);
    }
  }

  async generateFormula(description: string): Promise<string> {
    try {
      const completion = await this.client.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are an Excel formula expert. Generate Excel formulas based on user descriptions. Only return the formula, nothing else.',
          },
          {
            role: 'user',
            content: description,
          },
        ],
        temperature: 0.3,
        max_tokens: 500,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      logger.error('Formula generation error:', error);
      throw new AppError('Failed to generate formula', 500);
    }
  }

  async validateData(data: any[], rules: string[]): Promise<any> {
    try {
      const completion = await this.client.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are a data validation expert. Validate data against rules and return issues found in JSON format.',
          },
          {
            role: 'user',
            content: `Validate this data: ${JSON.stringify(data)} against these rules: ${rules.join(', ')}`,
          },
        ],
        temperature: 0,
        max_tokens: 2000,
      });

      return JSON.parse(completion.choices[0].message.content || '{}');
    } catch (error) {
      logger.error('Data validation error:', error);
      throw new AppError('Failed to validate data', 500);
    }
  }
}
