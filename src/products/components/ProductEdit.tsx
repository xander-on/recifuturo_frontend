
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useSearchParams } from "react-router";
import { useGetProductsFiltered } from "../hooks/useGetProductsFiltered";


export const ProductEdit = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("edit");
  const isOpen = Boolean(productId);
  const closeDrawer = () => setSearchParams({});


  const { data: products} = useGetProductsFiltered({ id: productId ?? undefined  });
  const product = products?.[0];


  return (
    
    <Drawer 
      open={isOpen} 
      onOpenChange={(open) => !open && closeDrawer()}
    >
      <DrawerContent>
        <div className="w-lg mx-auto">
          <DrawerHeader>
            <DrawerTitle>{product?.name}</DrawerTitle>
            <DrawerDescription>This action cannot be undone.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}



