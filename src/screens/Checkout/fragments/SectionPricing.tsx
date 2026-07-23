import { View } from 'react-native';

// assets
import { IconChart } from '@assets';

// components
import { Text } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

const SectionPricing: React.FC = () => {
  return (
    <View style={styles.containerContentCard}>
      <View style={styles.wrapperPricing}>
        <Text type="title">
          Rp 1.950.000 <Text type="bodySB">/gram</Text>
        </Text>
      </View>
      <IconChart width={30} height={30} fill={colors.SECONDARY_BLUE} />
    </View>
  );
};

export default SectionPricing;
