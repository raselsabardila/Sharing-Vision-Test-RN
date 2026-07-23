import { StyleSheet } from 'react-native';

// themes
import colors from '@themes/color';
import fontFamily from '@themes/fontFamily';

const styles = StyleSheet.create({
  containerContentCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 8,
    backgroundColor: colors.SECONDARY_BLUE_10,
    borderWidth: 0.5,
    borderColor: colors.SECONDARY_BLUE,
  },
  wrapperPricing: {
    flex: 1,
  },
  containerTextInput: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  textInput: {
    flex: 1,
    fontFamily: fontFamily.POPPINS_SEMIBOLD,
    fontSize: 18,
    paddingVertical: 0,
    includeFontPadding: false,
    color: colors.NEUTRAL_BLACK,
  },
});

export default styles;
