import { DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { useSearchParams } from "react-router";
import { useRecyclers } from "../hooks/use-recyclers";

const genderLabel: Record<number, string> = {
  0: "Desconocido",
  1: "Masculino",
  2: "Femenino",
};


export const ViewRecyclerForm = () => {

  const [searchParams] = useSearchParams();
  const recyclerId = searchParams.get('view');
  const { searchRecyclerQuery } = useRecyclers({id:recyclerId ?? ""});

  const recycler = searchRecyclerQuery.data;

  if (!recycler) 
    return <p>Reciclador no encontrado</p>;

  return (
    <>
      <DialogHeader>
        <DialogTitle>Ver reciclador</DialogTitle>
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
