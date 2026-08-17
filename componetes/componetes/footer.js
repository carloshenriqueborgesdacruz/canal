class Footer extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer style="
                background:black;
                color:white;
                text-align:center;
                padding:15px;
                margin-top:20px;
                width:100%;
            ">
                © 2026 Slashdog_0
            </footer>
        `;
    }
}

customElements.define("footer-site", Footer);