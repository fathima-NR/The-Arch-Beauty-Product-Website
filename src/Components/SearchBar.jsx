import { useState } from 'react';
import { InputGroup, FormControl, ListGroup } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import beautyProducts from './FruitsData';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    
    // Filter beautyProducts instead of fruits
    const matches = beautyProducts.filter(product =>
      product.name.toLowerCase().includes(value.toLowerCase()) // Changed from startsWith to includes for better search
    );
    setSuggestions(value ? matches : []);
  };

  const handleSuggestionClick = (path) => {
    setQuery('');
    setSuggestions([]);
    navigate(path);
  };

  return (
    <div style={{ position: 'relative', width: '50%' }} className="d-none d-lg-block mt-4 ms-5 ">
      <InputGroup style={{
        borderRadius: '40px',
        background: '#fff',
        border: '1px solid #98c5fe',
        height: '40px'
      }}>
        <FormControl
          placeholder="Search Products..."
          value={query}
          onChange={handleInputChange}
          className="border-0 shadow-none"
          style={{ borderRadius: '40px', paddingLeft: '20px', height: '100%' }}
        />
        <InputGroup.Text className="bg-transparent border-0 pe-3" style={{color:" #C8A951"}}>
          <FaSearch />
        </InputGroup.Text>
      </InputGroup>

      {suggestions.length > 0 && (
        <ListGroup
          style={{
            position: 'absolute',
            zIndex: 1000,
            top: '100%',
            width: '100%',
            border: '1px solid #ccc',
            borderRadius: '0 0 10px 10px',
            maxHeight: '200px',
            overflowY: 'auto',
            backgroundColor: 'white'
          }}
        >
          {suggestions.map((product, index) => (
            <ListGroup.Item
              key={index}
              action
              onClick={() => handleSuggestionClick(product.path)}
              style={{ cursor: 'pointer' }}
            >
              {product.name} {/* Fixed: was beautyProducts.name */}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
};

export default SearchBar;