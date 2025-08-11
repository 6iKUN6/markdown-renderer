import { Plugin } from './Plugin';

export class PluginManager {
  private plugins: Plugin[];

  constructor(plugins: Plugin[]) {
    this.plugins = plugins;
  }

  applyPlugins(markdown: string): string {
    let processedMarkdown = markdown;
    for (const plugin of this.plugins) {
      processedMarkdown = plugin.apply(processedMarkdown);
    }
    return processedMarkdown;
  }
}