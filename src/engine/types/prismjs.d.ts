declare module "prismjs" {
  export interface Token {
    type: string | string[];
    content: string | Token | Array<string | Token>;
  }
  export interface Grammar {
    [name: string]: unknown;
  }
  export const languages: {
    typescript?: Grammar;
    javascript?: Grammar;
  };
  export function tokenize(text: string, grammar: Grammar): Array<string | Token>;
  const Prism: {
    languages: typeof languages;
    tokenize: typeof tokenize;
  };
  export default Prism;
}
declare module "prismjs/components/prism-typescript";
declare module "prismjs/components/prism-javascript";
