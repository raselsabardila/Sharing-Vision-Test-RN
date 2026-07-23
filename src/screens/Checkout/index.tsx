import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity, View } from 'react-native';
import { useCallback, useMemo, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

// assets
import { IconArrowLeft } from '@assets';

// components
import { ButtonPrimary, Spacer, Text } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

// fragments
import SectionPricing from './fragments/SectionPricing';
import TextInputCheckout from './fragments/TextInputCheckout';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

const Checkout: React.FC<Props> = ({ navigation }) => {
  const [price, setPrice] = useState(0);

  const countTotalGram = useMemo(() => {
    return (price / 1950000).toFixed(3);
  }, [price]);

  const handleBackNavigate = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.containerTop}>
        <View style={styles.containerHeader}>
          <TouchableOpacity activeOpacity={0.8} onPress={handleBackNavigate}>
            <IconArrowLeft width={22} height={22} color={colors.NEUTRAL_WHITE} />
          </TouchableOpacity>
          <Text type="bodySB" color={colors.NEUTRAL_WHITE}>
            Beli Emas
          </Text>
        </View>
        <View style={styles.containerBody}>
          <View style={styles.containerSection}>
            <Text type="captionM">Harga Emas Saat Ini</Text>
            <Spacer height={8} />
            <SectionPricing />
          </View>
          <View style={styles.containerSection}>
            <Text type="captionM">Nominal Pembelian</Text>
            <Spacer height={8} />
            <TextInputCheckout onChange={setPrice} />
          </View>
        </View>
      </View>
      <View style={styles.containerBottom}>
        <View style={styles.containerSection}>
          <Text type="captionM">Emas Yang Didapat</Text>
          <Spacer height={8} />
          <Text type="title">{countTotalGram} gram</Text>
        </View>
        <ButtonPrimary
          label="Konfirmasi Pembelian"
          labelColor={colors.NEUTRAL_WHITE}
          disabled={price === 0}
          onPress={handleBackNavigate}
        />
      </View>
    </SafeAreaView>
  );
};

export default Checkout;
