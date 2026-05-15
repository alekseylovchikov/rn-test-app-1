import CustomComponent from "@/components/CustomComponent";
import { Alert, Button, ScrollView, Text } from "react-native";

export default function Index() {
  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
      }}
    >
      <CustomComponent
        name="Hello world"
        description="This is custom componnet"
      />
      <CustomComponent
        name="Hello world 2"
        description="This is custom componnet 2"
      />
      <CustomComponent
        name="Hello world 3"
        description="This is custom componnet 3"
      />
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Button
        title="Delete account"
        onPress={() =>
          Alert.alert(
            "Delete account",
            "Are you sure you want to delete your account?",
          )
        }
      />
    </ScrollView>
  );
}
