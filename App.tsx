import { EventosProvider } from "@/features/events/EventosContext";
import { Stack } from "expo-router";
import { cores } from "@/tema";
export default function App() {
  return (
  <EventosProvider>
    <Stack
  screenOptions={{
    headerStyle: { backgroundColor: cores.branco },
    headerTintColor: cores.texto,
    headerTitleStyle: { fontWeight: "bold" },
  }}
>
  <Stack.Screen name="index" options={{ title: "Calendário" }} />
  <Stack.Screen name="eventos" options={{ title: "Todos os eventos" }} />
  <Stack.Screen name="novo-evento" options={{ title: "Formulário do evento" }} />
  <Stack.Screen name="detalhe" options={{ title: "Detalhe do evento" }} />
</Stack>
  </EventosProvider>
);
}