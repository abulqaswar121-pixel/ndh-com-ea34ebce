import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/work')({
  beforeLoad: () => {
    throw redirect({ to: '/businesses/$id', params: { id: 'agency' } });
  },
  component: () => <Outlet />,
});
