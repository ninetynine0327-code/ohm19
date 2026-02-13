import { useState } from 'react'
import UserCard from './components/UserCard'
import ProductCard from './components/ProductCard'
import { hide } from '@popperjs/core';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const users = [
    {
      id: 1,
      name: 'รชฏ ศรีแก้วช่วง',
      role: 'Head Barista & Health Consultant', // อัปเดต Role
      email: 'ninetnine0327@gmail.com',
      phone: '084-050-0725',
      image: '12.jpg '
    }
  ];
  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container my-5">
      
      {/* Header Center - เปลี่ยนชื่อร้าน */}
      <header className="text-center mb-5">
        <h1 className="display-4 fw-bold text-success">🌿 Ratklao Cafe & Health Bar ☕</h1>
        <p className="lead text-muted">"เติมพลังกาย สู่ความสดชื่น"</p>
      </header>

      {/* Section: Users */}
      <section className="mb-5">
        <h2 className="mb-4 text-center text-success">🧑‍🔬 ผู้เชี่ยวชาญด้านสุขภาพและกาแฟ</h2>
        <div className="row justify-content-center">
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              role={user.role}
              email={user.email}
              phone={user.phone}
              image={user.image}
              
            />
          ))}
        </div>
      </section>

      {/* Section: Products with Filter */}
      <section>
        <div className="text-center mb-4">
          <h2 className="mb-3 text-success">🍹 เมนูเครื่องดื่มเพื่อสุขภาพ</h2>
          
          {/* Filter Buttons Center - ปรับสีให้เข้ากับธีมสุขภาพ */}
          <div className="btn-group" role="group">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn ${
                  selectedCategory === category 
                    ? 'btn-success' // เปลี่ยนสีเป็นสีเขียว (Success)
                    : 'btn-outline-success' // เปลี่ยนสีเป็นสีเขียว (Outline Success)
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="row justify-content-center">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="alert alert-info text-center mt-4">
            ไม่มีสินค้าในหมวดหมู่นี้ 🥺 ลองเลือกหมวดอื่นดูสิคะ
          </div>
        )}
      </section>
    </div>
  )
}

export default App