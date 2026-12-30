type Props = {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  delay?: number;
  y?: number;
  /** Animate direct children marked with data-reveal-item one after another */
  stagger?: boolean;
  id?: string;
};

/**
 * Section wrapper. The scroll fade-in was removed so every section is visible
 * as soon as the page opens, including in WhatsApp's in-app browser, where the
 * script-driven reveal could leave sections hidden.
 */
export default function Reveal({ children, className, as: Tag = "div", id }: Props) {
  const Comp = Tag as React.ElementType;
  return (
    <Comp className={className} id={id}>
      {children}
    </Comp>
  );
}
