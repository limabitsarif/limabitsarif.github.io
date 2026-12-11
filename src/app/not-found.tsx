import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

/** Halaman 404 — tetap memberi jalan keluar, bukan jalan buntu. */
export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="lb-display lb-text-gradient">404</p>
      <h1 className="lb-h2 mt-6">This page has moved on</h1>
      <p className="mt-4 max-w-md text-muted">
        The page you were looking for is not here. The links below cover everything on the site.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Back to home</Button>
        <Button href="/services/" variant="ghost">
          Browse services
        </Button>
      </div>
    </Container>
  );
}
