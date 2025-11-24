import { forwardRef, useState } from "react";
import { TextInput } from "react-native";

import { styles } from "./styles";

export const TextArea = forwardRef((props, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <TextInput
      ref={ref}
      style={[
        styles.textarea,
        isFocused && styles.textareaFocused
      ]}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      placeholderTextColor="#aaa"
      textAlignVertical="top"
      {...props}
      multiline
    />
  );
})