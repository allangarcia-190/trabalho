import { Button } from "react-native";
import { cores } from "@/tema";

type BotaoAcaoProps = {
  titulo: string;
  aoCarregar: () => void;
  cor?: string;
};

export default function BotaoAcao({
  titulo,
  aoCarregar,
  cor = cores.verde,
}: BotaoAcaoProps) {
  return <Button title={titulo} onPress={aoCarregar} color={cor} />;
}