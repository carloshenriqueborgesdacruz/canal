class Navbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <style>
                nav{
                    background:black;
                    padding:15px;
                    text-align:center;
                }

                nav a{
                    color:white;
                    text-decoration:none;
                    margin:0 15px;
                    font-size:20px;
                }
            </style>

            <nav>
                <a href="../principal/index.html">Início</a>
                <a href="#login">Login</a>
            </nav>
        `;
    }
}

customElements.define("nav-bar", Navbar);