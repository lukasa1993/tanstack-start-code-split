import { createServerFn } from "@tanstack/react-start";
import type { CommonServerParams } from "./tableSearch";
import { getRequest } from "@tanstack/react-start/server";
import { auth } from "./auth";

export const userSession = createServerFn().handler(async () => {
  const request = getRequest();
  try {
    return await auth.api.getSession({ headers: request.headers });
  } catch {
    return null;
  }
});

export const listUsers = createServerFn()
  .inputValidator((data: CommonServerParams) => data)
  .handler(async ({ data }) => {
    const request = getRequest();

    return await auth.api.listUsers({
      query: {
        limit: data.limit,
        offset: data.offset,
        ...(data.q ? { searchValue: data.q } : {}),
        ...(data.sort ? { sortBy: data.sort.field, sortDirection: data.sort.direction } : {}),
      },
      headers: request.headers,
    });
  });
