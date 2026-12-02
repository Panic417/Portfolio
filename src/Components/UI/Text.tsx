import { FontStyles, FontStyleVariant } from '@/Design/FontStyles';
import { CSSProperties, ElementType, ReactNode } from 'react';

interface Props {
  variant: FontStyleVariant;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  highlights?: string[];
  highlightColour?: string;
  as?: ElementType;
  'aria-hidden'?: boolean;
}

export default function Text(props: Props) {
  const {
    variant,
    children,
    style,
    className,
    highlights = [],
    highlightColour,
    as: Component = 'span',
    'aria-hidden': ariaHidden
  } = props;

  const fontStyle: CSSProperties = {
    ...FontStyles[variant]
  };

  const highlightStyle: CSSProperties = {
    color: highlightColour || 'inherit'
  };

  const processChildren = (text: ReactNode): ReactNode => {
    if (typeof text !== 'string' || highlights.length === 0) {
      return text;
    }

    let remainingText = text;
    const elements: ReactNode[] = [];

    while (remainingText) {
      let matchIndex = -1;
      let match = '';

      for (const highlight of highlights) {
        const index = remainingText.indexOf(highlight);
        if (index !== -1 && (matchIndex === -1 || index < matchIndex)) {
          matchIndex = index;
          match = highlight;
        }
      }

      if (matchIndex === -1) {
        elements.push(remainingText);
        break;
      }

      if (matchIndex > 0) {
        elements.push(remainingText.slice(0, matchIndex));
      }
      elements.push(
        <span key={`${match}-${elements.length}`} style={highlightStyle}>
          {match}
        </span>
      );
      remainingText = remainingText.slice(matchIndex + match.length);
    }

    return elements;
  };

  return (
    <Component
      aria-hidden={ariaHidden}
      className={className || style ? className : 'default-white-text'}
      style={{ ...fontStyle, ...style }}>
      {processChildren(children)}
    </Component>
  );
}
