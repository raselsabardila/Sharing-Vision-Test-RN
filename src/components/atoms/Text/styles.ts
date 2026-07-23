import { StyleSheet } from 'react-native';

// themes
import fontFamily from '@themes/fontFamily';

const styles = StyleSheet.create({
  heading: {
    fontFamily: fontFamily.POPPINS_BOLD,
    fontSize: 24,
    lineHeight: 32,
    includeFontPadding: false,
  },

  title: {
    fontFamily: fontFamily.POPPINS_SEMIBOLD,
    fontSize: 18,
    lineHeight: 22,
    includeFontPadding: false,
  },

  bodyR: {
    fontFamily: fontFamily.POPPINS_REGULAR,
    fontSize: 14,
    lineHeight: 20,
    includeFontPadding: false,
  },

  bodyM: {
    fontFamily: fontFamily.POPPINS_MEDIUM,
    fontSize: 14,
    lineHeight: 20,
    includeFontPadding: false,
  },

  bodySB: {
    fontFamily: fontFamily.POPPINS_SEMIBOLD,
    fontSize: 14,
    lineHeight: 20,
    includeFontPadding: false,
  },

  captionR: {
    fontFamily: fontFamily.POPPINS_REGULAR,
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },

  captionM: {
    fontFamily: fontFamily.POPPINS_MEDIUM,
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },

  span: {
    fontFamily: fontFamily.POPPINS_REGULAR,
    fontSize: 10,
    lineHeight: 12,
    includeFontPadding: false,
  },
});

export default styles;
