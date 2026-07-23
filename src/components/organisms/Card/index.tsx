import React from 'react';
import { View } from 'react-native';

// styles
import styles from './styles';

type Props = {
  children: React.ReactNode;
};

const Card: React.FC<Props> = ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

export default Card;
