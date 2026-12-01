import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import userSchema from "../schemas/userSchema";
import { addUser, updateUser } from "../services/userService";

function UserForm({ onClose, onUserAdded, onUserUpdated, selectedUser }) {
    const {register, reset, handleSubmit, formState: { errors }} = useForm({
        resolver: zodResolver(userSchema),
        defaultValues: {
            name: selectedUser?.name || "",
            email: selectedUser?.email || "",
            phone: selectedUser?.phone || "",
            company: selectedUser?.company?.name || "",
        }
    });

    useEffect(() => {
    reset({
        name: selectedUser?.name || "",
        email: selectedUser?.email || "",
        phone: selectedUser?.phone || "",
        company: selectedUser?.company?.name || "",
    });
}, [selectedUser, reset]);

    const onSubmit = async (data) => {
        try {
            const userData = {
                name: data.name,
                email: data.email,
                phone: data.phone,
                company: {
                    name: data.company,
                }
            };

            if (selectedUser) {
                await updateUser(selectedUser.id, userData);

                onUserUpdated({
                    ...selectedUser, ...userData
                });
                alert ("User berhasil diperbarui");
            } else {
                const response = await addUser(userData);
                onUserAdded(response.data)
                alert("User berhasil ditambahkan!");

            }
            reset();
            onClose();

        } catch (error) {
            console.log("Gagal menambahkan user: ", error);
            alert("Gagal menyimpan data")
        }
    };

    return(
        <form className="user-form" onSubmit={handleSubmit(onSubmit)}>
            <h2 className="form-judul">
                {selectedUser ? "EditUser" : "Add User"}
            </h2>

            <label>Nama</label>
            <input type="text" {...register("name")} placeholder="Masukkan Nama Lengkap" />
            <p className="form-error">* {errors.name?.message}</p>

            <label>Email</label>
            <input type="text" {...register("email")} placeholder="Masukkan Email Anda" />
            <p className="form-error">* {errors.email?.message}</p>

            <label>Nomor Telepon</label>
            <input type="text" {...register("phone")} placeholder="Masukkan Nomor Telepon" />
            <p className="form-error">* {errors.phone?.message}</p>

            <label>Perusahaan</label>
            <input type="text" {...register("company")} placeholder="Masukkan Nama Perusahaan" />
            <p className="form-error">* {errors.company?.message}</p>

            <button className="btn-form" type="submit">Simpan</button>
        </form>
    );
}

export default UserForm;