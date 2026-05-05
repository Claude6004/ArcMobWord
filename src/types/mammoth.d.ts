declare module 'mammoth/mammoth.browser' {
  type Input = { arrayBuffer: ArrayBuffer };
  type Result = { value: string; messages: unknown[] };
  export function extractRawText(input: Input): Promise<Result>;
  export function convertToHtml(input: Input): Promise<Result>;
  const _default: {
    extractRawText: typeof extractRawText;
    convertToHtml: typeof convertToHtml;
  };
  export default _default;
}
