import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minLength: 10,
    maxLength: 255
  },
  name_en: {
    type: String,
    required: true,
    trim: true,
    minLength: 10,
    maxLength: 255
  },
  category: {
    type: String,
    required: true
  },
  category_en: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  title_en: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: [String],

} , {
  timestamps: true,
  collection: 'products'
});

productSchema.methods.toJSON = function () {
  const product = this;
  const productObject = product.toObject();

  delete productObject.__v;
  delete productObject.createdAt;
  delete productObject.updatedAt;

  return productObject;
}

export default mongoose.model('Products', productSchema);
