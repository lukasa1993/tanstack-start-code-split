import { createFileRoute, redirect } from "@tanstack/react-router";
import { commonSearchParams } from "#/lib/tableSearch";
import { listUsers, userSession } from "#/lib/auth-server";

export const Route = createFileRoute("/app/users")({
  component: Users,
  loaderDeps: ({ search }) => commonSearchParams(search),
  loader: async ({ deps }) => {
    const session = await userSession();
    if (!session) throw redirect({ to: "/app/auth" });

    return listUsers({ data: deps }).catch((e) => {
      console.error(e);
      return null;
    });
  },
});

function Users() {
  const loaderData = Route.useLoaderData();

  return (
    <div
      className="flex items-start justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-4 text-white"
      style={{
        backgroundImage:
          "radial-gradient(50% 50% at 5% 40%, #f4a460 0%, #8b4513 70%, #1a0f0a 100%)",
      }}
    >
      <div>
        <h2>Users</h2>
        {loaderData?.users?.map((u) => (
          <div key={u.id} className="grid grid-cols-3 gap-4 mt-4">
            <div>{u.name}</div>
            <div>{u.email}</div>
            <div>{u.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
