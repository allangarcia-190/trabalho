import { router, useLocalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { EventosContext } from "@/features/events/EventosContext";
import { Button,Text, View, TextInput, StyleSheet } from "react-native";
import { cores, espacos } from "@/tema";
import BotaoAcao from "@/components/botaoacao";
import CampoFormulario from "@/components/CampoFormulario";
export default function NovoEvento() {
  
  const { id, data: dataDaRota } =
  useLocalSearchParams<{ id?: string; data?: string }>();

  const contexto = useContext(EventosContext);
  const evento = contexto?.eventos.find((item) => String(item.id) === id);
  const data = evento?.data ?? dataDaRota;
  const [titulo, setTitulo] = useState(evento?.titulo ?? "");
  const [trytosave, setTrytosave] = useState(false);
  const [hora, setHora] = useState(evento?.hora ?? "");
  const horaInvalida = !/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(hora.trim());
  const tituloinvalido = titulo.trim().length === 0;
  const [descricao, setDescricao] = useState(evento?.descricao ?? "");
  /*const descricaoInvalida = descricao.trim().length === 0;*/   /*genio da lampada isto é inutil*/
  const estilos = StyleSheet.create({
    rotulo: {
    color: cores.texto,
    fontWeight: "bold",
    marginBottom: 4,
  },
    campo: {
    backgroundColor: cores.branco,
    color: cores.texto,
    borderWidth: 1,
    borderColor: "#B8C9C1",
    borderRadius: 10,
    padding: espacos.pequeno,
    marginBottom: espacos.pequeno,
    minHeight: 44,
  },
  descricao: {
    minHeight: 90,
    textAlignVertical: "top",
  },
});

function guardarEvento() {
  setTrytosave(true);

  if (tituloinvalido || horaInvalida /*|| descricaoInvalida */|| !data || !contexto) {
    return;
  }

  const dados = {
  titulo: titulo.trim(),
  data,
  hora: hora.trim(),
  descricao: descricao.trim(),
};

if (evento) {
  contexto.editarEvento(evento.id, dados);
} else {
  contexto.adicionarEvento(dados);
}

  router.back();
}
  return (
    <View style={{flex: 1,backgroundColor: cores.fundo,padding: espacos.medio,
}}>
  <Text style={{color: cores.texto,fontSize: 20,fontWeight: "bold",marginBottom: espacos.medio,
  }}>
    {data}
  </Text>
      <CampoFormulario
  rotulo="Título"
  valor={titulo}
  aoMudarTexto={setTitulo}
  placeholder="Ex.: Arroz xau xau"
  erro={
    trytosave && tituloinvalido
      ? "Escreve um título para o evento."
      : undefined
  }
/>


<Text style={estilos.rotulo}>Hora</Text>
<TextInput
  value={hora}
  onChangeText={setHora}
  placeholder="Ex.: 14:30"
  style={estilos.campo}
/>

{trytosave && horaInvalida && (
  <Text style={{ color: "red" }}>Introduz uma hora válida, como 14:30.</Text>
)}
<Text style={estilos.rotulo}>Descrição</Text>
<TextInput
  value={descricao}
  onChangeText={setDescricao}
  placeholder="Ex.: descrição"
  multiline
  style={[estilos.campo, estilos.descricao]}
/>

{trytosave && /* descricaoInvalida &&*/ (
  <Text style={{ color: "red" }}>Escreve uma descrição para o evento.</Text>
)}

<BotaoAcao titulo="Guardar" aoCarregar={guardarEvento} />
    </View>
  );
}
