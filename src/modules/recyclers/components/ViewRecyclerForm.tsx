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
        <p><span className="font-heading">CI:</span> {recycler.ci || "-"}</p>
        <p><span className="font-heading">Nombre:</span> {recycler.name}</p>
        <p><span className="font-heading">Alias:</span> {recycler.alias || "-"}</p>
        <p><span className="font-heading">Género:</span> {genderLabel[recycler.gender] || "Desconocido"}</p>
      </div>
    </>
  );
};
