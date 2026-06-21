import React, { useContext, useEffect, useState } from 'react';
import './Recommendations.css';
import { StoreContext } from '../../context/storecontext';
import ProductCard from '../ProductCard/ProductCard';
import axios from 'axios';

const Recommendations = ({ userId }) => {
    const { url, token } = useContext(StoreContext);
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                setLoading(true);
                const response = await axios.get(
                    `${url}/app/recommendations/user?limit=6`,
                    { headers: { token } }
                );
                
                if (response.data.success) {
                    setRecommendations(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching recommendations:', error);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchRecommendations();
        } else {
            setLoading(false);
        }
    }, [token, url]);

    if (loading) {
        return (
            <div className="recommendations">
                <h2>Recommended for You</h2>
                <div className="recommendations-list">
                    {[...Array(6)].map((_, index) => (
                        <div key={index} className="recommendation-skeleton">
                            <div className="skeleton-image"></div>
                            <div className="skeleton-text"></div>
                            <div className="skeleton-price"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (!token || recommendations.length === 0) {
        return null;
    }

    return (
        <div className="recommendations">
            <h2>Recommended for You</h2>
            <div className="recommendations-list">
                {recommendations.map((item, index) => (
                    <ProductCard
                        key={index}
                        id={item._id}
                        name={item.name}
                        description={item.description}
                        price={item.price}
                        image={item.image}
                        weight={item.weight}
                        size="small"
                    />
                ))}
            </div>
        </div>
    );
};

export default Recommendations;
