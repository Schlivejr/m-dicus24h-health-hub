import { createFileRoute } from "@tanstack/react-router";
import { MedicusPage, pageHead } from "@/components/medicus-page";
import clinicaMedicaSrc from "@/assets/clinica-medica.jpg";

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
      image={clinicaMedicaSrc}
      objectPosition="object-[45%_22%]"
      highlights={[
        "Consultas médicas para avaliação, diagnóstico e acompanhamento contínuo",
        "Atendimento humanizado com foco em prevenção e promoção da saúde",
        "Encaminhamento ágil para exames e especialidades quando necessário",
      ]}
    />
  ),
});
