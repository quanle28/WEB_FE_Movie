import React, { useState, useEffect } from 'react';
import { Movie, Actor, Episode } from '../../data/mockData';

type Props = {
    isOpen: boolean;
    initialData: Partial<Movie>;
    onClose: () => void;
    onSave: (movie: Partial<Movie>) => void;
};

const DEFAULT_MOVIE: Partial<Movie> = {
    title: '', subTitle: '', slug: '', poster: '',
    type: 'phim-le', year: new Date().getFullYear().toString(),
    imdb: '0.0', rate: 'T13', duration: '', country: 'my',
    description: '', videoUrl: '', genres: [], cast: [], episodes: []
};

export const MovieFormModal: React.FC<Props> = ({ isOpen, initialData, onClose, onSave }) => {
    const [formData, setFormData] = useState<Partial<Movie>>(DEFAULT_MOVIE);
    const [genresInput, setGenresInput] = useState('');

    useEffect(() => {
        if (isOpen) {
            const data = initialData.id ? initialData : DEFAULT_MOVIE;
            setFormData(data);
            setGenresInput(data.genres ? data.genres.join(', ') : '');
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (field: keyof Movie, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const addActor = () => {
        setFormData(prev => ({ ...prev, cast: [...(prev.cast || []), { id: Date.now(), name: '', slug: '', image: '', gender: 'Nam' }] }));
    };

    const updateActor = (index: number, field: keyof Actor, value: string) => {
        const newCast = [...(formData.cast || [])]; newCast[index] = { ...newCast[index], [field]: value };
        if(field === 'name') newCast[index].slug = value.toLowerCase().replace(/ /g, '-');
        setFormData(prev => ({ ...prev, cast: newCast }));
    };

    const removeActor = (index: number) => {
        const newCast = [...(formData.cast || [])];
        newCast.splice(index, 1);
        setFormData(prev => ({ ...prev, cast: newCast }));
    };

    const addEpisode = () => {
        setFormData(prev => ({ ...prev, episodes: [...(prev.episodes || []),
                {
                    id: Date.now(),
                    title: `Tập ${(formData.episodes?.length || 0) + 1}`,
                    videoUrl: ''
                }]
                }
        ));
    };

    const updateEpisode = (index: number, field: keyof Episode, value: string) => {
        const newEps = [...(formData.episodes || [])];
        newEps[index] = { ...newEps[index], [field]: value };
        setFormData(prev => ({ ...prev, episodes: newEps }));
    };

    const removeEpisode = (index: number) => {
        const newEps = [...(formData.episodes || [])];
        newEps.splice(index, 1);
        setFormData(prev => ({ ...prev, episodes: newEps }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...formData, genres: genresInput.split(',').map(g => g.trim()).filter(g => g !== '') });
    };

    return (
        <div className="modal-overlay">
            <div className="admin-modal modal-large">
                <div className="modal-header-admin">
                    <h3>{formData.id ? 'Cập nhật phim' : 'Thêm phim mới'}</h3>
                    <button className="btn-close-modal" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-scroll-body">
                    <div className="form-grid">

                        {/* --- CỘT TRÁI: THÔNG TIN VĂN BẢN --- */}
                        <div className="form-col">
                            <h4 className="section-label">Thông tin chi tiết</h4>

                            <div className="form-group">
                                <label>Tên phim <span className="req">*</span></label>
                                <input type="text" className="input-field" value={formData.title} onChange={e => handleChange('title', e.target.value)} required placeholder="VD: Mắt Biếc" />
                            </div>

                            <div className="form-row-2">
                                <div className="form-group">
                                    <label>Tên gốc</label>
                                    <input type="text" className="input-field" value={formData.subTitle} onChange={e => handleChange('subTitle', e.target.value)} placeholder="VD: Dreamy Eyes" />
                                </div>
                                <div className="form-group">
                                    <label>Quốc gia (Mã)</label>
                                    <input type="text" className="input-field" value={formData.country} onChange={e => handleChange('country', e.target.value)} placeholder="vn, us, kr..." />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Slug (URL)</label>
                                <input type="text" className="input-field" value={formData.slug} onChange={e => handleChange('slug', e.target.value)} placeholder="tu-dong-tao" />
                            </div>

                            {/* 4 chỉ số nhỏ trên 1 hàng */}
                            <div className="form-row-4">
                                <div className="form-group"><label>Năm</label><input type="text" className="input-field text-center" value={formData.year} onChange={e => handleChange('year', e.target.value)} /></div>
                                <div className="form-group"><label>IMDb</label><input type="text" className="input-field text-center" value={formData.imdb} onChange={e => handleChange('imdb', e.target.value)} /></div>
                                <div className="form-group"><label>Rate</label><input type="text" className="input-field text-center" value={formData.rate} onChange={e => handleChange('rate', e.target.value)} /></div>
                                <div className="form-group"><label>Thời lượng</label><input type="text" className="input-field text-center" value={formData.duration} onChange={e => handleChange('duration', e.target.value)} /></div>
                            </div>

                            <div className="form-group">
                                <label>Thể loại</label>
                                <input type="text" className="input-field" value={genresInput} onChange={e => setGenresInput(e.target.value)} placeholder="hanh-dong, tinh-cam..." />
                            </div>

                            <div className="form-group">
                                <label>Mô tả nội dung</label>
                                <textarea className="input-field textarea-field" rows={5} value={formData.description} onChange={e => handleChange('description', e.target.value)}></textarea>
                            </div>
                        </div>

                        {/* --- CỘT PHẢI: MEDIA & CAST --- */}
                        <div className="form-col">
                            <h4 className="section-label">Media & Nguồn phát</h4>

                            {/* KHU VỰC POSTER PREVIEW */}
                            <div className="poster-upload-area">
                                <div className="poster-preview">
                                    {formData.poster ? (
                                        <img src={formData.poster} alt="Preview" onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/150x220?text=Error")} />
                                    ) : (
                                        <div className="placeholder">
                                            <i className="fa-regular fa-image"></i>
                                            <span>Chưa có ảnh</span>
                                        </div>
                                    )}
                                </div>
                                <div className="poster-input-group">
                                    <div className="form-group-media">
                                        <label>Link Poster</label>
                                        <input type="text" className="input-field" value={formData.poster} onChange={e => handleChange('poster', e.target.value)} placeholder="https://..." />
                                    </div>
                                    <div className="form-group-media">
                                        <label>Loại phim</label>
                                        <select className="input-field select-field" value={formData.type} onChange={e => handleChange('type', e.target.value)}>
                                            <option value="phim-le">Phim Lẻ</option>
                                            <option value="phim-bo">Phim Bộ</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* KHU VỰC SOURCE VIDEO */}
                            <div className="source-box mt-3">
                                {formData.type === 'phim-le' ? (
                                    <div className="form-group mb-0">
                                        <label>Link Video</label>
                                        <input type="text" className="input-field" value={formData.videoUrl} onChange={e => handleChange('videoUrl', e.target.value)} placeholder="https://..." />
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex-between">
                                            <label>Danh sách tập ({formData.episodes?.length})</label>
                                            <button type="button" className="btn-icon-add" onClick={addEpisode}><i className="fa-solid fa-plus"></i></button>
                                        </div>
                                        <div className="list-scrollable" style={{maxHeight: '120px'}}>
                                            {formData.episodes?.map((ep, idx) => (
                                                <div key={idx} className="list-item">
                                                    <input type="text" className="input-mini w-20" value={ep.title} onChange={e => updateEpisode(idx, 'title', e.target.value)} />
                                                    <input type="text" className="input-mini w-70" value={ep.videoUrl} onChange={e => updateEpisode(idx, 'videoUrl', e.target.value)} placeholder="URL..." />
                                                    <button type="button" className="btn-del" onClick={() => removeEpisode(idx)}>×</button>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="spacer"></div>

                            {/* KHU VỰC DIỄN VIÊN */}
                            <div className="flex-between">
                                <h4 className="section-label mb-0">Diễn viên ({formData.cast?.length})</h4>
                                <button type="button" className="btn-text-add" onClick={addActor}>+ Thêm nhanh</button>
                            </div>

                            <div className="list-scrollable actor-list-container" style={{maxHeight: '200px'}}>
                                {formData.cast?.map((actor, idx) => (
                                    <div key={idx} className="actor-card-edit">
                                        <img src={actor.image || 'https://via.placeholder.com/40'} alt="" />
                                        <div className="actor-info-edit">
                                            <input type="text" className="input-clean" value={actor.name} onChange={e => updateActor(idx, 'name', e.target.value)} placeholder="Tên diễn viên..." />
                                            <input type="text" className="input-clean sm" value={actor.image} onChange={e => updateActor(idx, 'image', e.target.value)} placeholder="Link ảnh..." />
                                        </div>
                                        <select className="select-clean" value={actor.gender} onChange={e => updateActor(idx, 'gender', e.target.value)}>
                                            <option value="Nam">Nam</option>
                                            <option value="Nữ">Nữ</option>
                                        </select>
                                        <button type="button" className="btn-del" onClick={() => removeActor(idx)}>×</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn-cancel" onClick={onClose}>Hủy bỏ</button>
                        <button type="submit" className="btn-save">Lưu thông tin</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
