import { Stack } from "expo-router";

export default function layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{title: 'Liki'}} />
      <Stack.Screen name="details" options={{title: 'Podrobnosti'}} />
    </Stack>
  );
}