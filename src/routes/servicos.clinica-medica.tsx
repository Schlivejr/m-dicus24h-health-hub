import { createFileRoute } from "@tanstack/react-router";
import { MedicusPage, pageHead } from "@/components/medicus-page";
import examsSrc from "@/assets/exames-domicilio.jpg";

export const Route = createFileRoute("/servicos/clinica-medica")({
  head: () =>
    pageHead(
      "Clínica Médica",
      "Consultas médicas, avaliação clínica completa e acompanhamento contínuo para prevenção e tratamento com equipe qualificada.",
      "/servicos/clinica-medica",
    ),
  component: () => (
    <MedicusPage
      title="Clínica Médica"
      description="Consultas médicas, avaliação clínica completa e acompanhamento contínuo para prevenção e tratamento com equipe qualificada."
      image={examsSrc}
      objectPosition="object-[50%_20%]"
      highlights={[
        "Consultas médicas para avaliação, diagnóstico e acompanhamento contínuo",
        "Atendimento humanizado com foco em prevenção e promoção da saúde",
        "Encaminhamento ágil para exames e especialidades quando necessário",
      ]}
    />
  ),
});
