import { Text } from "react-native";
import { cores, espacos } from "@/tema";

type CartaoEventoProps = {
  titulo: string;
  data: string;
  hora: string;
  aoCarregar: () => void;
};

export default function CartaoEvento({
  titulo,
  data,
  hora,
  aoCarregar,
}: CartaoEventoProps) {
  return (
    <Text
      accessibilityRole="button"
      onPress={aoCarregar}
      style={{
        backgroundColor: cores.branco,
        color: cores.texto,
        borderRadius: 12,
        padding: espacos.medio,
        marginBottom: espacos.pequeno,
      }}
    >
      {data} · {hora} — {titulo}
    </Text>
  );
}