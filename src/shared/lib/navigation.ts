import { useBlocker } from 'react-router-dom';

export function useNavigationGuard(isDirty: boolean) {
  const blocker = useBlocker(isDirty);
  return blocker;
}
