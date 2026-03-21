export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>)
{
  return (
    <>
        <nav className="bg-gray-800 flex justify-center p-4">test header</nav>
        {children}
        <footer className="bg-gray-800 flex justify-center p-4">test Footer</footer>
    </>
  );
}