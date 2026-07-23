import { useState } from 'react';
import { TextInput, View } from 'react-native';

type Props = {
  onChange: (value: number) => void;
};

// components
import { Text } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

// utils
import { formatRupiah } from '@utils/currency';

const TextInputCheckout: React.FC<Props> = ({ onChange }) => {
  const [value, setValue] = useState(0);

  const handleChange = (text: string) => {
    const numeric = text.replace(/\D/g, '');

    const value = Number(numeric || 0);

    setValue(value);
    onChange(value);
  };

  return (
    <View style={styles.containerTextInput}>
      <Text type="title">Rp</Text>
      <TextInput
        placeholder="Nominal..."
        placeholderTextColor={colors.NEUTRAL_BLACK_60}
        keyboardType="number-pad"
        inputMode="numeric"
        style={styles.textInput}
        value={value === 0 ? '' : formatRupiah(value, { withPrefix: false })}
        onChangeText={handleChange}
      />
    </View>
  );
};

export default TextInputCheckout;
