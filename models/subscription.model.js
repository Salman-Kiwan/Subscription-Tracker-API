import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
 name: {
    type: String, 
    required: [true, "Subsription name is required"],
    trim: true,
    minLength: 2,
    maxLenghth: 50
 },
    price: {
        type: Number, 
        required: [true, "Subscription price is required"],
        min:[0, "Price must be greater than or equal to 0"],
 },

    currency:{
        type: String,
        enum: ["USD", "EUR", "LBP"],
        default: "USD",
    },

    frequency: {
        type: String,
        enum: ["daily", "weekly", "monthly", "yearly"],
    },

    category: {
        type: String,
        enum: ["Entertainment", "Education","News","Finance","Productivity","Technology", "Health","Sports", "Other"],
        required: [true, "Subscription category is required"],
    },
    paymentMethod: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ["active", "expired", "cancelled"],
        default: "active",
    },
    
    startDate: {
        type: Date,
        required: [true, "Subscription start date is required"],
        validate: {
            validator: (value)=> value <= new Date(),
            message: 'Start date must be in the past',
        },
        defauly: Date.now,
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function(value){ 
                return value > this.startDate
            },
            message: 'Start date must be after the start date',
        },
        defauly: Date.now,
    },
    
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    }
    
    
 
},{
    timestamps: true,
})

subscriptionSchema.pre('save',function(next){
    if(!this.renewalDate){
        const renewalPeroids ={
            daily:1,
            weekly:7,
            monthly:30,
            yearly: 365,
        };
        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeroids[this.frequency]);
    }
    // Auto-update the status if renewal date has passed
    if (renewalDate <  new Date()){
        this.status ='expired'
    }
    next();
})

const subscription = mongoose.model('Subscription', subscriptionSchema)

export default subscription;