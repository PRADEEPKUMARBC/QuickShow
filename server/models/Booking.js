//import { User } from "@clerk/express";
import mongoose, { mongo } from "mongoose";
import User from "./User.js"

const bookingSchema = new mongoose.Schema({
    user: {type: String, required: true, ref: 'User'},
    show: {type: String, required: true, ref: 'Show'},
    amount: {type: Number, required: true},
    bookedSeats: {type: Array, required: true},
    isPaid: {type: Boolean, default: false},
    paymentLink: {type: String}
}, {timeStamps: true})

const Booking = mongoose.model("Booking", bookingSchema)

export default Booking;