import { useState } from 'react'
import UserCard from './components/UserCard'
import ProductCard from './components/ProductCard'
import 'bootstrap/dist/css/bootstrap.min.css'
import userProfileImage from './assets/image/S__15917059.jpg';

function App() {
  const users = [
    {
      id: 1,
      name: 'นันทพงศ์ จิตพินิจยล',
      role: 'owner',
      email: 'nan5tapong@gmail.com',
      phone: '065-217-5663',
      image: userProfileImage 
    }
  ];

  const products = [
    {
      id: 1,
      name: 'Jacket กันลมสีดำ',
      price: 1990,
      category: 'Jacket & Coat',
      description: 'เสื้อแจ็คเก็ตกันลมและละอองน้ำ น้ำหนักเบา',
      image: 'https://f.btwcdn.com/store-41406/product/de28db1d-3b52-4471-f55d-62d11be08844.jpg'
    },
    {
      id: 2,
      name: 'เสื้อโค้ทวูลยาวทรงสวย',
      price: 4500,
      category: 'Jacket & Coat',
      description: 'โค้ทวูลยาวให้ความอบอุ่นดีเยี่ยมสำหรับฤดูหนาว',
      image: 'https://image.celine.com/3bae540ddc303707/original/RM06O0W52-10AM_1_WIN25_W_V1.jpg?im=Resize=(1200);AspectCrop=(1,1),xPosition=.5,yPosition=.5'
    },
    {
      id: 3,
      name: 'Trench Coat สีเบจคลาสสิก',
      price: 3800,
      category: 'Jacket & Coat',
      description: 'เสื้อโค้ทกันฝนทรงยาวที่ดูดีและใช้งานได้หลากหลาย',
      image: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/zoom/ac45ec01138f7d27cc8990e0dfb5cce7eb2fc424_xxl-1.jpg'
    },
    {
      id: 4,
      name: 'Parka มีฮู้ดบุขน',
      price: 5200,
      category: 'Jacket & Coat',
      description: 'เสื้อ Parka หนาพิเศษพร้อมฮู้ดบุขนเฟอร์เทียม',
      image: 'https://www.cheapsnowgear.com/cdn/shop/files/S7e25f7839e384423926ecdd7159ad645x.webp?v=1730418943'
    },
    {
      id: 5,
      name: 'Denim Jacket วินเทจ',
      price: 2590,
      category: 'Jacket & Coat',
      description: 'แจ็คเก็ตยีนส์ฟอกสไตล์วินเทจ ใส่ได้ทุกโอกาส',
      image: 'https://the-adjective.com/cdn/shop/files/2XehVBufkhTFYkN45miiB4.png?v=1731820362'
    },
    {
      id: 6,
      name: 'Hoodie สีเทาเข้ม',
      price: 1290,
      category: 'Hoodie & Sweatshirt',
      description: 'เสื้อฮู้ดดี้ผ้าฝ้ายเนื้อนุ่มพร้อมกระเป๋าด้านหน้า',
      image: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/zoom/2a1a0c351c0d2769fe699acbb776375084246815_xxl-1.jpg'
    },
    {
      id: 7,
      name: 'Sweatshirt พิมพ์ลายกราฟิก',
      price: 1150,
      category: 'Hoodie & Sweatshirt',
      description: 'เสื้อสเวตเชิ้ตแขนยาวผ้าหนา พิมพ์ลายเท่ๆ',
      image: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/zoom/bec0ee2d0165f7312b23f794a162bd75719ea4b7_xxl-1.jpg'
    },
    {
      id: 8,
      name: 'Zip-up Hoodie สีขาว',
      price: 1390,
      category: 'Hoodie & Sweatshirt',
      description: 'เสื้อฮู้ดแบบมีซิป ผ้านุ่ม ระบายอากาศได้ดี',
      image: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/zoom/6d88d1e47f06ed71505c99e00e887449e9dbb7ec_xxl-1.jpg3'
    },
    {
      id: 9,
      name: 'Crewneck Sweater Minimal',
      price: 1590,
      category: 'Hoodie & Sweatshirt',
      description: 'สเวตเตอร์คอปกกลม สไตล์มินิมอล สีพาสเทล',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB6_BTWXy55sbGUAlvvCUFa0Ok3ama3KXXRg&s'
    },
    {
      id: 10,
      name: 'Oversized Hoodie สีดำ',
      price: 1490,
      category: 'Hoodie & Sweatshirt',
      description: 'ฮู้ดดี้ทรงหลวม (Oversized) ใส่สบายมาก',
      image: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/large/3101f97162d679ef7c22cb76c301e879adb500fb_xxl-1.jpg'
    },
    {
      id: 11,
      name: 'เสื้อไหมพรมคอเต่าสีน้ำตาล',
      price: 990,
      category: 'Sweater & Cardigan',
      description: 'ไหมพรมคอเต่าให้ความอบอุ่นบริเวณคอเป็นพิเศษ',
      image: 'https://www.fashionissuestore.com/assets/images/product/1680852996.jpg'
    },
    {
      id: 12,
      name: 'Cardigan ถักลาย Cable',
      price: 1490,
      category: 'Sweater & Cardigan',
      description: 'เสื้อคาร์ดิแกนถักลายเปียสุดคลาสสิก',
      image: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/zoom/34b24f280b7ebe046b12c23dd928f6abd880b3cb_xxl-1.jpg'
    },
    {
      id: 13,
      name: 'V-Neck Sweater สีแดงเบอร์กันดี',
      price: 1190,
      category: 'Sweater & Cardigan',
      description: 'เสื้อสเวตเตอร์คอวี สีสวยสดใส เนื้อผ้านุ่ม',
      image: 'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AM7679s5.jpg?im=Resize,width=750'
    },
    {
      id: 14,
      name: 'เสื้อไหมพรมทรงหลวม',
      price: 1290,
      category: 'Sweater & Cardigan',
      description: 'ไหมพรมทรง Oversized สวมทับเสื้อด้านในได้สบาย',
      image: 'https://down-th.img.susercontent.com/file/th-11134207-7r98v-lowenjtfcq6692'
    },
    {
      id: 15,
      name: 'Cardigan แบบกระดุมหน้า',
      price: 950,
      category: 'Sweater & Cardigan',
      description: 'คาร์ดิแกนผ้าบางสำหรับคลุมไหล่ในห้องแอร์',
      image: 'https://img.ltwebstatic.com/images3_pi/2021/08/07/162831082865f8288fe0f01433c64ba75db032df7a_thumbnail_750x999.jpg'
    },
    {
      id: 16,
      name: 'Thermal Long Sleeve สีดำ',
      price: 690,
      category: 'Base Layer & Heattech',
      description: 'เสื้อลองจอนเก็บความร้อน เหมาะสำหรับใส่ด้านใน',
      image: 'https://freshcleantees.com/cdn/shop/files/7fd8142f7a1492ec82469830ec071c1c55f8f3ee-1500x2000.png?v=1707432340'
    },
    {
      id: 17,
      name: 'Heattech คอวีบางพิเศษ',
      price: 790,
      category: 'Base Layer & Heattech',
      description: 'เสื้อฮีทเทคเนื้อบางเบา แต่ให้ความอบอุ่น',
      image: 'https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/429018/item/goods_08_429018_3x4.jpg?width=494'
    },
    {
      id: 18,
      name: 'ลองจอนขนแกะบุผ้าฟลีซ',
      price: 890,
      category: 'Base Layer & Heattech',
      description: 'เสื้อลองจอนบุผ้าฟลีซด้านในเพิ่มความอุ่นระดับสูง',
      image: 'https://fx.lnwfile.com/_/fx/_raw/rz/x7/tk.jpg'
    },
    {
      id: 19,
      name: 'Base Layer สำหรับออกกำลังกาย',
      price: 990,
      category: 'Base Layer & Heattech',
      description: 'เสื้อเก็บความร้อนสำหรับใส่เล่นกีฬาและออกกำลังกาย',
      image: 'https://inwfile.com/s-p/glt61s.jpg'
    },
    {
      id: 20,
      name: 'เสื้อแขนยาวผ้าขนมิ้งค์',
      price: 750,
      category: 'Base Layer & Heattech',
      description: 'เสื้อผ้าขนมิ้งค์ที่สัมผัสนุ่มและอบอุ่นเป็นพิเศษ',
      image: 'https://down-th.img.susercontent.com/file/64723e56226d2f16441213c3f34773ac'
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container my-5">
      <section className="mb-5 p-4 rounded bg-white shadow-sm">
        <h2 className="mb-4 text-center text-primary fw-bold">👥 Our Team</h2>
        <div className="row justify-content-center">
          {users.map((user) => (
            <UserCard
              key={user.id}
              {...user}
            />
          ))}
        </div>
      </section>

      <hr className="my-5"/>

      <section className="p-4 rounded bg-white shadow-sm">
        <div className="mb-4">
          <h2 className="mb-3 text-center text-primary fw-bold">🛍️ Products</h2>
          <div className="d-flex justify-content-center flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn btn-lg ${
                  selectedCategory === category 
                    ? 'btn-primary shadow' 
                    : 'btn-outline-primary'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="row mt-4">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="alert alert-info text-center mt-4" role="alert">
            <h4 className="alert-heading">🚫 ขออภัย!</h4>
            ไม่มีสินค้าในหมวดหมู่ **{selectedCategory}** ในขณะนี้
          </div>
        )}
      </section>
    </div>
  )
}

export default App