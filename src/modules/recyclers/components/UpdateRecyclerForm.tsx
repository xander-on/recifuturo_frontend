import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shadcn/components/ui/select";
import { useFormUpdateRecycler } from "../hooks/use-form-update-recycler";


export const UpdateRecyclerForm = () => {

  const { 
    recycler, genderItems,
    form, setForm, 
    onSubmit,

    mutationIsPending
  } = useFormUpdateRecycler();

  if (!recycler) 
    return <p className="text-sm font-base">
      Reciclador no encontrado.
    </p>;
  
  return (
    <>
      <DialogHeader>
        <DialogTitle>Editar reciclador</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="recycler-ci">CI</Label>
          <Input
            id="recycler-ci"
            value={form.ci}
            onChange={(e) => setForm((s) => ({ ...s, ci: e.target.value }))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="recycler-name">Nombre</Label>
          <Input
            id="recycler-name"
            value={form.name}
            onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="recycler-alias">Alias</Label>
          <Input
            id="recycler-alias"
            value={form.alias}
            onChange={(e) => setForm((s) => ({ ...s, alias: e.target.value }))}
          />
        </div>
        <div className="grid gap-2">
          <Label>Género</Label>
          <Select
            items={genderItems}
            value={form.gender}
            onValueChange={(value) => {
              if (value) setForm((s) => ({ ...s, gender: value }));
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">Desconocido</SelectItem>
              <SelectItem value="1">Masculino</SelectItem>
              <SelectItem value="2">Femenino</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <DialogClose render={
            <Button 
              type="button" 
              variant="neutral" 
            />
          }>Cancelar</DialogClose>

          <Button 
            type="submit" 
            disabled={mutationIsPending || !form.name.trim()}
          >
            {
              mutationIsPending 
                ? "Guardando..." 
                : "Guardar"
              }
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
