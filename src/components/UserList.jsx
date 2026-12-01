import { useEffect, useState } from "react";
import { deleteUser, getUsers } from "../services/userService";
import UserForm from "./UserForm";

function UserList({ onUserCountChange, onNewUser, onDeleteUser, showForm, setShowForm }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    const handleDelete = async (id) => {
        if (!window.confirm("Yakin ingin menghapus user ini?")) return;

        try {
            await deleteUser(id);
            setUsers((prevUsers) => prevUsers.filter((user) =>user.id !== id));
            onDeleteUser();

            alert("User berhasil dihapus!");
        } catch (error) {
            console.log("ERROR DELETE:", error);
            console.log("STATUS:", error.response?.status);
            console.log("MESSAGE:", error.message);

            alert("Gagal menghapus user! Cek Console.");
        }
    }

    useEffect(() => {
        getUsers()
            .then((response) => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Gagal mengambil data pengguna");
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        onUserCountChange(users.length);
    }, [users, onUserCountChange]);

    if (loading) {
        return <p>Loading data pengguna...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <section className="user">
            <div className="user-header">
                <h2>All Users</h2>
                <button className="add-user" onClick={() => setShowForm(true)}> + Add User </button>
            </div>

            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button className="close-modal" onClick={() => setShowForm(false)}>X</button>

                        <UserForm 
                        selectedUser={selectedUser} onClose={() => { setShowForm(false); setSelectedUser(null); 
                        }}
                        onUserAdded={(newUser) => {
                            const userWithUniqueId = {
                                ...newUser, id: Date.now(),
                            };
                            setUsers((prevUsers) => [userWithUniqueId, ...prevUsers]);
                            onNewUser();
                        }}
                        onUserUpdated={(updateUser) => {
                            setUsers((prevUsers) =>
                            prevUsers.map((user) => user.id === updateUser.id ? updateUser : user));
                        }}
                             />
                    </div>
                </div>
            )}

            <table className="user-table">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Company</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user, index) => (
                        <tr key={user.id}>
                            <td>{index + 1}.</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{user.company.name}</td>
                            <td className="btn">
                                <button className="btn-btn edit" onClick={() => {
                                    setSelectedUser(user);
                                    setShowForm(true);
                                }}>
                                    Edit
                                </button>

                                <button className="btn-btn hapus" onClick={() => handleDelete(user.id)}>
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </section>
    );
}

export default UserList;