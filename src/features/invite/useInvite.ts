import { useQuery } from "@tanstack/react-query";
import { getInvite } from "@/api/generated/invites/invites";
import { toApiProblem } from "@/lib/apiError";
import { queryKeys } from "@/lib/queryKeys";

/** The invite preview. A 404 is an answer ("unknown code"), not a failure worth retrying. */
export function useInvite(code: string) {
  const query = useQuery({
    queryKey: queryKeys.invite(code),
    queryFn: () => getInvite(code),
    retry: (count, error) => toApiProblem(error).status !== 404 && count < 1,
  });
  const unknown = query.isError && toApiProblem(query.error).status === 404;
  return { query, invite: query.data, unknown };
}
