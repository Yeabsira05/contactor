import { StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import styles from './empty-message.styles';

interface EmptyMessageProps {
  message: string;
  viewStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export function EmptyMessage({
  message,
  viewStyle,
  textStyle,
}: EmptyMessageProps) {
  return (
    <View style={viewStyle}>
      <Text style={[styles.message, textStyle]}>{message}</Text>
    </View>
  );
}
