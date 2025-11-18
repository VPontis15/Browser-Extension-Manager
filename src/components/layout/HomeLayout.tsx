export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,_#ebf2fc_0%,_#eefbf9_100%)]">
      <div className="min-h-screen  flex flex-col max-w-[min(95%,1170px)] py-10 mx-auto ">
        {children}
      </div>
    </main>
  );
}
