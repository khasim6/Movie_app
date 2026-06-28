import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-links">
        <button type="button" className="social-button" aria-label="Google">
          <FaGoogle />
        </button>
        <button type="button" className="social-button" aria-label="Twitter">
          <FaTwitter />
        </button>
        <button type="button" className="social-button" aria-label="Instagram">
          <FaInstagram />
        </button>
        <button type="button" className="social-button" aria-label="YouTube">
          <FaYoutube />
        </button>
      </div>
      <p>© 2026 Movies App</p>
    </footer>
  )
}

export default Footer
