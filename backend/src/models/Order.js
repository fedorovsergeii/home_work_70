import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: {type: Number, required: true, unique: true,},
  username: {type: String, required: true,},
  user_id: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
  email: {type: String, required: true,},
  amount: {type: Number, required: true,},
  items: [{
    item_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    item_quantity: { type: Number, required: true },
  }],
  city:{type:String, required: true},
  branch:{type:String,required: true},
  comment:{type:String},
  status:{type:String, enum: ['new','completed','deleted'], default: 'new' },
},
  {
    timestamps: true,
    collection: 'orders',
  });

export default mongoose.model('Order', orderSchema);