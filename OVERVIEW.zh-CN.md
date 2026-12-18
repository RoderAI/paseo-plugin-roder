将 [Roder](https://github.com/RoderAI/roder) 注册为 Paseo 中的 ACP Provider，让你可以在 Paseo 桌面端、网页端和移动端启动并查看本地 Roder 编程 Agent 会话。

## 工作原理

该插件通过 Paseo 的 `runAcpProvider` 适配器在 daemon 主机上经由 stdio 启动 `roder acp`。目录发现启用了 `workspaceOnlyCatalog: true`，因此模型和模式仅针对具体工作区读取，不会在无工作区时全局启动 `roder acp`。

## 配置步骤

1. 在 daemon 主机上安装 [Roder 0.3.25 或更新版本](https://github.com/RoderAI/roder#quick-start)。
2. 在 Roder 中完成至少一个模型提供方的认证，例如运行 `roder auth login codex`，或参考 [model providers guide](https://github.com/RoderAI/roder/blob/master/docs/model-providers.md)。
3. 在 Paseo daemon（`>=0.21.0`）上启用插件并添加本插件。安装命令见[插件 README](https://github.com/RoderAI/paseo-plugin-roder#readme)。

如果 `roder` 不在 daemon 的 PATH 中，请在 `~/.paseo/config.json` 中将 `agents.providers.roder.command` 设为绝对路径，并保留 `acp` 作为第二个参数。

如果后续版本的 Paseo 原生内置了 Roder，请停用或移除本插件，避免两者重复注册 `roder` Provider ID。

## 能力与限制

- **模型与模式：** 列出 Roder 中已注册提供方的模型，并暴露 Roder 的 `default`、`accept_all` 和 `bypass` 权限模式。模型和模式选择会保存在对应的原生线程上。
- **提示词与 MCP：** 支持文本提示词、PNG/JPEG/WebP/GIF 图片提示词（取决于所选模型是否支持图片输入）、流式响应、取消操作，以及注入 stdio 或 streamable HTTP MCP 服务器以保持 Paseo 工具可用。
- **已保存会话：** 支持 `session/list`，并在保留 Roder 数据目录、会话工作区目录和匹配 MCP 工具定义的前提下支持跨重启恢复会话。
- **系统提示词：** 将 Paseo 的系统提示词作为持久化线程开发者指令与工作区 `AGENTS.md` 一同生效；更改系统提示词需要新建会话。
- **数据访问与网络：** 插件本身不发起任何出站网络请求，也不会下载或安装任何软件。提示词、工作区上下文和工具结果会传递给本地安装的 `roder` 二进制文件，再由其发送至你在 Roder 中配置的模型提供方。
- **暂不支持：** SSE MCP、MCP 资源与提示词、会话删除、额外工作区根目录、音频提示词、内嵌资源内容，以及其他 Paseo 元数据（`persist`、`providerOptions` 和 `toolPolicy`）。

协议细节见 [Roder's ACP guide](https://github.com/RoderAI/roder/blob/master/docs/roder-acp.md)。
