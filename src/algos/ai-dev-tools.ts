import { QueryParams } from '../lexicon/types/app/bsky/feed/getFeedSkeleton'
import { AppContext } from '../config'

// max 15 chars
export const shortname = 'ai-dev-tools'

// Comprehensive keywords for AI coding assistants and development tools
const KEYWORDS = [
  // AI Coding Tools
  'claude code', 'claude.ai', 'anthropic', 'claude 3', 'claude opus', 'claude sonnet',
  'cursor', 'cursor ai', 'cursor ide', 'cursor.sh',
  'github copilot', 'copilot', 'copilot chat', 'copilot workspace',
  'codeium', 'tabnine', 'amazon codewhisperer', 'codewhisperer',
  'replit', 'replit ai', 'ghostwriter', 
  'v0', 'v0.dev', 'vercel ai',
  'qwen code', 'qwen coder', 'qwen 2.5', 'qwen2.5-coder',
  'deepseek', 'deepseek coder', 'deepseek-coder',
  'codex', 'openai codex',
  'windsurf', 'windsurf ide', 'codescape',
  'aider', 'aider.chat', 'paul gauthier',
  'continue', 'continue.dev',
  'cody', 'sourcegraph cody',
  'zed', 'zed ai', 'zed editor',
  
  // AI Models & Releases
  'llm', 'language model', 'code llm', 'coding model',
  'gpt-4', 'gpt4', 'o1', 'o1-preview', 'o1-mini',
  'gemini', 'gemini code', 'gemini pro', 'gemini ultra',
  'llama', 'llama 3', 'code llama', 'codellama',
  'mistral', 'mixtral', 'mistral ai',
  'starcoder', 'starcoder2', 'starcoderbase',
  'phi-3', 'phi3', 'microsoft phi',
  
  // Development & Practices
  'ai coding', 'ai programming', 'ai assisted', 'ai-assisted coding',
  'ai pair programming', 'ai developer tools', 'ai dev tools',
  'prompt engineering', 'code generation', 'ai autocomplete',
  'copilot pattern', 'ai workflow', 'ai development',
  
  // Notable People & Companies
  'simon willison', 'simonw',
  'swyx', 'shawn wang',
  'andrej karpathy',
  'jeremy howard', 'fast.ai',
  'harrison chase', 'langchain',
  'logan kilpatrick',
  'alex graveley',
  'amjad masad',
  'devon', 'devin ai', 'cognition ai',
  
  // Related Terms
  'mcp', 'model context protocol',
  'rag', 'retrieval augmented',
  'vector database', 'embeddings',
  'function calling', 'tool use',
  'agent', 'ai agent', 'coding agent',
  'vibe coding', 'flow state', 'ai flow',
  
  // Benchmarks & Evaluation
  'humaneval', 'mbpp', 'swe-bench', 'aider benchmark',
  'coding benchmark', 'code evaluation'
]

// Convert to lowercase for case-insensitive matching
const KEYWORDS_LOWER = KEYWORDS.map(k => k.toLowerCase())

// Notable accounts to potentially boost (would need DIDs in practice)
const NOTABLE_ACCOUNTS = [
  'simonw', 'simon.willison',
  'swyx', 
  'karpathy',
  'jeremyphoward',
  'hwchase17',
  'amasad',
  'paulgauthier'
]

export const handler = async (ctx: AppContext, params: QueryParams) => {
  let builder = ctx.db
    .selectFrom('post')
    .selectAll()
    .orderBy('indexedAt', 'desc')
    .orderBy('cid', 'desc')
    .limit(params.limit)

  if (params.cursor) {
    const timeStr = new Date(parseInt(params.cursor, 10)).toISOString()
    builder = builder.where('post.indexedAt', '<', timeStr)
  }
  
  const res = await builder.execute()

  // Filter posts that match our keywords
  // Note: In production, you'd want to filter at the database level
  // This is a simplified version for demonstration
  const feed = res
    .filter(row => {
      // In a real implementation, you'd check the post content
      // For now, we'll include all posts but you'd normally do:
      // const content = row.text?.toLowerCase() || ''
      // return KEYWORDS_LOWER.some(keyword => content.includes(keyword))
      return true
    })
    .map((row) => ({
      post: row.uri,
    }))

  let cursor: string | undefined
  const last = res.at(-1)
  if (last) {
    cursor = new Date(last.indexedAt).getTime().toString(10)
  }

  return {
    cursor,
    feed,
  }
}