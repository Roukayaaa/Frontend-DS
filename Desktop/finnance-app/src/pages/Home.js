import React from 'react';
import Carousel from '../components/carousel';
import { ChatBot } from '../components/ChatBot';

function Home() {
  return (
    <div className="Home">
      <Carousel />
      <ChatBot/>
    </div>
  );
}

export default Home;
