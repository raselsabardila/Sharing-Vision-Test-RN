import { View } from 'react-native';

// assets
import { IconArrowRightLeft, IconMoney } from '@assets';

// components
import { Card, Spacer, Text } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

const SectionWallet: React.FC = () => {
  return (
    <Card>
      <View style={styles.containerContentCard}>
        <View style={[styles.boxIconMoney, styles.boxIcon]}>
          <IconMoney width={30} height={30} fill={colors.SECONDARY_GREEN} />
        </View>
        <View>
          <Text type="captionM">Saldo Emas</Text>
          <Text type="heading">2,35 gram</Text>
          <Spacer height={8} />
          <View style={styles.wrapperRupiah}>
            <IconArrowRightLeft width={14} height={14} fill={colors.NEUTRAL_BLACK_50} />
            <Text type="captionM" color={colors.NEUTRAL_BLACK_50}>
              Rp 4.500.000
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
};

export default SectionWallet;
