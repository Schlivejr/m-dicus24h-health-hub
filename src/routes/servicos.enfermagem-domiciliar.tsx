import { createFileRoute } from "@tanstack/react-router";
import { MedicusPage, pageHead } from "@/components/medicus-page";
import enfermagemDomiciliarSrc from "@/assets/enfermagem-domiciliar.jpg";

export const Route = createFileRoute("/servicos/enfermagem-domiciliar")({
  head: () =>
    pageHead(
      "Enfermagem Domiciliar",
      "Procedimentos e cuidados técnicos de enfermagem no conforto do lar, seguindo protocolos clínicos de segurança.",
      "/servicos/enfermagem-domiciliar",
    ),
  component: () => (
    <MedicusPage
      title="Enfermagem Domiciliar"
      description="Procedimentos e cuidados técnicos de enfermagem no conforto do lar, seguindo protocolos clínicos de segurança."
      image={enfermagemDomiciliarSrc}
      objectPosition="object-[52%_35%]"
      highlights={[
        "Administração de medicamentos, curativos e monitoramento de sinais vitais",
        "Assistência técnica de enfermagem para pós-operatório e cuidados contínuos",
        "Atendimento personalizado com rigor clínico no ambiente domiciliar",
      ]}
    />
  ),
});
