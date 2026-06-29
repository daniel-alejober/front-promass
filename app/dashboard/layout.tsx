import Wrapper from "@/components/containers/Wrapper";
import { ProviderProvider } from "@/context/ProviderProvider";
import Navbar from "@/features/dashboard/components/NavBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProviderProvider>
      <Wrapper>
        <div className="w-full flex flex-col">
          <Navbar />
          <main className="flex-1 px-6 py-6">{children}</main>
        </div>
      </Wrapper>
    </ProviderProvider>
  );
}
