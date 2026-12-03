
import { EventosContext } from "./EventosContext";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Button,Text, View } from 'react-native';
import { cores, espacos } from "@/tema";
export default function Calendario() {
  const [mesVisivel, setMesVisivel] = useState(() => new Date());
  const [diaSelecionado, setDiaSelecionado] = useState<number | null>(null);
  const ano = mesVisivel.getFullYear();
  const mes = mesVisivel.getMonth() + 1;
  const diaNoMes = new Date(ano, mes, 0).getDate();
  const primeiroDia = new Date(ano, mes - 1, 1).getDay();
  const espacosVazios = (primeiroDia + 6) % 7;
  const dias = Array.from({ length: diaNoMes }, (_, i) => i + 1);
  const celulas = [...Array(espacosVazios).fill(null), ...dias];
  const semanas = [];
    for (let i = 0; i < celulas.length; i += 7) {
    semanas.push(celulas.slice(i, i + 7));
    }
    const mesEAno = mesVisivel.toLocaleDateString("pt-PT", {
      month: "long",
      year: "numeric",  
});
  const diasDaSemana = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const contexto = useContext(EventosContext);
  const dataSelecionada = `${diaSelecionado}/${mes}/${ano}`;
  const eventosDoDia = (contexto?.eventos ?? []).filter(
  (evento) => evento.data === dataSelecionada
);
  return <View style={{
  flex: 1,
  backgroundColor: cores.fundo,
  padding: espacos.medio,
}}>
    
    
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <Button
       title="Anterior" color={cores.verde}
       onPress={() => setMesVisivel(new Date(ano, mes - 2, 1))}
      />
     <Text style={{ color: cores.texto, fontSize: 18, fontWeight: "bold" }}>
      {mesEAno}
    </Text>
     <Button
      title="Seguinte" color={cores.verde}
       onPress={() => setMesVisivel(new Date(ano, mes, 1))}
  />
</View>
<View style={{
  backgroundColor: cores.branco,
  borderRadius: 16,
  padding: espacos.pequeno,
  marginTop: espacos.medio,
}}>
   <View style={{ flexDirection: 'row' }}>
    {diasDaSemana.map((nome) => (
      <Text key={nome}
        style={{ width: "14.28%", textAlign: "center", fontWeight: "bold" }}
    >
        {nome}
    </Text>
      ))}
    </View>
    {semanas.map((semana, indice) => (
      <View key={indice} style={{ flexDirection: 'row' }}>
        {semana.map((dia, coluna) => (
          <Text key={coluna}
          onPress={dia === null ? undefined : () => setDiaSelecionado(dia)}
          accessibilityRole={dia === null ? undefined : "button"}
            style={{ width: "14.28%", textAlign: "center", paddingVertical: 8,backgroundColor: dia !== null && dia === diaSelecionado ? "#166554" : "transparent", color: dia !== null && dia === diaSelecionado ? "#FFFFFF" : "#163D34",
}}
          >
            {dia}
          </Text>
          
        ))}
      </View>
      
    ))}
   </View>
  {diaSelecionado !== null && (
  <View style={{backgroundColor: cores.branco, borderRadius: 16, padding: espacos.medio,marginTop: espacos.medio,}}>
    <Text style={{color: cores.texto,fontSize: 16,fontWeight: "bold", marginBottom: espacos.pequeno,}}>
  Eventos de {diaSelecionado}/{mes}/{ano}
</Text>
    {eventosDoDia.length === 0 && <Text>Sem eventos neste dia.</Text>}

{eventosDoDia.map((evento) => (
  <Text key={evento.id}>
    {evento.hora} — {evento.titulo}
  </Text>
))}
    <Button
      title="Novo evento" color={cores.verde}
      onPress={() =>
        router.push({
          pathname: "/novo-evento",
          params: { data: `${diaSelecionado}/${mes}/${ano}` },
        })
      }
    />
  </View>
)}
  <View style={{ marginTop: espacos.medio }}>
  <Button
    title="Todos os eventos"
    color={cores.verde}
    onPress={() => router.push("/eventos")}
  />
</View>
  </View>;
}