"use client"
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this article?")) {
      const res = await fetch(`/api/articles/${id}`, { method: 'DELETE' });
      if (res.ok) {
        router.refresh(); // This updates the list immediately
      }
    }
  };

  return (
    <button 
      onClick={handleDelete}
      className="p-2 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
    >
      <Trash2 size={18} />
    </button>
  );
}