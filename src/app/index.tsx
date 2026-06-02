import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
export default function Index() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-xl text-red-500">Work</Text>
      <Link href="/Signup" asChild>
        <Pressable className="text-xl">
          <Text>Signup</Text>
        </Pressable>
      </Link>
    </View>
  );
}
