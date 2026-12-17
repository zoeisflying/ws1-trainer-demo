import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-12">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          ITSC Event Hub · Mini-Project
        </p>
        <h1 className="text-3xl font-bold tracking-tight">
          Quản lý sự kiện CLB ITSC
        </h1>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/api/health">Kiểm tra API Health</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/events">Danh sách sự kiện</Link>
        </Button>
      </div>
    </main>
  );
}
