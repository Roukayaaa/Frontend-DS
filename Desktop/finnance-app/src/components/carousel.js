import React from 'react';

function Carousel() {
  return (
    <div id="carouselExampleSlidesOnly" className="carousel slide" data-ride="carousel">
      <div className="carousel-inner" style={{maxHeight: '566px', overflow: 'hidden'}}>
        <div className="carousel-item active">
          <img className="d-block w-100" src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800" alt="First slide" />
        </div>
      </div>
    </div>
  );
}
export default Carousel;