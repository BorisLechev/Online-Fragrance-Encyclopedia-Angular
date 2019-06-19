const express = require('express');
const authCheck = require('../config/auth-check');
const Review = require('../models/Review');
const Fragrance = require('../models/Fragrance');
const User = require('../models/User');
const Order = require('../models/Order');
const router = new express.Router();

router.post('/create', authCheck, (req, res) => {
    const products = req.body;
    const orderObj = {
        // _id: req.userId, // направих ObjectId на целия order да е същия като customerId -> махни ако трябва
        customerId: req.userId,
        products
    };
    // Order
    //     .create(orderObj)
    //     .then((orderedProducts) => {
    //         res.status(201).json({
    //             message: 'Thanks for your order',
    //             data: orderedProducts
    //         });
    //     })
    //     .catch((err) => {
    //         return res.status(404).json({
    //             message: 'Something went wrong.'
    //         });
    //     });
    User
    .findById(req.userId)
    .then((user) => {
        Order
        .create(orderObj)
        .then((orderedProducts) => {

            let orders = user.orders;
            orders.push(orderedProducts._id);
            user.orders = orders;

            user
            .save()
            .then((customer) => {
                res.status(201).json({
                    message: 'Thanks for your order',
                    data: orderedProducts
                });
            })
            .catch((err) => {
                return res.status(400).json({
                    message: 'Something went wrong.',
                    isValid: false
                });
            });
        })
        .catch((err) => {
            return res.status(404).json({
                message: 'Something went wrong.'
            });
        });
    })
    .catch((err) => {
        return res.status(400).json({
          message: 'Something went wrong.',
          isValid: false
        });
    });
});

router.get('/myOrders', authCheck, (req, res) => {
    const userId = req.userId;

    User
    .findById(userId)
    .then((user) => {
        
        Order
        .findById(user.orders)
        .then((order) => {
            res.status(200).json(order.products);

        })
        .catch((err) => {
            return res.status(404).json({
                message: 'Orders not found.'
            });
        });
    })
    .catch((err) => {
        return res.status(404).json({
            message: 'Orders not found.'
        });
    });
});

module.exports = router;