import React from 'react'

function Navbar() {
  return (
    <nav className='navbar'>
    <ul>
        <li><Navlink to="/">Home</Navlink></li>
        <li><Navlink to="/favorites">Favorites</Navlink></li>
        <li><NavLink to="/zodiac/:id">Zodiac Details</NavLink></li>
        <li><NavLink to="/compatibility-test">Compatibility Test</NavLink></li>
        <li><NavLink to="/find-your-zodiac">Find Your Zodiac</NavLink></li>
        <li><NavLink to="/elements">Elements</NavLink></li>
        <li><NavLink to="/zodiac-history">Zodiac History</NavLink></li>
        <li><NavLink to="/zodiac-quiz">Zodiac Quiz</NavLink></li>
        <li><NavLink to="/profile">Profile</NavLink></li>
    </ul>
    </nav>
  )
}

export default Navbar