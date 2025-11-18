export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-linear-[180deg] from-[#EBF2FC] to-[#EEFBF9] transition-colors duration-300 dark:bg-linear-[180deg] dark:from-[#04091B] dark:to-[#091540] ">
      <div className="min-h-screen transition-colors duration-300  flex flex-col max-w-[min(95%,1170px)] w-full py-10 mx-auto space-y-16 ">
        {children}
      </div>
    </main>
  );
}
