import type { LLMConfig, ReadingMaterial, WritingTask, WritingFeedback, GrammarIssue } from '../types';

class LLMService {
  private config: LLMConfig | null = null;

  // 设置配置
  setConfig(config: LLMConfig): void {
    this.config = config;
  }

  // 获取配置
  getConfig(): LLMConfig | null {
    return this.config;
  }

  // 检查是否已配置
  isConfigured(): boolean {
    return this.config !== null && this.config.apiKey.length > 0;
  }

  // 获取 API URL
  private getApiUrl(): string {
    if (this.config?.apiUrl) {
      return this.config.apiUrl;
    }
    
    switch (this.config?.provider) {
      case 'openai':
        return 'https://api.openai.com/v1/chat/completions';
      case 'deepseek':
        return 'https://api.deepseek.com/v1/chat/completions';
      case 'gemma3':
        return 'https://generativelanguage.googleapis.com/v1beta/models/gemma-3-27b-it:generateContent';
      case 'qwen':
        return 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';
      default:
        return '';
    }
  }

  // 构建请求头
  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    switch (this.config?.provider) {
      case 'openai':
        headers['Authorization'] = `Bearer ${this.config.apiKey}`;
        break;
      case 'deepseek':
        headers['Authorization'] = `Bearer ${this.config.apiKey}`;
        break;
      case 'gemma3':
        headers['x-goog-api-key'] = this.config.apiKey;
        break;
      case 'qwen':
        headers['Authorization'] = `Bearer ${this.config.apiKey}`;
        break;
    }

