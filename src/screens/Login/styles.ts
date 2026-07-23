import { StyleSheet } from 'react-native';

// themes
import colors from '@themes/color';
import fontFamily from '@themes/fontFamily';

const styles = StyleSheet.create({
  containerKeyboard: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.PRIMARY_ORANGE_05,
    justifyContent: 'center',
  },
  containerForm: {
    marginTop: 28,
    gap: 12,
  },
  containerTextInput: {
    gap: 8,
  },
  textInput: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: colors.NEUTRAL_BLACK_30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.NEUTRAL_WHITE,
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.POPPINS_REGULAR,
    color: colors.NEUTRAL_BLACK,
    fontSize: 12,
    paddingVertical: 4,
    includeFontPadding: false,
  },
  containerButton: {
    marginTop: 20,
  },
});

export default styles;
