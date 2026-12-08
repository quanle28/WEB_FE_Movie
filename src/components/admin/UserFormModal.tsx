import React, { useState, useEffect } from 'react';
import { User } from '../../data/mockData';

type Props = {
    isOpen: boolean;
    initialData: Partial<User>;
    onClose: () => void;
    onSave: (user: Partial<User>) => void;
};

const DEFAULT_USER: Partial<User> = {
    name: '', email: '', avatar: '', role: 'user', status: 'active', balance: 0, isVip: false
};

export const UserFormModal: React.FC<Props> = ({ isOpen, initialData, onClose, onSave }) => {
    const [formData, setFormData] = useState<Partial<User>>(DEFAULT_USER);

    useEffect(() => {
        if (isOpen) {
            setFormData(initialData.id ? initialData : DEFAULT_USER);
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (field: keyof User, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...formData, joinDate: formData.joinDate || new Date().toISOString().split('T')[0] });
    };

    return (
        <div className="modal-overlay">
            <div className="admin-modal" style={{width: '500px'}}>
                <div className="modal-header-admin">
                    <h3>{formData.id ? 'Cập nhật người dùng' : 'Thêm người dùng mới'}</h3>
                    <button className="btn-close-modal" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-scroll-body">
                    <div className="form-group">
                        <label>Họ và tên</label>
                        <input type="text" className="input-field" value={formData.name} onChange={e => handleChange('name', e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" className="input-field" value={formData.email} onChange={e => handleChange('email', e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Avatar URL</label>
                        <input type="text" className="input-field" value={formData.avatar} onChange={e => handleChange('avatar', e.target.value)} />
                    </div>

                    <div className="form-row-2">
                        <div className="form-group">
                            <label>Vai trò</label>
                            <select className="input-field select-field" value={formData.role} onChange={e => handleChange('role', e.target.value)}>
                                <option value="user">Thành viên</option>
                                <option value="admin">Quản trị viên</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Trạng thái</label>
                            <select className="input-field select-field" value={formData.status} onChange={e => handleChange('status', e.target.value)}>
                                <option value="active">Hoạt động</option>
                                <option value="banned">Khóa</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row-2">
                        <div className="form-group">
                            <label>Số dư (R)</label>
                            <input type="number" className="input-field" value={formData.balance} onChange={e => handleChange('balance', Number(e.target.value))} />
                        </div>
                        <div className="form-group">
                            <label>Loại tài khoản</label>
                            <div style={{marginTop: 8, display: 'flex', gap: 10, alignItems: 'center'}}>
                                <input
                                    type="checkbox"
                                    checked={formData.isVip}
                                    onChange={e => handleChange('isVip', e.target.checked)}
                                    style={{accentColor: '#facc15', width: 16, height: 16}}
                                />
                                <span style={{color: formData.isVip ? '#facc15' : '#fff', fontWeight: 600}}>
                                    {formData.isVip ? 'VIP Member' : 'Thường'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn-cancel" onClick={onClose}>Hủy</button>
                        <button type="submit" className="btn-save">Lưu lại</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
