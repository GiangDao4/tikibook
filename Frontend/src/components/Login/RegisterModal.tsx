import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { AppContext } from '../../context/Appcontext';
import { createUser as registerService } from '../../services/authService';

type RegisterModalProps = {
    onClose: () => void;
    onSuccess: () => void;
};

const registerSchema = z
    .object({
        email: z.string().email('Email không hợp lệ'),
        password: z.string().min(6, 'Password ít nhất 6 ký tự'),
        confirmPassword: z.string(),
        fullName: z.string().min(1, 'Họ tên bắt buộc'),
        phone: z.string().min(10, 'Số điện thoại không hợp lệ'),
        address: z.string().min(1, 'Địa chỉ bắt buộc'),
        gender: z.enum(['male', 'female'], 'Chọn giới tính'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ['confirmPassword'],
        message: 'Password không khớp',
    });

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterModal({ onClose, onSuccess }: RegisterModalProps) {
    const { setUser, messageApi } = useContext(AppContext);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        setLoading(true);
        try {
            const res = await registerService({
                email: data.email,
                password: data.password,
                fullName: data.fullName,
                phone: data.phone,
                address: data.address,
                gender: data.gender,
            });

            localStorage.setItem('user', JSON.stringify(res));
            setUser(res);
            messageApi.open({ type: 'success', content: 'Đăng ký thành công!' });

            onClose();
            onSuccess(); // Gọi để mở lại login modal

        } catch (err) {
            console.error(err);
            messageApi.open({ type: 'error', content: 'Đăng ký thất bại!' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl w-full max-w-3xl p-10 shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between mb-6">
                    <button onClick={onClose} className="text-gray-500 text-2xl hover:text-gray-700 transition">&larr;</button>
                    <h2 className="text-3xl font-bold text-gray-900">Đăng ký</h2>
                    <div style={{ width: 36 }} /> {/* Để cân bằng nút đóng bên trái */}
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Full Name */}
                    <div>
                        <input
                            {...register('fullName')}
                            placeholder="Họ và tên"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                        />
                        {errors.fullName && <p className="mt-1 text-red-600 text-sm">{errors.fullName.message}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <input
                            type="email"
                            {...register('email')}
                            placeholder="Email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                        />
                        {errors.email && <p className="mt-1 text-red-600 text-sm">{errors.email.message}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                        <input
                            type="tel"
                            {...register('phone')}
                            placeholder="Số điện thoại"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                        />
                        {errors.phone && <p className="mt-1 text-red-600 text-sm">{errors.phone.message}</p>}
                    </div>

                    {/* Address */}
                    <div>
                        <input
                            {...register('address')}
                            placeholder="Địa chỉ"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                        />
                        {errors.address && <p className="mt-1 text-red-600 text-sm">{errors.address.message}</p>}
                    </div>

                    {/* Gender */}
                    <div>
                        <select
                            {...register('gender')}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                        >
                            <option value="">Chọn giới tính</option>
                            <option value="male">Nam</option>
                            <option value="female">Nữ</option>
                        </select>
                        {errors.gender && <p className="mt-1 text-red-600 text-sm">{errors.gender.message}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <input
                            type="password"
                            {...register('password')}
                            placeholder="Mật khẩu"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                        />
                        {errors.password && <p className="mt-1 text-red-600 text-sm">{errors.password.message}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <input
                            type="password"
                            {...register('confirmPassword')}
                            placeholder="Xác nhận mật khẩu"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                        />
                        {errors.confirmPassword && (
                            <p className="mt-1 text-red-600 text-sm">{errors.confirmPassword.message}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 disabled:bg-gray-400 transition"
                    >
                        {loading ? 'Đang xử lý...' : 'Đăng ký'}
                    </button>
                </form>
            </div>
        </div>

    );
}
