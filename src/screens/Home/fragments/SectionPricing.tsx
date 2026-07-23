import { View } from 'react-native';

// assets
import { IconArrowUp, IconChart } from '@assets';

// components
import { Card, Spacer, Text } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

const SectionPricing: React.FC = () => {
  return (
    <Card>
      <View style={styles.containerContentCard}>
        <View style={[styles.boxIcon, styles.boxIconChart]}>
          <IconChart width={30} height={30} fill={colors.SECONDARY_BLUE} />
        </View>
        <View>
          <Text type="captionM">Harga Emas Hari Ini</Text>
          <Text type="heading">
            Rp 1.950.000 <Text type="bodySB">/gram</Text>
          </Text>
          <Spacer height={8} />
          <View style={styles.wrapperRupiah}>
            <View style={[styles.badge, styles.badgeSuccess]}>
              <IconArrowUp width={10} height={10} fill={colors.SECONDARY_GREEN} />
              <Text type="span" color={colors.SECONDARY_GREEN}>
                0.05%
              </Text>
            </View>
            <Text type="captionM" color={colors.NEUTRAL_BLACK_50}>
              dari kemarin
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
};

export default SectionPricing;
