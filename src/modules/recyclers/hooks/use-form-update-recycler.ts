import { useSearchParams } from "react-router";
import { useRecyclers } from "./use-recyclers";
import { useEffect, useState, type FormEvent } from "react";
import type { Recycler } from "../types/recycler.interface";
import type { UpdateRecyclerRequest } from "../actions/update-recycler.action";
import { toast } from "@/libraries/shadcn/components/ui";

interface FormState {
  ci     : string;
  name   : string;
  alias  : string;
  gender : string;
}


export const useFormUpdateRecycler = () => {

  const initForm:FormState = { 
    ci     : "", 
    name   : "", 
    alias  : "", 
    gender : "0" 
  }

  const genderItems = [
    { value: "0", label: "Desconocido" },
    { value: "1", label: "Masculino" },
    { value: "2", label: "Femenino" },
  ];

  const [ searchParams, setSearchParams ] = useSearchParams();
  const recyclerId = searchParams.get("edit");
  const { searchRecyclerQuery, updateRecyclerMutation } = useRecyclers({id: recyclerId ?? "",});
  const recycler = searchRecyclerQuery.data ?? null;

  const [form, setForm] = useState<FormState>(initForm);

  const setDataRecycler = (recycler:Recycler) => {
    const toUpdate = {
      ci     : recycler.ci ?? "",
      name   : recycler.name,
      alias  : recycler.alias ?? "",
      gender : String(recycler.gender),
    };

    setForm(toUpdate);
  }


  const buildPayload = (): UpdateRecyclerRequest | null => {
    if (!recycler) return null;

    const payload: UpdateRecyclerRequest = { id: recycler.id };

    const ci     = form.ci.trim() || null;
    const name   = form.name.trim();
    const alias  = form.alias.trim() || null;
    const gender = Number(form.gender);

    if (ci !== (recycler.ci || null))       payload.ci = ci;
    if (name !== recycler.name)             payload.name = name;
    if (alias !== (recycler.alias || null)) payload.alias = alias;
    if (gender !== recycler.gender)         payload.gender = gender;

    return Object.keys(payload).length > 1 
      ? payload 
      : null;
  };


  useEffect(() => {
    if(recycler) setDataRecycler(recycler);
  }, [recycler]);


  const onSubmit = (e:FormEvent) => {
    e.preventDefault();

    const payload = buildPayload();
    if (!payload) return;

    updateRecyclerMutation.mutate(payload,
      {
        onSuccess: () => {
          toast.add({ title: "Reciclador actualizado", type: "success" });
          searchRecyclerQuery.refetch();
          onClose();
        },
      }
    );
  };

  const onClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("edit");
    setSearchParams(params);
  };


  const mutationIsPending = updateRecyclerMutation.isPending;

  const canSubmit = !mutationIsPending
    && Boolean(form.name.trim())
    && buildPayload() !== null;

  return {
    recycler, 
    form,
    setForm,
    onSubmit,
    genderItems,

    canSubmit,

    mutationIsPending
  }

}