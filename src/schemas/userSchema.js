import { z } from "zod";

const userSchema = z.object({
    name: z.string().min(3, "Nama minimal 3 karakter"),
    email: z.email("Email tidak valid"),
    phone: z.string().min(5, "Nomor telepon wajib diisi"),
    company: z.string().min(2, "Nama perusahaan wajib diisi"),
});

export default userSchema;