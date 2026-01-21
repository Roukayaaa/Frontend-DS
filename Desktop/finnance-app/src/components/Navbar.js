import React from 'react';

function Navbar() {
  return (<nav class="navbar navbar-expand-lg navbar-light bg-light">
  <a class="navbar-brand" >
    <img src="https://www.agence2web.com/wp-content/uploads/2025/05/logo-Agence2web-1000px.jpg" alt="agence2web logo" style={{height: '40px', marginRight: '10px'}} />
    agence2web
  </a>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarNav">
    <ul class="navbar-nav">
      <li class="nav-item active">
        <a class="nav-link" href="http://localhost:3000/home">Home <span class="sr-only"></span></a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="http://localhost:3000/Application">Application</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="http://localhost:3000/agences">Agences</a>
      </li>
    </ul>
  </div>
</nav>
  );
}

export default Navbar;
