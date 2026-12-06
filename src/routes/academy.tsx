import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/academy')({
  beforeLoad: () => {
    throw redirect({ to: '/businesses/$id', params: { id: 'academy' } });
  },
  component: () => <Outlet />,
});
