import { ReadonlyURLSearchParams } from "next/navigation";

export const createSearchParams = (searchParams: ReadonlyURLSearchParams) => {
  const params: { [key: string]: string } = {};
  
  for (const [key, value] of searchParams.entries()) {
    params[key] = value;
  }
  return params;
};
