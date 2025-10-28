import { useState } from "react";
import FavoriteFormModal from "../components/FavoriteFormModal";
import FavoritesTable from "../components/FavioriteTable";
import { createFavorite, updateFavorite } from "../api/favoritesApi";
import { toast } from "react-toastify";

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [refreshKey, setRefreshKey] = useState(0); 

 
  const handleAdd = () => {
    setEditData(null);
    setShowForm(true);
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editData) {
        await updateFavorite(editData.id, data);
        toast.success("Movie updated successfully");
      } else {
        await createFavorite(data);
        toast.success("movie addedd successfully");
      }
      setShowForm(false);
      setEditData(null);
      setRefreshKey((prev) => prev + 1); 
    } catch (error) {
      console.error("Error saving favorite:", error);
      toast.error("error adding movies");
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Favorite Movies & TV Shows</h1>
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
        >
          + Add New
        </button>
      </div>

      
      <FavoriteFormModal
        show={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmit}
        initialData={editData}
      />

     
      <FavoritesTable
        key={refreshKey} 
        onEdit={(fav) => {
          setEditData(fav);
          setShowForm(true);
        }}
      />
    </div>
  );
}
