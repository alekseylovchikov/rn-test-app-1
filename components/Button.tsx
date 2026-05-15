import { ReactNode } from "react";
import { Pressable, Text } from "react-native";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  onPress?: () => void;
  children?: ReactNode;
  disable?: boolean;
  loading?: boolean;
  size?: ButtonSize;
}

export default function Button({
  onPress,
  children,
  disable,
  loading,
  size = "md",
}: ButtonProps) {
  const sizeStyles: Record<
    ButtonSize,
    { height: number; padding: number; fontSize: number }
  > = {
    sm: { height: 36, padding: 4, fontSize: 12 },
    md: { height: 44, padding: 6, fontSize: 16 },
    lg: { height: 55, padding: 8, fontSize: 20 },
  };

  return (
    <Pressable
      onPress={onPress}
      style={{
        height: sizeStyles[size].height,
        padding: sizeStyles[size].padding,
        backgroundColor: disable ? "#ccc" : "#007bff",
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        opacity: loading ? 0.7 : 1,
      }}
    >
      <Text
        style={{
          fontSize: sizeStyles[size].fontSize,
          color: disable ? "#666" : "#fff",
        }}
      >
        {children}
      </Text>
    </Pressable>
  );
}
