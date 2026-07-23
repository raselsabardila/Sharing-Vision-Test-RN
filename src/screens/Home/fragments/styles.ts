import { StyleSheet } from 'react-native';

// themes
import colors from '@themes/color';

const styles = StyleSheet.create({
  containerGreeter: {
    gap: 8,
  },
  containerContentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  boxIcon: {
    width: 60,
    height: 60,
    borderRadius: 60 / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxIconMoney: {
    backgroundColor: colors.SECONDARY_GREEN_10,
  },
  boxIconChart: {
    backgroundColor: colors.SECONDARY_BLUE_10,
  },
  wrapperRupiah: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeSuccess: {
    backgroundColor: colors.SECONDARY_GREEN_10,
  },
  cardInformation: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.PRIMARY_ORANGE_10,
    padding: 12,
    borderRadius: 12,
    gap: 8,
    borderWidth: 0.5,
    borderColor: colors.PRIMARY_ORANGE,
  },
  cardDescription: {
    flex: 1,
    minWidth: 0,
  },
  boxIconInformation: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
