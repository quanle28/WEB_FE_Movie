import React, { useState } from 'react';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { UserTable } from '../components/admin/UserTable';
import { UserFormModal } from '../components/admin/UserFormModal';
import { MOCK_ALL_USERS, User } from '../data/mockData';
import {useDeleteUser, UserDTO, useUsers} from "../hooks/useUsers.ts";

export const UsersPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState<Partial<UserDTO>>({});

    const { data: users = [], isLoading, isError } = useUsers(searchTerm);
    const deleteMutation = useDeleteUser();

    const handleDelete = (id: number | string) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
            deleteMutation.mutate(Number(id));
        }
    };

    // const handleAddNew = () => {
    //     setCurrentUser({});
    //     setIsModalOpen(true);
    // };

    // const handleEdit = (users: User) => {
    //     setCurrentUser({});
    //     setIsModalOpen(true);
    // };

    // const handleSave = (userData: Partial<User>) => {
    //     // if (userData.id) {
    //     //     setUsers(prev => prev.map(u => (u.id === userData.id ? { ...u, ...userData } as User : u)));
    //     // } else {
    //     //     const newUser = { ...userData, id: Date.now() } as User;
    //     //     setUsers(prev => [newUser, ...prev]);
    //     }
    //     setIsModalOpen(false);
    // };

    // const filteredUsers = users.filter(u =>
    //     u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //     u.email.toLowerCase().includes(searchTerm.toLowerCase())
    // );

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <main className="admin-content">
                <header className="admin-header">
                    <h1>Quản lý người dùng</h1>
                    {/*<button className="btn-add-new" onClick={handleAddNew}>*/}
                    {/*    <i className="fa-solid fa-user-plus"></i> Thêm mới*/}
                    {/*</button>*/}
                </header>

                <div className="admin-toolbar">
                    <div className="search-box">
                        <i className="fa-solid fa-search"></i>
                        <input
                            type="text"
                            placeholder="Tìm tên, email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="stats">
                        {isLoading ? 'Đang tải...' : <>Tổng: <strong>{users.length}</strong> thành viên</>}
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-5 text-center">Đang tải dữ liệu...</div>
                ) : isError ? (
                    <div className="p-5 text-center text-red-500">Lỗi không tải được dữ liệu!</div>
                ) : (
                    <UserTable
                        users={users} // Truyền dữ liệu thật từ API
                        // onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
            </main>

            {/*<UserFormModal*/}
            {/*    isOpen={isModalOpen}*/}
            {/*    initialData={currentUser}*/}
            {/*    onClose={() => setIsModalOpen(false)}*/}
            {/*    onSave={handleSave}*/}
            {/*/>*/}
        </div>
    );
};
