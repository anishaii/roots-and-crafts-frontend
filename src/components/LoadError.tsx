// Shown instead of a page when the backend does not answer: <LoadError>This craft</LoadError>
export default function LoadError({ children }: { children: string }) {
  return (
    <p role="alert" className="page-width py-24 text-center text-muted-foreground">
      {children} can&apos;t be shown right now. Please refresh the page in a moment.
    </p>
  );
}
