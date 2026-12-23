import { z } from 'zod';

/**
 * カスタムルールのZodスキーマ
 *
 * このスキーマは、カスタムAIルールの出力を検証するために使用されます。
 * design-ai-linterがAIからのレスポンスをこのスキーマで検証します。
 *
 * Zod 4 では `.describe()` も利用できますが、メタデータは `.meta()` が推奨です。
 */
export const schema = z.object({
  issues: z.array(
    z.object({
      problem: z.string().meta({ description: '検出された問題の説明' }),
      reason: z.string().meta({ description: '問題が発生している理由' }),
      tokenName: z
        .string()
        .nullable()
        .optional()
        .meta({ description: '関連するトークン名（該当する場合）' }),
      suggestion: z
        .string()
        .nullable()
        .optional()
        .meta({ description: '改善提案' }),
      impact: z
        .enum(['Low', 'Medium', 'High'])
        .nullable()
        .optional()
        .meta({ description: '問題の影響度' }),
    })
  ),
});

export default schema;
