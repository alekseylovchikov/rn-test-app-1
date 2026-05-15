import Button from "@/components/Button";
import { Alert, Text, View } from "react-native";

interface CustomComponentProps {
  name: string;
  description?: string;
}

export default function CustomComponent({
  name,
  description,
}: CustomComponentProps) {
  return (
    <View
      style={{
        alignItems: "flex-start",
        padding: 20,
        backgroundColor: "#c7ffbf",
        borderRadius: 10,
        gap: 10,
      }}
    >
      <Text style={{ fontWeight: "bold" }}>{name}</Text>
      {Boolean(description) && <Text>{description}</Text>}
      <Button
        onPress={() =>
          Alert.alert("Delete", `Are you sure you want to delete ${name}?`)
        }
      >
        Delete
      </Button>
      <Button
        onPress={() =>
          Alert.alert("Delete", `Are you sure you want to delete ${name}?`)
        }
        size="lg"
      >
        Delete
      </Button>
      <Button
        onPress={() =>
          Alert.alert("Delete", `Are you sure you want to delete ${name}?`)
        }
        size="sm"
      >
        Delete
      </Button>
    </View>
  );
}
