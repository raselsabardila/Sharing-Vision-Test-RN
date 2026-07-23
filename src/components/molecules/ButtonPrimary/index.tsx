import { TouchableOpacity, View } from 'react-native';

// components
import { Text } from '@components/atoms';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

type Props = {
  label: string;
  labelColor?: string;
  disabled?: boolean;
  backgroundColor?: string;
  onPress: () => void;
};

const ButtonPrimary: React.FC<Props> = ({
  label,
  labelColor = colors.NEUTRAL_BLACK,
  backgroundColor = colors.PRIMARY_ORANGE,
  disabled = false,
  onPress,
}) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={!disabled ? onPress : () => null}>
      <View
        style={[
          styles.button,
          { backgroundColor: disabled ? colors.NEUTRAL_BLACK_10 : backgroundColor },
        ]}
      >
        <Text type="bodySB" color={disabled ? colors.NEUTRAL_BLACK_90 : labelColor}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ButtonPrimary;
