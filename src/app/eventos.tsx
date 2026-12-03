import { useContext, useEffect } from "react";
import { FlatList, Text } from "react-native";
import { EventosContext } from "@/features/events/EventosContext";
import { router, useNavigation } from "expo-router";
import { cores, espacos } from "@/tema";
import CartaoEvento from "@/components/CartaoEvento";
export default function ListaEventos() {
  const contexto = useContext(EventosContext);
  const navigation = useNavigation();
  const total = contexto?.eventos.length ?? 0;

useEffect(() => {
  navigation.setOptions({
    title: total === 1 ? "1 evento" : `${total} eventos`,
  });
}, [navigation, total]);
  return (
    <FlatList
      style={{ flex: 1, backgroundColor: cores.fundo }}
      contentContainerStyle={{ padding: espacos.medio }}
      data={contexto?.eventos ?? []}
      keyExtractor={(evento) => String(evento.id)}
      renderItem={({ item }) => (
        <CartaoEvento
       titulo={item.titulo}
       data={item.data}
       hora={item.hora}
       aoCarregar={() =>
       router.push({
        pathname: "/detalhe",
        params: { id: String(item.id) },
    })
  }
/>
      )}
      ListEmptyComponent={<Text>Ainda não há eventos.</Text>}
    />
  );
}