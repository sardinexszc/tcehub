import { guides } from '@/lib/mock-data';
import { AdminDataTable } from '@/components/admin-data-table';
export const metadata = { title: 'Manage guides' };
export default function Page() {
  return (
    <AdminDataTable
      title="Guides"
      rows={guides.map((i) => ({
        id: i.id,
        name: i.title,
        detail: `${i.generation} · ${i.category}`,
        status: 'Demo',
      }))}
    />
  );
}
