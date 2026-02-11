import { useNavigate } from "react-router-dom";

function UserCard({ user }) {
  const navigate = useNavigate();

  return (
    <div className="user-card" onClick={() => navigate(`/users/${user.id}`)}>
      <img src={`https://i.pravatar.cc/150?u=${user.id}`} />
      <h3>{user.name}</h3>
      <p>{user.username}</p>
    </div>
  );
}

export default UserCard;
