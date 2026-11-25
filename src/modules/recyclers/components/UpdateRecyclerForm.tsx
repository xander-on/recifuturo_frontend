import { useState } from "react";
import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shadcn/components/ui/select";
import { useUpdateRecycler } from "../hooks/useUpdateRecycler";
import type { RecyclerResponse } from "../types/recyclersResponse";

interface Props {
  recycler?: RecyclerResponse;
  onClose: () => void;
}

interface FormState {
  ci: string;
  name: string;
  alias: string;
  gender: string;
}

const toForm = (recycler: RecyclerResponse): FormState => ({
  ci: recycler.ci ?? "",
  name: recycler.name,
  alias: recycler.alias ?? "",
  gender: String(recycler.gender),
});

const genderItems = [
  { value: "0", label: "Desconocido" },
  { value: "1", label: "Masculino" },
  { value: "2", label: "Femenino" },
];

export const UpdateRecyclerForm = ({ recycler, onClose }: Props) => {
  const updateRecycler = useUpdateRecycler();
  const [form, setForm] = useState<FormState>(() =>
    recycler ? toForm(recycler) : { ci: "", name: "", alias: "", gender: "0" },
  );

  if (!recycler) {
    return <p className="text-sm font-base">Reciclador no encontrado.</p>;
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateRecycler.mutate(
      {
        id: recycler.id,
        payload: {
          ci: form.ci.trim() || null,
          name: form.name.trim(),
          alias: form.alias.trim() || null,
          gender: Number(form.gender),
        },
      },
      { onSuccess: onClose },
    );
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Editar reciclador</DialogTitle>
        <DialogDescription>Actualiza la información del reciclador.</DialogDescription>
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
          <DialogClose render={<Button type="button" variant="neutral" />}>Cancelar</DialogClose>
          <Button type="submit" disabled={updateRecycler.isPending || !form.name.trim()}>
            {updateRecycler.isPending ? "Guardando..." : "Guardar"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
