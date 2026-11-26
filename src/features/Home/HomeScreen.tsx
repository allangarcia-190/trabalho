import Header from "@/components/Header";
import { RootStackParamList } from "@/navigation/types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Button, Image, ScrollView, Text, TextInput, View } from "react-native";
import { calcTable } from "@/components/CalendaConf/Calendar";
type NavigationProps = NativeStackScreenProps<RootStackParamList, "HomeScreen">;

const HomeScreen = ({ navigation }: NavigationProps) => {
  const nome = "Afonso";
  const idade = 25;
  const [email, setEmail] = useState<string>("" as string); // 2 formas de tipificar
  const [curso, setCurso] = useState("Engenharia Informatica");
  const valida = curso.length > 0;
  const calendario = calcTable(2026);
  return (
    <ScrollView>
      <Header title="Calendario" subtitle="" />
      <Text style={{ textAlign: "center", fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Calendário de 2026
      </Text>
      <Text style={{flexDirection: "row", justifyContent: "center"}}>Janeiro</Text>
      {calendario[0].map((semana, index) => (
        <View key={index} style={{ flexDirection: "row", justifyContent: "center" }}>
          {semana.map((dia, diaIndex) => (
            <Text key={diaIndex} style={{ width: 60, textAlign: "center", borderWidth: 1, borderColor: "#000" }}>
              {dia}
            </Text>
          ))}
        </View>
      ))}

      {/* <Text>{text}</Text> */}
      <Button style={{}} onPress={() => navigation.navigate("Tarefas")} title="Button1" />
      {/* Imagem remota */}
      
    </ScrollView>
  );
};

export default HomeScreen;