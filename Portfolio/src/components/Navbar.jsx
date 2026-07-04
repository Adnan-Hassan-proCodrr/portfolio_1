
const Navbar = () => {
  return (
    <header>
        {/* logo  */}
        <div className="logo">Logo</div>
        {/* links  */}
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
        {/* button  */}
        <button className="cta-button">Get Started</button>
    </header>
  )
}

export default Navbar