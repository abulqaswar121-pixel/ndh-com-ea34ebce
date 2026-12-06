import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/agency')({
  beforeLoad: () => {
    throw redirect({ to: '/businesses/$id', params: { id: 'agency' } });
  },
  component: () => <Outlet />,
});
