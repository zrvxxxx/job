import { useMutation } from "@tanstack/react-query"

import responseAPI from "@/entities/response/api/responseAPI";
import tokenStorage from "@/shared/lib/tokenStorage";

const useCreateResponse = (vacancyId: string) => {
  const mutation = useMutation({
    mutationFn: async () => {
      const token = tokenStorage.get()
      
      const response = await responseAPI.create(vacancyId, token);
      if (!response.success) {
        throw new Error();
      }

      return response;
    }
  })

  const onClick = async () => {
    mutation.mutateAsync()
  }

  return {
    onClick
  }
}

export default useCreateResponse