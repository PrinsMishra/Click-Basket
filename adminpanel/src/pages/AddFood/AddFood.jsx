import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import { addFood } from '../../services/foodService';
import { toast } from 'react-toastify';

const AddFood = ({ restaurant }) => {
    const [image, setImage] = useState(false);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({
        name:'',
        description: '',
        price:'',
        category: 'Biryani'
    });

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData(data => ({...data, [name]: value}));
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        if (!image) {
            toast.error('Please select an image.');
            return;
        }
        try {
            setLoading(true);
            const foodData = { 
                ...data, 
                restaurantId: restaurant.id,
                restaurantName: restaurant.name 
            };
            await addFood(foodData, image);
            toast.success('🎉 Food item listed successfully!');
            setData({name: '', description: '', category: 'Biryani', price: ''});
            setImage(null);
        } catch (error) {
            toast.error('Error adding food.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container-fluid py-4">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-lg">
                        <div className="card-header bg-white py-4 px-5 d-flex align-items-center justify-content-between">
                            <div>
                                <h3 className="mb-1 fw-bold fw-bold" style={{color: '#282C3F'}}>Create New Item</h3>
                                <p className="text-muted mb-0 small">List a new delicious dish for your customers</p>
                            </div>
                            <span className="badge p-3 rounded-pill bg-light text-dark fw-bold border" style={{color: '#FC8019'}}>Step 1 of 1</span>
                        </div>
                        <div className="card-body p-5 bg-white">
                            <form onSubmit={onSubmitHandler}>
                                <div className="row g-4">
                                    {/* Left Side: Basic Info */}
                                    <div className="col-md-7">
                                        <div className="mb-4">
                                            <label className="form-label fw-600">Item Name</label>
                                            <input 
                                                type="text" 
                                                placeholder='e.g., Spicy Paneer Tikka' 
                                                className="form-control form-control-lg" 
                                                required 
                                                name='name' 
                                                onChange={onChangeHandler} 
                                                value={data.name} 
                                            />
                                        </div>
                                        <div className="mb-4">
                                            <label className="form-label fw-600">Short Description</label>
                                            <textarea 
                                                className="form-control" 
                                                placeholder='What makes this dish special? (Ingredients, spice level, etc.)' 
                                                rows="4" 
                                                required 
                                                name='description' 
                                                onChange={onChangeHandler} 
                                                value={data.description}
                                            ></textarea>
                                        </div>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label fw-600">Category</label>
                                                <select 
                                                    name="category" 
                                                    className='form-select' 
                                                    onChange={onChangeHandler} 
                                                    value={data.category}
                                                >
                                                    <option value="Biryani">Biryani</option>
                                                    <option value="Cake">Cake</option>
                                                    <option value="Burger">Burger</option>
                                                    <option value="Pizza">Pizza</option>
                                                    <option value="Rolls">Rolls</option>
                                                    <option value="Salad">Salad</option>
                                                    <option value="Ice cream">Ice cream</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-600">Price (&#8377;)</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-white">&#8377;</span>
                                                    <input 
                                                        type="number" 
                                                        name="price" 
                                                        placeholder='0.00' 
                                                        className='form-control' 
                                                        onChange={onChangeHandler} 
                                                        value={data.price} 
                                                        required 
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Side: Media */}
                                    <div className="col-md-5">
                                        <label className="form-label fw-600 mb-3">Item Photograph</label>
                                        <div className={`p-4 border-dashed rounded-4 text-center cursor-pointer mb-4 ${!image ? 'bg-light' : ''}`} style={{ border: '2px dashed #d1d5db', minHeight: '260px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                            <input 
                                                type="file" 
                                                id="image-upload" 
                                                hidden 
                                                onChange={(e) => setImage(e.target.files[0])} 
                                            />
                                            <label htmlFor="image-upload" className="w-100 h-100 cursor-pointer text-center">
                                                {image ? (
                                                    <div className='position-relative'>
                                                        <img src={URL.createObjectURL(image)} alt="Preview" className="rounded-3 shadow-sm" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                                        <button type="button" className='btn btn-dark btn-sm position-absolute top-0 end-0 m-2' onClick={(e) => {e.preventDefault(); setImage(null)}}>Replace</button>
                                                    </div>
                                                ) : (
                                                    <div>
                                                        <div className="mb-3 text-muted">
                                                            <i className="bi bi-image fs-1 opacity-50"></i>
                                                        </div>
                                                        <h6 className="fw-bold m-0">Click to Upload</h6>
                                                        <p className="small text-muted mb-0 mt-1">Recommended size 1:1, max 2MB</p>
                                                    </div>
                                                )}
                                            </label>
                                        </div>
                                        <hr className='my-4 opacity-10' />
                                        <button 
                                            type="submit" 
                                            className="btn btn-primary w-100 p-3 fs-5 d-flex align-items-center justify-content-center gap-2"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <span className="spinner-border spinner-border-sm" role="status"></span>
                                            ) : <i className='bi bi-check2-circle'></i>}
                                            {loading ? 'Processing...' : 'Add to Menu'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    {/* Swiggy Tips Section */}
                    <div className="mt-5 p-4 bg-white border rounded shadow-sm d-flex align-items-center gap-4">
                        <div className="bg-light p-3 rounded-circle text-warning fs-3">
                            <i className="bi bi-lightbulb-fill"></i>
                        </div>
                        <div>
                            <h6 className="fw-bold mb-1">Swiggy Tip for Sales</h6>
                            <p className="text-muted small mb-0">High-quality photos increase orders by 35%. Make sure the lighting is natural and the background is clean!</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddFood;