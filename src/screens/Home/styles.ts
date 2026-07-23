import { StyleSheet } from 'react-native';

// themes
import colors from '@themes/color';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.PRIMARY_ORANGE_05,
    alignItems: 'center',
  },
  circleDecoration: {
    width: 600,
    height: 600,
    position: 'absolute',
    backgroundColor: colors.PRIMARY_ORANGE,
    borderRadius: 600 / 2,
    top: -400,
  },
  containerContent: {
    width: '100%',
    paddingTop: 12,
    gap: 16,
  },
  containerGreeter: {
    gap: 8,
  },
});

export default styles;
