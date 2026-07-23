import { StyleSheet } from 'react-native';

// theme
import colors from '@themes/color';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.NEUTRAL_WHITE,
    alignItems: 'center',
  },
  containerTop: {
    flex: 1,
    width: '100%',
  },
  containerBottom: {
    width: '100%',
    padding: 18,
    gap: 12,
  },
  containerHeader: {
    width: '100%',
    backgroundColor: colors.PRIMARY_ORANGE,
    padding: 18,
    paddingTop: 25,
    paddingBottom: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 1,
  },
  containerBody: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.NEUTRAL_WHITE,
    borderRadius: 18,
    padding: 18,
    transform: [
      {
        translateY: -60,
      },
    ],
    zIndex: 10,
    gap: 12,
  },
  containerSection: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: colors.NEUTRAL_BLACK_40,
  },
});

export default styles;