    return headers;
  }

  // 构建请求体
  private getRequestBody(prompt: string): any {
    const temperature = this.config?.temperature ?? 0.7;
    const maxTokens = this.config?.maxTokens ?? 2000;

    switch (this.config?.provider) {
      case 'openai':
      case 'deepseek':
        return {
          model: this.config.model,
          messages: [{ role: 'user', content: prompt }],
          temperature,
          max_tokens: maxTokens,
        };
      case 'gemma3':
        return {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature,
            maxOutputTokens: maxTokens,
          },
        };
      case 'qwen':
        return {
          model: this.config.model,
          input: { messages: [{ role: 'user', content: prompt }] },
          parameters: {
            temperature,
            max_tokens: maxTokens,
          },
        };
      default:
        return {};
    }
  }

  // 解析响应
  private parseResponse(response: any): string {
    switch (this.config?.provider) {
      case 'openai':
      case 'deepseek':
        return response.choices?.[0]?.message?.content || '';
      case 'gemma3':
        return response.candidates?.[0]?.content?.parts?.[0]?.text || '';
      case 'qwen':
        return response.output?.text || '';
      default:
        return '';
    }
  }

  // 发送请求
  private async sendRequest(prompt: string): Promise<string> {
    if (!this.isConfigured()) {
      throw new Error('LLM 未配置，请先设置 API 密钥');
    }

    try {
      const response = await fetch(this.getApiUrl(), {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(this.getRequestBody(prompt)),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`API 请求失败: ${error}`);
      }

      const data = await response.json();
      return this.parseResponse(data);
    } catch (error) {
      console.error('LLM 请求错误:', error);
      throw error;
    }
  }

  // 生成阅读材料
  async generateReadingMaterial(topic: string, difficulty: string, wordCount: number): Promise<Partial<ReadingMaterial>> {
    const prompt = `请为初中英语课堂生成一篇阅读材料。
主题：${topic}
难度：${difficulty}
字数：约${wordCount}词

请按以下JSON格式返回：
{
  "title": "文章标题",
  "content": "文章内容",
  "vocabulary": [
    {"word": "单词", "phonetic": "音标", "meaning": "中文释义", "example": "例句"}
  ],
  "questions": [
    {"type": "comprehension", "question": "理解性问题"},
    {"type": "vocabulary", "question": "词汇问题"},
    {"type": "inference", "question": "推理问题"},
    {"type": "opinion", "question": "观点问题"}
  ]
}`;

    try {
      const response = await this.sendRequest(prompt);
      // 尝试解析 JSON
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('无法解析生成的阅读材料');
    } catch (error) {
      console.error('生成阅读材料失败:', error);
      throw error;
    }
  }

  // 生成思维导图
  async generateMindMap(content: string): Promise<{ nodes: any[], edges: any[] }> {
    const prompt = `请为以下阅读材料生成思维导图结构：

${content}

请按以下JSON格式返回思维导图节点和边：
{
  "nodes": [
    {"id": "1", "label": "中心主题", "type": "root"},
    {"id": "2", "label": "分支1", "type": "branch"},
    {"id": "3", "label": "子分支", "type": "leaf"}
  ],
  "edges": [
    {"id": "e1", "source": "1", "target": "2", "label": ""},
    {"id": "e2", "source": "2", "target": "3", "label": ""}
  ]
}`;

    try {
      const response = await this.sendRequest(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('无法解析思维导图');
    } catch (error) {
      console.error('生成思维导图失败:', error);
      throw error;
    }
  }

  // 生成阅读表格
  async generateReadingTable(content: string): Promise<{ headers: string[], rows: string[][] }> {
    const prompt = `请为以下阅读材料生成一个信息表格：

${content}

请按以下JSON格式返回表格结构：
{
  "headers": ["列1", "列2", "列3"],
  "rows": [
    ["内容1", "内容2", "内容3"],
    ["内容4", "内容5", "内容6"]
  ]
}`;

    try {
      const response = await this.sendRequest(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('无法解析表格');
    } catch (error) {
      console.error('生成表格失败:', error);
      throw error;
    }
  }

  // 生成写作任务
  async generateWritingTask(topic: string, type: string, wordLimit: { min: number; max: number }): Promise<Partial<WritingTask>> {
    const prompt = `请为初中英语课堂生成一个写作任务。
主题：${topic}
类型：${type}
字数要求：${wordLimit.min}-${wordLimit.max}词

请按以下JSON格式返回：
{
  "title": "任务标题",
  "description": "任务描述",
  "requirements": ["要求1", "要求2", "要求3"],
  "wordLimit": {"min": ${wordLimit.min}, "max": ${wordLimit.max}},
  "rubric": [
    {"criterion": "内容", "maxScore": 5, "description": "内容描述"},
    {"criterion": "语言", "maxScore": 5, "description": "语言描述"},
    {"criterion": "结构", "maxScore": 5, "description": "结构描述"}
  ],
  "sampleEssay": "范文（可选）"
}`;

    try {
      const response = await this.sendRequest(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('无法解析写作任务');
    } catch (error) {
      console.error('生成写作任务失败:', error);
      throw error;
    }
  }

  // 批改作文
  async gradeEssay(essay: string, task: WritingTask): Promise<WritingFeedback> {
    const prompt = `请批改以下初中英语作文：

作文题目：${task.title}
要求：${task.requirements.join(', ')}
字数要求：${task.wordLimit.min}-${task.wordLimit.max}词

学生作文：
${essay}

请按以下JSON格式返回批改结果：
{
  "score": 85,
  "overallComment": "总体评价",
  "suggestions": ["建议1", "建议2", "建议3"],
  "grammarIssues": [
    {"type": "grammar", "original": "错误", "suggestion": "改正", "explanation": "解释"}
  ],
  "vocabularySuggestions": ["词汇建议1", "词汇建议2"],
  "structureAnalysis": "结构分析"
}`;

    try {
      const response = await this.sendRequest(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('无法解析批改结果');
    } catch (error) {
      console.error('批改作文失败:', error);
      throw error;
    }
  }

  // 提供写作建议
  async getWritingSuggestions(content: string, context: string): Promise<string[]> {
    const prompt = `请为以下初中英语作文提供改进建议：

写作背景：${context}
当前内容：${content}

请提供3-5条具体的改进建议，每条建议用一句话概括。按JSON数组格式返回：["建议1", "建议2", "建议3"]`;

    try {
      const response = await this.sendRequest(prompt);
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return [];
    } catch (error) {
      console.error('获取写作建议失败:', error);
      return [];
    }
  }

  // 回答问题
  async answerQuestion(question: string, context?: string): Promise<string> {
    const prompt = context 
      ? `基于以下背景信息回答问题：\n\n背景：${context}\n\n问题：${question}`
      : `请回答以下问题：${question}`;
    
    return this.sendRequest(prompt);
  }
}

// 导出单例
export const llmService = new LLMService();
