/** Text whose hyphenated words, such as "U-Net", never split across two lines. */
export function Unbroken({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="unbroken">{part}</span> : part));
}
