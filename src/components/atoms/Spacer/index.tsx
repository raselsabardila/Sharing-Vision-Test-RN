import { View } from 'react-native';

type Props = {
  width?: number;
  height?: number;
};

const Spacer: React.FC<Props> = ({ width = 1, height = 1 }) => {
  return <View style={{ width, height }} />;
};

export default Spacer;
