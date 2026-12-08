import React from 'react';
import {UserDTO} from "../../hooks/useUsers.ts";

type Props = {
    users: UserDTO[];
    // onEdit: (user: User) => void;
    onDelete: (id: number | string) => void;
};

export const UserTable: React.FC<Props> = ({ users, onDelete }) => {
    return (
        <div className="table-container">
            <table className="admin-table">
                <thead>
                <tr>
                    <th width="60">Avatar</th>
                    <th>Họ tên</th>
                    <th>Email</th>
                    <th>Vai trò</th>
                    <th>Trạng thái</th>
                    <th>Ngày sinh</th>
                    <th width="80">Hành động</th>
                </tr>
                </thead>
                <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td>
                            <img src={user.avatarUrl} alt="" className="table-thumb round" /> {/* Class round để bo tròn avatar */}
                        </td>
                        <td>
                            <div className="table-title">
                                {user.fullName}
                                 <i className="fa-solid fa-crown" style={{color: '#facc15', marginLeft: 6, fontSize: 12}}></i>
                                {/*{user.isVip && <i className="fa-solid fa-crown" style={{color: '#facc15', marginLeft: 6, fontSize: 12}}></i>}*/}
                            </div>
                        </td>
                        <td style={{color: '#9ca3af'}}>{user.email}</td>
                        <td>
                                <span className={`badge-role ${user.role}`}>
                                    {user.role === 'admin' ? 'Quản trị' : 'Thành viên'}
                                </span>
                        </td>
                        <td>
                                <span className={`badge-status ${user.isActive ? 'active' : 'banned'}`}>
                                    {user.isActive ? 'Hoạt động' : 'Đã khóa'}
                                </span>
                        </td>
                        <td>{Array.isArray(user.dateOfBirth) ? `${user.dateOfBirth[2]}/${user.dateOfBirth[1]}/${user.dateOfBirth[0]}` : user.dateOfBirth}</td>
                        <td>
                            <div className="action-buttons">
                                {user.id !== 1 && (
                                    <button className="btn-icon delete" onClick={() => onDelete(user.id)}>
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                )}
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};
