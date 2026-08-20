import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "邮件字数建议";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "email_length",
    description: "邮件字数建议：按参数精确计算，返回详细结果。",
    parameters: {"kind":{"type":"string","description":"类型：工作邮件/正式商务/内部沟通/客户邮件，默认工作邮件"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const kind = a.kind || "工作邮件";
  const t = { "工作邮件": [80, 200], "正式商务": [150, 300], "内部沟通": [50, 150], "客户邮件": [100, 250] }[kind] || [80, 200];
  return { output: { kind, recommended_chars: t, note: "邮件字数参考：内部50-150字、工作80-200字、正式商务150-300字。中文约1字1字，读30秒内能看完最理想。" } };
})(args),
  }));
}

export { apply, inject, name };
