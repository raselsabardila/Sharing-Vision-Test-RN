import { View } from 'react-native';

// assets
import { IconInformationCircle } from '@assets';

// components
import { Text } from '@components';

// themes
import colors from '@themes/color';

// styles
import styles from './styles';

const SectionInformation: React.FC = () => {
  return (
    <View style={styles.cardInformation}>
      <View style={styles.boxIconInformation}>
        <IconInformationCircle width={20} height={20} color={colors.NEUTRAL_BLACK} />
      </View>
      <View style={styles.cardDescription}>
        <Text type="span">
          Emas adalah salah satu asset paling stabil untuk jangka waktu yang lama
        </Text>
      </View>
    </View>
  );
};

export default SectionInformation;
