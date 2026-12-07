import { createFileRoute } from "@tanstack/react-router";
import { MedicusPage, pageHead } from "@/components/medicus-page";
import careSrc from "@/assets/assistencia-domiciliar.jpg";

export const Route = createFileRoute("/servicos/cuidadores-de-pacientes")({
  head: () =>
    pageHead(
      "Cuidadores de Pacientes",
      "Acompanhamento dedicado para idosos e pacientes em recuperação, com suporte nas rotinas diárias, segurança e acolhimento.",
      "/servicos/cuidadores-de-pacientes",
    ),
  component: () => (
    <MedicusPage
      title="Cuidadores de Pacientes"
      description="Acompanhamento dedicado para idosos e pacientes em recuperação, com suporte nas rotinas diárias, segurança e acolhimento."
      image={careSrc}
      objectPosition="object-[55%_16%]"
      highlights={[
        "Apoio contínuo em higiene, alimentação, mobilidade e rotina diária",
        "Acompanhamento atento em domicílio ou durante internações hospitalares",
        "Profissionais treinados para oferecer conforto, respeito e tranquilidade à família",
      ]}
    />
  ),
});
