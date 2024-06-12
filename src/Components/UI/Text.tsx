import { FontStyles, FontStyleVariant } from '@/Design/FontStyles'; // Adjust the path if necessary
import { CSSProperties, ReactNode } from 'react';

interface Props {
  variant: FontStyleVariant;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  highlights?: string[]; // highlights is now a string array
  highlightColour?: string; // Add highlightColour prop
}

export default function Text(props: Props) {
  const { variant, children, style, className, highlights = [], highlightColour } = props;

  const fontStyle: CSSProperties = {
    ...FontStyles[variant]
  };

  const highlightStyle: CSSProperties = {
    color: highlightColour || 'inherit' // Default to 'inherit' if highlightColour is not provided
  };

  const processChildren = (text: ReactNode): ReactNode => {
    if (typeof text !== 'string') {
      return text;
    }

    let remainingText = text;
    const elements = [];

    while (remainingText) {
      let foundHighlight = false;

      for (const highlight of highlights) {
        const index = remainingText.toLowerCase().indexOf(highlight.toLowerCase());

        if (index !== -1) {
          if (index > 0) {
            elements.push(remainingText.slice(0, index));
          }
          elements.push(
            <span key={`${highlight}-${elements.length}`} style={highlightStyle}>
              {remainingText.slice(index, index + highlight.length)}
            </span>
          );
          remainingText = remainingText.slice(index + highlight.length);
          foundHighlight = true;
          break;
        }
      }

      if (!foundHighlight) {
        elements.push(remainingText);
        break;
      }
    }

    return elements.map((element, index) => <span key={index}>{element}</span>);
  };

  return (
    <span
      className={className || style ? className : 'default-white-text'}
      style={{ ...fontStyle, ...style }}>
      {processChildren(children)}
    </span>
  );
}
