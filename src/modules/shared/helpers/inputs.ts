



export const onlyDigits = (value: string) => value.replace(/\D/g, "");


export const onlyLettersAndSpaces = (value: string) =>
  value.replace(/[^\p{L}\s]/gu, "").replace(/\s+/g, " ");;