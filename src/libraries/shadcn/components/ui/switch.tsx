import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import * as React from "react"

import { cn } from "@shadcn/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-border bg-secondary-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-checked:bg-main",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full border-2 border-border bg-white ring-0 transition-transform data-checked:translate-x-5 data-unchecked:translate-x-1",
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
