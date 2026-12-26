/** Keeps hyphenated compounds such as "E-commerce" on one line inside headings. */
export function HeadingText({ children }: { children: string }) {
  return <>{children.split(/(\S+-\S+)/).map((part, index) => index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part)}</>;
}
