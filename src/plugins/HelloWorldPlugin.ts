import { Plugin } from '../components/Plugin';

export class HelloWorldPlugin implements Plugin {
  name = 'HelloWorldPlugin';

  apply(markdown: string): string {
    return markdown.replace(/:hello:/g, 'Hello, World!');
  }
}