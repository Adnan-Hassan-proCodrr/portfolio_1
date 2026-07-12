import Button from "./Button"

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
        <Button text="Get Started"/>
    </header>
  )
}

export default Navbar