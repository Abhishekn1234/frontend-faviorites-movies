import { useEffect, useState, useRef } from "react";
import { getFavorites, deleteFavorite } from "../api/favoritesApi";
import { Badge } from "./badge";
import { Button } from "./button";
import { Edit2, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { toast } from "react-toastify";

interface FavoritesTableProps {
  onEdit: (favorite: any) => void;
}

export default function FavoritesTable({ onEdit }: FavoritesTableProps) {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    loadFavorites();
  }, [offset]);

  const loadFavorites = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const data = await getFavorites(offset, 10);
      if (!data || !data.items) return;

      if (data.items.length < 10) setHasMore(false);

      setFavorites((prev) => {
        const combined = [...prev, ...data.items];
        const unique = combined.filter(
          (item, index, self) => index === self.findIndex((t) => t.id === item.id)
        );
        return unique;
      });
    } catch (error) {
      console.error("Failed to load favorites:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          setOffset((prev) => prev + 10);
        }
      },
      { threshold: 0.5 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasMore, isLoading]);

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      try {
        await deleteFavorite(id);
        setFavorites((prev) => prev.filter((f) => f.id !== id));
        toast.success("Deleted the favorite successfully");
      } catch (error) {
        console.error("Failed to delete favorite:", error);
        alert("Failed to delete the entry. Please try again.");
      }
    }
  };

  const toggleRowExpand = (id: number) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  
  const MobileCard = ({ fav }: { fav: any }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg truncate">{fav.title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge
              className={
                fav.type === "Movie"
                  ? "bg-green-100 text-green-700 hover:bg-green-200"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }
            >
              {fav.type}
            </Badge>
            <span className="text-sm text-gray-600">{fav.year || "-"}</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => toggleRowExpand(fav.id)}
          className="ml-2"
        >
          {expandedRow === fav.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Director:</span>
          <span className="text-gray-900">{fav.director || "-"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Budget:</span>
          <span className="text-gray-900">{fav.budget ? `${fav.budget} M/EP` : "-"}</span>
        </div>
      </div>

      {expandedRow === fav.id && (
        <div className="mt-3 pt-3 border-t border-gray-200 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Location:</span>
            <span className="text-gray-900">{fav.location || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Duration:</span>
            <span className="text-gray-900">{fav.duration || "-"}</span>
          </div>
        </div>
      )}

      <div className="flex justify-between mt-4 pt-3 border-t border-gray-200">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(fav)}
          className="flex items-center gap-1"
        >
          <Edit2 size={14} />
          Edit
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => handleDelete(fav.id)}
          className="flex items-center gap-1"
        >
          <Trash2 size={14} />
          Delete
        </Button>
      </div>
    </div>
  );

  return (
    <div className="w-full">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
       
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full min-w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Title
                </th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Type
                </th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Director
                </th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Budget
                </th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Location
                </th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Duration
                </th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Year
                </th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {favorites.map((fav) => (
                <tr key={fav.id} className="hover:bg-gray-50 transition duration-150">
                  <td className="px-4 lg:px-6 py-3 lg:py-4 max-w-[200px] truncate" title={fav.title}>
                    {fav.title}
                  </td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4">
                    <Badge
                      className={
                        fav.type === "Movie"
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                      }
                    >
                      {fav.type}
                    </Badge>
                  </td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4 max-w-[150px] truncate" title={fav.director}>
                    {fav.director || "-"}
                  </td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4">
                    {fav.budget ? `${fav.budget} M/EP` : "-"}
                  </td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4 max-w-[150px] truncate" title={fav.location}>
                    {fav.location || "-"}
                  </td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4">{fav.duration || "-"}</td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4">{fav.year || "-"}</td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(fav)}
                        className="flex items-center gap-1 justify-center"
                      >
                        <Edit2 size={14} />
                        <span className="hidden sm:inline">Edit</span>
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(fav.id)}
                        className="flex items-center gap-1 justify-center"
                      >
                        <Trash2 size={14} />
                        <span className="hidden sm:inline">Delete</span>
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      
        <div className="lg:hidden p-4">
          {favorites.map((fav) => (
            <MobileCard key={fav.id} fav={fav} />
          ))}
        </div>

        {favorites.length === 0 && !isLoading && (
          <div className="text-center py-10 text-gray-500">No favorites found.</div>
        )}

        {hasMore && (
          <div ref={loaderRef} className="py-6 flex justify-center items-center text-gray-500">
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Loading more...
              </>
            ) : (
              "Scroll to load more"
            )}
          </div>
        )}
      </div>
    </div>
  );
}