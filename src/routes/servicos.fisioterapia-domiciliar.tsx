import { createFileRoute } from "@tanstack/react-router";
import { MedicusPage, pageHead } from "@/components/medicus-page";
import careSrc from "@/assets/assistencia-domiciliar.jpg";

export const Route = createFileRoute("/servicos/fisioterapia-domiciliar")({
  head: () =>
    pageHead(
      "Fisioterapia em Domicílio e Hospitais",
      "Atendimento fisioterapêutico especializado para reabilitação motora e respiratória em casa ou em ambiente hospitalar.",
      "/servicos/fisioterapia-domiciliar",
    ),
  component: () => (
    <MedicusPage
      title="Fisioterapia em Domicílio e Hospitais"
      description="Atendimento fisioterapêutico especializado para reabilitação motora e respiratória em casa ou em ambiente hospitalar."
      image={careSrc}
      objectPosition="object-[55%_16%]"
      highlights={[
        "Reabilitação motora, neurológica e respiratória individualizada",
        "Atendimento tanto em domicílio quanto em acompanhamento hospitalar",
        "Planos terapêuticos focados em autonomia, recuperação e qualidade de vida",
      ]}
    />
  ),
});
