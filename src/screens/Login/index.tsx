import React, { useCallback, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

// assets
import { IconEye, IconEyeSlash, IconGmail, IconLock } from '@assets';

// components
import { Text, ButtonPrimary } from '@components';

// styles
import styles from './styles';

// themes
import colors from '@themes/color';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const Login: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordHide, setIsPasswordHide] = useState(true);

  const disabledButton = !email.trim() || !password.trim();

  const togglePassword = useCallback(() => {
    setIsPasswordHide(prev => !prev);
  }, []);

  const handleSubmit = useCallback(() => {
    navigation.replace('Home');
  }, [navigation]);

  return (
    <KeyboardAvoidingView
      style={styles.containerKeyboard}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <SafeAreaView style={styles.container}>
        <View>
          <Text type="heading" center>
            Halo Gold
          </Text>
          <Text type="bodyR" center color={colors.NEUTRAL_BLACK_60}>
            Investasi emas jadi lebih mudah {'\n'} dan aman
          </Text>
          <View style={styles.containerForm}>
            <View style={styles.containerTextInput}>
              <Text type="captionM">Email/Username</Text>
              <View style={styles.textInput}>
                <IconGmail width={20} height={20} stroke={colors.NEUTRAL_BLACK} />
                <TextInput
                  placeholder="Masukan email atau username"
                  placeholderTextColor={colors.NEUTRAL_BLACK_60}
                  style={styles.input}
                  verticalAlign="middle"
                  textAlignVertical="center"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>
            <View style={styles.containerTextInput}>
              <Text type="captionM">Password</Text>
              <View style={styles.textInput}>
                <IconLock width={20} height={20} stroke={colors.NEUTRAL_BLACK} />
                <TextInput
                  placeholder="Masukan password"
                  placeholderTextColor={colors.NEUTRAL_BLACK_60}
                  style={styles.input}
                  verticalAlign="middle"
                  textAlignVertical="center"
                  secureTextEntry={isPasswordHide}
                  textContentType="password"
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity activeOpacity={0.8} onPress={togglePassword}>
                  {isPasswordHide ? (
                    <IconEye width={20} height={20} stroke={colors.NEUTRAL_BLACK} />
                  ) : (
                    <IconEyeSlash width={20} height={20} stroke={colors.NEUTRAL_BLACK} />
                  )}
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.containerButton}>
              <ButtonPrimary
                disabled={disabledButton}
                label="Masuk"
                labelColor={colors.NEUTRAL_WHITE}
                onPress={handleSubmit}
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Login;
