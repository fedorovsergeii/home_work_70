import '../css/products.css'
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import {useSelector} from "react-redux";
import {getProducts} from "../services/productService.js";

const Products = () => {
  document.title = 'Products';
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [sortPriceAsc, setSortPriceAsc] = useState(true);
  const [sortNameAsc, setSortNameAsc] = useState(true);
  const language = useSelector((state) => state.language.language);
  const uniqueCategories = [...new Set(products.map(p => p.category))];
  const uniqueCategoriesEN = [...new Set(products.map(p => p.category_en))];
  const theme = useSelector((state) => state.theme.theme);

  const getProductsData = async () => {
    try {
     const data = await getProducts()
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  }

  useEffect(() => {
    getProductsData();
  }, []);

  const toggleCategory = (category) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(updated);
  };

  useEffect(() => {
    let filtered = [...products];
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }
    setFilteredProducts(filtered);
  }, [selectedCategories, products]);

  const sortByPrice = () => {
    const sorted = [...filteredProducts].sort((a, b) =>
      sortPriceAsc ? a.price - b.price : b.price - a.price
    );
    setFilteredProducts(sorted);
    setSortPriceAsc(!sortPriceAsc);
  };

  const sortByName = () => {
    const sorted = [...filteredProducts].sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      if (nameA < nameB) return sortNameAsc ? -1 : 1;
      if (nameA > nameB) return sortNameAsc ? 1 : -1;
      return 0;
    });
    setFilteredProducts(sorted);
    setSortNameAsc(!sortNameAsc);
  };

  return (
    <div className={'catalog'}>
      <div className={'filter'}>
        <button className={`btnCategory ${theme}`} onClick={sortByPrice}>
          {language === 'EN' ? 'Price': 'Ціна'} {sortPriceAsc ? '↓' : '↑'}
        </button>
        <button className={`btnCategory ${theme}`} onClick={sortByName}>
          {language === 'EN' ? 'Name': 'Назва'} {sortNameAsc ? '↓' : '↑'}
        </button>
        <div className={'filter-select'}>
          <button className={`btnCategory ${theme}`} onClick={() => setShowCategoryDropdown(prev => !prev)}>
            {language === 'EN' ? 'Category': 'Категорія'} {selectedCategories.length > 0 && `(${selectedCategories.length})`}
          </button>
          {showCategoryDropdown && language === 'EN' && (
            <div className={'categories-list'}>
              {uniqueCategoriesEN.map(cat => (
                <label key={cat}>
                  <input
                    type='checkbox'
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  {cat}
                </label>
              ))}
            </div>
          )}
          {showCategoryDropdown && language === 'UA' && (
            <div className={'categories-list'}>
              {uniqueCategories.map(cat => (
                <label key={cat}>
                  <input
                    type='checkbox'
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  {cat}
                </label>
              ))}
            </div>
          )}
        </div>

      </div>

      <div className={'cards'}>
        {filteredProducts.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}

      </div>

    </div>
  );
};

export default Products;