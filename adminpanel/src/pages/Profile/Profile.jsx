import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Profile = ({ restaurant }) => {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({
        name: restaurant?.name || '',
        description: restaurant?.description || '',
        address: restaurant?.address || '',
        phoneNumber: restaurant?.phoneNumber || '',
        city: restaurant?.city || ''
    });

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData(data => ({ ...data, [name]: value }));
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        try {
            setLoading(true);
            const formData = new FormData();
            
            const requestPayload = {
                name: data.name,
                description: data.description,
                address: data.address,
                phoneNumber: data.phoneNumber,
                city: data.city
            };

            formData.append('request', JSON.stringify(requestPayload));
            if (image) {
                formData.append('file', image);
            }
            
            const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
            const response = await axios.post(`${API_URL}/api/restaurants/update/${restaurant.id}`, formData);

            if (response.data) {
                toast.success('Profile updated successfully!');
                localStorage.setItem('restaurant', JSON.stringify(response.data));
                window.location.reload(); // Refresh to show new image
            }
        } catch (error) {
            toast.error('Error updating profile.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container-fluid py-4">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-lg">
                        <div className="card-header bg-white py-4 px-5">
                            <h3 className="mb-0 fw-bold" style={{color: '#282C3F'}}>Restaurant Profile</h3>
                            <p className="text-muted mb-0 small">Update your restaurant's public information</p>
                        </div>
                        <div className="card-body p-5">
                            <form onSubmit={onSubmitHandler}>
                                <div className="row g-4">
                                    <div className="col-md-12 mb-4 text-center">
                                        <div className="position-relative d-inline-block">
                                            <div className="mb-3">
                                                <img 
                                                    src={image ? URL.createObjectURL(image) : (restaurant.imageUrl || 'https://via.placeholder.com/800x400?text=No+Profile+Image')} 
                                                    className="rounded-4 shadow" 
                                                    style={{width: '300px', height: '200px', objectFit: 'cover'}} 
                                                    alt="Restaurant"
                                                />
                                            </div>
                                            <div className="mt-3">
                                                <label htmlFor="res-image" className="btn btn-outline-primary btn-sm">
                                                    <i className="bi bi-camera me-2"></i>Change Profile Image
                                                </label>
                                                <input 
                                                    type="file" 
                                                    id="res-image" 
                                                    hidden 
                                                    onChange={(e) => setImage(e.target.files[0])}
                                                    accept="image/*"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Restaurant Name</label>
                                        <input type="text" name="name" className="form-control" value={data.name} onChange={onChangeHandler} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Phone Number</label>
                                        <input type="text" name="phoneNumber" className="form-control" value={data.phoneNumber} onChange={onChangeHandler} />
                                    </div>
                                    <div className="col-md-12">
                                        <label className="form-label fw-bold">Description</label>
                                        <textarea name="description" className="form-control" rows="3" value={data.description} onChange={onChangeHandler}></textarea>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">City</label>
                                        <input type="text" name="city" className="form-control" value={data.city} onChange={onChangeHandler} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Address</label>
                                        <input type="text" name="address" className="form-control" value={data.address} onChange={onChangeHandler} />
                                    </div>
                                </div>
                                <div className="mt-5">
                                    <button type="submit" className="btn btn-primary w-100 p-3 fw-bold" disabled={loading}>
                                        {loading ? 'Saving Changes...' : 'Save Profile Changes'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
