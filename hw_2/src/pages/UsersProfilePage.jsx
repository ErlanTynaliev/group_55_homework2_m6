import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function UsersProfilePage() {
  const { id } = useParams();
  const { users, loading, error } = useSelector((state) => state.users);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  const user = users.find((u) => u.id === Number(id));
  if (!user) return <p>Пользователь не найден</p>;

  return (
    <div className="users-profile">
      <img src={`https://i.pravatar.cc/150?u=${user.id}`} alt={user.name} />
      <h2>{user.name}</h2>
      <p>{user.username}</p>
      <p>{user.email}</p>
      <p>{user.phone}</p>
    </div>
  );
}

export default UsersProfilePage;
