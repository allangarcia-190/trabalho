import { Text, TextInput, View } from "react-native";
import { cores, espacos } from "@/tema";

type CampoFormularioProps = {
  rotulo: string;
  valor: string;
  aoMudarTexto: (texto: string) => void;
  placeholder?: string;
  erro?: string;
};

export default function CampoFormulario({
  rotulo,
  valor,
  aoMudarTexto,
  placeholder,
  erro,
}: CampoFormularioProps) {
  return (
    <View style={{ marginBottom: espacos.pequeno }}>
      <Text style={{ color: cores.texto, fontWeight: "bold", marginBottom: 4 }}>
        {rotulo}
      </Text>
      <TextInput
        accessibilityLabel={rotulo}
        value={valor}
        onChangeText={aoMudarTexto}
        placeholder={placeholder}
        style={{
          backgroundColor: cores.branco,
          color: cores.texto,
          borderWidth: 1,
          borderColor: "#B8C9C1",
          borderRadius: 10,
          padding: espacos.pequeno,
          minHeight: 44,
        }}
      />
      {erro && <Text style={{ color: "red" }}>{erro}</Text>}
    </View>
  );
}