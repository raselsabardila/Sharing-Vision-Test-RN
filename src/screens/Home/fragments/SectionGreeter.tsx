import { View } from 'react-native';

// components
import { Text } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

const SectionGreeter: React.FC = () => {
  return (
    <View style={styles.containerGreeter}>
      <Text type="title" color={colors.NEUTRAL_WHITE}>
        Halo, {'\n'}Investor Emas 👋
      </Text>
      <Text type="captionR" color={colors.NEUTRAL_WHITE}>
        Saatnya menambah asset berhargamu
      </Text>
    </View>
  );
};

export default SectionGreeter;
