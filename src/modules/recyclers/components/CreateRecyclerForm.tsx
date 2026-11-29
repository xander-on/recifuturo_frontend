import { useState } from "react";
import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shadcn/components/ui/select";
import { useRecyclers } from "../hooks/use-recyclers";
import { onlyDigits, onlyLettersAndSpaces } from "@/modules/shared/helpers/inputs";


interface FormState {
  ci: string;
  name: string;
  alias: string;
  gender: string;
}

const initialForm: FormState = { 
  ci     : "", 
  name   : "", 
  alias  : "", 
  gender : "0" 
};

const genderItems = [
  { value: "0", label: "Desconocido" },
  { value: "1", label: "Masculino" },
  { value: "2", label: "Femenino" },
];

export const CreateRecyclerForm = () => {
  const {createRecyclerMutation} = useRecyclers();
  const [form, setForm] = useState<FormState>(initialForm);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createRecyclerMutation.mutate(
      {
        ci     : form.ci.trim() || null,
        name   : form.name.trim(),
        alias  : form.alias.trim() || null,
        gender : Number(form.gender),
      },
    );
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Crear reciclador</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="create-recycler-ci">CI</Label>
          <Input
            id="create-recycler-ci"
            value={form.ci}
            onChange={(e) => setForm((s) => ({ ...s, ci: onlyDigits(e.target.value) }))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="create-recycler-name">Nombre</Label>
          <Input
            id="create-recycler-name"
            value={form.name}
            onChange={(e) => setForm((s) => ({ ...s, name: onlyLettersAndSpaces(e.target.value.toLocaleUpperCase()) }))}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="create-recycler-alias">Alias</Label>
          <Input
            id="create-recycler-alias"
            value={form.alias}
            onChange={(e) => setForm((s) => ({ ...s, alias: onlyLettersAndSpaces(e.target.value.toLocaleUpperCase()) }))}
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
              variant="neutral" />
          }>Cancelar</DialogClose>

          <Button 
            type="submit" 
            disabled={createRecyclerMutation.isPending || (!form.name.trim())}
          >
            {
              createRecyclerMutation.isPending 
                ? "Creando..." 
                : "Crear"
            }
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
