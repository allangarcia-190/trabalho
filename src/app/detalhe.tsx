import { useLocalSearchParams, router } from "expo-router";
import { Text, View, Button } from "react-native";
import { useContext } from "react";
import { EventosContext } from "@/features/events/EventosContext";
import { cores, espacos } from "@/tema";
export default function DetalheEvento() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const contexto = useContext(EventosContext);
  const evento = contexto?.eventos.find(
  (item) => String(item.id) === id
);

if (!evento) {
  return <Text>Evento não encontrado.</Text>;
}
  return (
    <View style={{ flex: 1,backgroundColor: cores.fundo,padding: espacos.medio,
}}>
  <View style={{backgroundColor: cores.branco,borderRadius: 16, padding: espacos.medio, marginBottom: espacos.medio,
  }}><Text style={{ color: cores.texto, fontSize: 22, fontWeight: "bold" }}>   {evento.titulo} </Text>
    <Text style={{ color: cores.verde, marginTop: espacos.pequeno }}>{evento.data} às {evento.hora}</Text>
    <Text style={{ color: cores.texto, marginTop: espacos.medio }}>{evento.descricao}</Text>
  </View>
     <View style={{ gap: espacos.pequeno }}>
      <Button
         title="Editar evento" color={cores.verde}
         onPress={() =>
         router.push({
              pathname: "/novo-evento",
              params: { id: String(evento.id) },
         })
  }
/>
      <Button
         title="Eliminar evento" color={cores.vermelho}
          onPress={() => {
            contexto?.eliminarEvento(evento.id);
            router.back();
  }}
/></View>
    </View>
  );
}