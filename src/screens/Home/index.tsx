import React, { useCallback } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

// components
import { ButtonPrimary } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

// fragments
import SectionGreeter from './fragments/SectionGreeter';
import SectionWallet from './fragments/SectionWallet';
import SectionPricing from './fragments/SectionPricing';
import SectionInformation from './fragments/SectionInformation';

const Home: React.FC<Props> = ({ navigation }) => {
  const handleNavigate = useCallback(() => {
    navigation.navigate('Checkout');
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.circleDecoration} />
      <View style={styles.containerContent}>
        <SectionGreeter />
        <SectionWallet />
        <SectionPricing />
        <ButtonPrimary
          label="Beli Emas"
          backgroundColor={colors.PRIMARY_ORANGE}
          labelColor={colors.NEUTRAL_WHITE}
          onPress={handleNavigate}
        />
        <SectionInformation />
      </View>
    </SafeAreaView>
  );
};

export default Home;
