import { Pressable, Text, View } from "react-native";

import { styles } from "./styles";

/**
 * 
 * @param {import('react-native').PressableProps} props
 * @returns 
 */

export function Button({ 
  children, 
  disabled,
  style,
  ...props
}){
  return (
    <View style={styles.buttonWrapper}>
      <Pressable
        disabled={disabled}
        android_ripple={{color: '#444'}}
        {...props}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonActive,
          disabled && styles.buttonDisbled,
          style
        ]}
      >
        <Text style={[
          styles.buttonLabel,
          disabled && styles.buttonLabelDisebled
        ]}> 
          {children} 
        </Text>
      </Pressable>
    </View>
  )
}