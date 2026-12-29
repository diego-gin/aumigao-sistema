export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>Instituto Aumigão</header>

      {children}

      <footer>Instituto Aumigão</footer>
    </>
  );
}