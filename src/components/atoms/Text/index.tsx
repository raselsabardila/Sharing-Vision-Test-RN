import { ReactNode, useMemo } from 'react';
import { TextProps, Text as TextRN } from 'react-native';

// themes
import colors from '@themes/color';

// styles
import styles from './styles';

interface Props extends TextProps {
  type?: FontType;
  color?: string;
  center?: boolean;
  children: ReactNode;
}

const Text: React.FC<Props> = ({
  type = 'bodyR',
  color = colors.NEUTRAL_BLACK,
  center,
  children,
  ...rest
}) => {
  const generateFontStyle = useMemo(() => {
    switch (type) {
      case 'span':
        return styles.span;
      case 'captionR':
        return styles.captionR;
      case 'captionM':
        return styles.captionM;
      case 'bodyR':
        return styles.bodyR;
      case 'bodyM':
        return styles.bodyM;
      case 'bodySB':
        return styles.bodySB;
      case 'title':
        return styles.title;
      case 'heading':
        return styles.heading;
      default:
        return styles.bodyR;
    }
  }, [type]);

  return (
    <TextRN {...rest} style={[generateFontStyle, { color, textAlign: center ? 'center' : 'auto' }]}>
      {children}
    </TextRN>
  );
};

export default Text;
