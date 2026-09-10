import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Container, Form, FormControl, Button, Dropdown, Nav } from 'react-bootstrap';
import { FiSearch, FiShoppingCart, FiHeart, FiUser, FiGrid, FiMenu } from 'react-icons/fi';

export default function NavigationBar() {
  const [searchQuery, setSearchQuery] = useState('');

  // Avtomatik qidiruv funksiyasi
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
  };

  return (
    <Navbar bg="white" variant="light" expand="lg" className="border-bottom py-3 sticky-top shadow-sm">
      <Container fluid className="px-3 px-lg-5">
        
        {/* MOBIL UCHUN YUQORI QATOR: Chapda Logo, O'ngda Menu Toggler */}
        <div className="d-flex justify-content-between align-items-center w-100 d-lg-none">
          {/* LOGO: ASIA (Qizil) EXPRESS (Qora) */}
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-decoration-none m-0">
            <span className="text-danger">ASIA</span> <span className="text-black fw-light">EXPRESS</span>
          </Navbar.Brand>

          {/* Mobil menu tugmasi va tezkor ikonkalar */}
          <div className="d-flex align-items-center gap-2">
            <Link to="/cart" className="text-black p-2 position-relative text-decoration-none">
              <FiShoppingCart size={22} />
              <span className="position-absolute top-1 start-75 translate-middle badge rounded-pill bg-black text-white" style={{ fontSize: '8px' }}>
                3
              </span>
            </Link>
            
            <Navbar.Toggle aria-controls="mobbin-navbar" className="border-0 shadow-none p-1">
              <FiMenu size={26} className="text-black" />
            </Navbar.Toggle>
          </div>
        </div>

        {/* DESKTOP VA COLLAPSE QISMI */}
        <Navbar.Collapse id="mobbin-navbar">
          
          {/* DESKTOP LOGO: ASIA (Qizil) EXPRESS (Qora) */}
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-decoration-none me-4 d-none d-lg-block">
            <span className="text-danger">ASIA</span> <span className="text-black fw-light">EXPRESS</span>
          </Navbar.Brand>
          
          {/* KATEGORIYALAR TUGMASI */}
          <Dropdown className="me-3 d-none d-lg-block">
            <Dropdown.Toggle 
              variant="light" 
              className="border border-dark rounded-pill px-3 py-2 d-flex align-items-center gap-2 bg-white text-black fw-medium shadow-none"
            >
              <FiGrid size={18} />
              <span>Kategoriyalar</span>
            </Dropdown.Toggle>

            <Dropdown.Menu className="border-dark shadow-sm rounded-3 mt-2">
              <Dropdown.Item as={Link} to="/category/electronics" className="py-2">Elektronika</Dropdown.Item>
              <Dropdown.Item as={Link} to="/category/clothes" className="py-2">Kiyim-kechak</Dropdown.Item>
              <Dropdown.Item as={Link} to="/category/home" className="py-2">Uy-ro'zg'or buyumlari</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item as={Link} to="/products" className="py-2 fw-bold">Barcha kategoriyalar</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          {/* KATTA QIDIRUV MAYDONI (Real-time Search) */}
          <Form className="d-flex flex-grow-1 mx-lg-4 my-3 my-lg-0" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group border border-dark rounded-pill overflow-hidden bg-light">
              <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                <FiSearch size={20} />
              </span>
              <FormControl
                type="search"
                placeholder="Mahsulotlarni qidirish..."
                className="border-0 bg-transparent shadow-none py-2 text-black"
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <Button 
                  variant="link" 
                  className="text-muted text-decoration-none px-2 m-auto" 
                  onClick={() => setSearchQuery('')}
                  style={{ fontSize: '14px' }}
                >
                  ✕
                </Button>
              )}
            </div>
          </Form>

          {/* MOBIL UCHUN MENYU ELEMENTLARI */}
          <Nav className="d-lg-none py-2 border-top mt-2 gap-2">
            <Nav.Link as={Link} to="/categories" className="text-black fw-medium">Kategoriyalar</Nav.Link>
            <Nav.Link as={Link} to="/wishlist" className="text-black fw-medium">Sevimlilar</Nav.Link>
            <Nav.Link as={Link} to="/login" className="text-black fw-medium">Kirish / Profil</Nav.Link>
          </Nav>

          {/* DESKTOP O'NG TARAfdagi IKONKALAR */}
          <div className="d-none d-lg-flex align-items-center gap-2 ms-3">
            <Link 
              to="/wishlist" 
              className="text-black p-2 text-decoration-none d-flex align-items-center justify-content-center rounded-circle position-relative"
              style={{ width: '45px', height: '45px', transition: 'background-color 0.2s' }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <FiHeart size={22} />
              <span className="position-absolute top-2 start-75 translate-middle badge rounded-pill bg-black text-white" style={{ fontSize: '9px' }}>
                2
              </span>
            </Link>

            <Link 
              to="/cart" 
              className="text-black p-2 text-decoration-none d-flex align-items-center justify-content-center rounded-circle position-relative"
              style={{ width: '45px', height: '45px', transition: 'background-color 0.2s' }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <FiShoppingCart size={22} />
              <span className="position-absolute top-2 start-75 translate-middle badge rounded-pill bg-black text-white" style={{ fontSize: '9px' }}>
                3
              </span>
            </Link>

            {/* Profil (Hover qilinganda qora bo'lmaydigan qilib to'g'irlandi) */}
            <Link 
              to="/login" 
              className="text-black p-2 text-decoration-none d-flex align-items-center justify-content-center rounded-circle border border-dark ms-1"
              style={{ width: '45px', height: '45px', transition: 'background-color 0.2s' }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <FiUser size={20} />
            </Link>
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}