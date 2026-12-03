import { createContext, useState, type ReactNode, useRef } from "react";

type Evento = {
    id: number;
  titulo: string;
  data: string;
  hora: string;
  descricao: string;
  
};
type NovoEvento = Omit<Evento, "id">;
export const EventosContext = createContext<{
  eventos: Evento[];
  adicionarEvento: (evento: NovoEvento) => void;
  editarEvento: (id: number, dados: NovoEvento) => void;
  eliminarEvento: (id: number) => void;
} | null>(null);
export function EventosProvider({ children }: { children: ReactNode }) {
  const [eventos, setEventos] = useState<Evento[]>([]);
const proximoId = useRef(1);
  function adicionarEvento(evento: NovoEvento) {

  const id = proximoId.current;
  proximoId.current += 1;

  setEventos((listaAtual) => [...listaAtual, { ...evento, id }]);
}
function eliminarEvento(id: number) {
  setEventos((listaAtual) =>
    listaAtual.filter((evento) => evento.id !== id)
  );
}
function editarEvento(id: number, dados: NovoEvento) {
  setEventos((listaAtual) =>
    listaAtual.map((evento) =>
      evento.id === id ? { ...dados, id } : evento
    )
  );
}
  return (
    <EventosContext.Provider value={{ eventos, adicionarEvento, eliminarEvento, editarEvento }}>
      {children}
    </EventosContext.Provider>
  );
}