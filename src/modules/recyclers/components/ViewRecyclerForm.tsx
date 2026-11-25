import { DialogDescription, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import type { RecyclerResponse } from "../types/recyclersResponse";

const genderLabel: Record<number, string> = {
  0: "Desconocido",
  1: "Masculino",
  2: "Femenino",
};

interface Props {
  recycler?: RecyclerResponse;
}

export const ViewRecyclerForm = ({ recycler }: Props) => {
  if (!recycler) {
    return <p className="text-sm font-base">Reciclador no encontrado.</p>;
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Ver reciclador</DialogTitle>
        <DialogDescription>Detalle del reciclador seleccionado.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-3 text-sm">
        <div>
          <p className="font-heading">CI</p>
          <p>{recycler.ci || "-"}</p>
        </div>
        <div>
          <p className="font-heading">Nombre</p>
          <p>{recycler.name}</p>
        </div>
        <div>
          <p className="font-heading">Alias</p>
          <p>{recycler.alias || "-"}</p>
        </div>
        <div>
          <p className="font-heading">Género</p>
          <p>{genderLabel[recycler.gender] || "Desconocido"}</p>
        </div>
      </div>
    </>
  );
};
