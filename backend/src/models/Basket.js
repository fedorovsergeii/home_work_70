import mongoose from 'mongoose';

const basketSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true,
    },
    name_en: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'products',
    },
    image: [String],
    quantity: {
      type: Number,
      default: 1,
      min: 1,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    sessionID:{
      type:String,
      required:true,
    }
  },
  {
    timestamps: true,
    collection: 'basket',
  }
);

export default mongoose.model('Basket', basketSchema);