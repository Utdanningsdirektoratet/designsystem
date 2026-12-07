import { CodeToggle } from '../CodeToggle/CodeToggle';

export function CssToggle({ code }: { code: string }) {
  return <CodeToggle code={code} language="css" label="CSS kildekode" />;
}
