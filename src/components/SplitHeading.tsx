import { Fragment } from 'react';

interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  text: string;
  className?: string;
  heroHeading?: boolean;
}

export function SplitHeading({ as: Tag = 'h2', text, className = '', heroHeading = false }: SplitHeadingProps) {
  const words = text.trim().split(/\s+/);

  return (
    <Tag
      className={`split-heading ${className}`.trim()}
      aria-label={text}
      data-hero-heading={heroHeading ? 'true' : undefined}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <span className="w" aria-hidden="true">
            {word}
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
