import { PageTransition } from '@/components/motion/page-transition';
/** Re-mounts on every navigation, so each page enters with a short fade. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
