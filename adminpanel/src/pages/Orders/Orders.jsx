import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { assets } from '../../assets/assets';

const Orders = () => {
    const [data, setData] = useState([]);

    const [data, setData] = useState([]);

    const getOrders = async () => {
        try {
            const orders = await fetchAllOrders();
            setData(orders);
        } catch (error) {
            console.error("Failed to fetch orders");
        }
    };

    const handleStatusUpdate = async (event, orderId) => {
        try {
            const response = await updateOrderStatus(orderId, event.target.value);
            if (response.status === 200) {
                await getOrders();
            }
        } catch (error) {
            console.error("Failed to update status");
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="container">
            <div className="py-5 row justify-content-center">
                <div className="col-11 card">
                    <table className="table table-responsive">
                        <tbody>
                            {data.map((order, index) => (
                                <tr key={index}>
                                    <td>
                                        <img src={assets.parcel} alt="" height={48} width={48} />
                                    </td>

                                    <td>
                                        <div>
                                            {order.orderedItems.map((item, idx) =>
                                                idx === order.orderedItems.length - 1
                                                    ? `${item.name} x ${item.quantity}`
                                                    : `${item.name} x ${item.quantity}, `
                                            )}
                                        </div>
                                        <div>
                                            {order.userAddress}
                                        </div>
                                    </td>

                                    <td>&#8377;{Number(order.amount).toFixed(2)}</td>
                                    <td>Items: {order.orderedItems.length}</td>


                                    <td>
                                        <select
                                            className="form-control"
                                            value={order.orderStatus}
                                            onChange={(event) =>
                                                updateStatus(event, order.id)
                                            }
                                        >
                                            <option value="Food Preparing">Food Preparing</option>
                                            <option value="Out for delivery">Out for delivery</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Orders;
