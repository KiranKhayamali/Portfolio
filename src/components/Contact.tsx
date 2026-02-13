import {
    FaPhone,
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaTwitter
} from 'react-icons/fa';

export default function Contact() {
    return (
        <div className="contact">
            <h2>#Contact Me</h2>
            <form className="contact-form">
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <input type="text" placeholder="Subject" required />
                <textarea placeholder="Your Message" required></textarea>
                <button type="submit">Send Message</button>
            </form>
            <p>Feel free to reach out to me for any project collaborations, job opportunities, or just to say hi! </p>
            <h3>You can also contact me via:</h3>
            <ul className="contact-info">
                <li>
                    <a href="tel:+9779845748352" className='icon-link'>
                        <FaPhone className="contact-icon" />
                    </a>
                    <div>
                        <span className='contact-label'>Phone:</span>
                        <span className='contact-value'>+977 9845748352</span>
                    </div> 
                </li>
                <li>
                    <a href="mailto:kirankhayamali@gmail.com" className='icon-link'>
                        <FaEnvelope className="contact-icon" />
                    </a>
                    <div>
                        <span className='contact-label'>Email:</span>
                        <a href="mailto:kirankhayamali@gmail.com" className='contact-value'>kirankhayamali@gmail.com</a>
                    </div>
                </li>
                <li>
                    <a href="https://github.com/kiranKhayamali" target="_blank" rel="noopener noreferrer" className='icon-link'>
                        <FaGithub className="contact-icon" />
                    </a>
                    <div>
                        <span className='contact-label'>GitHub:</span>
                        <a href="https://github.com/kiranKhayamali" target="_blank" rel="noopener noreferrer" className='contact-value'>@kiranKhayamali</a>
                    </div>
                </li>
                <li>
                    <a href="https://www.linkedin.com/in/kiran-khayamali-95a9a4282/" target="_blank" rel="noopener noreferrer" className='icon-link'>
                        <FaLinkedin className="contact-icon" />
                    </a>
                    <div>
                        <span className='contact-label'>LinkedIn:</span>
                        <a href="https://www.linkedin.com/in/kiran-khayamali-95a9a4282/" target="_blank" rel="noopener noreferrer" className='contact-value'>@kiran-khayamali</a>
                    </div>
                </li>
                <li>
                    <a href="https://x.com/Ashura2059" target="_blank" rel="noopener noreferrer" className='icon-link'>
                        <FaTwitter className="contact-icon" />
                    </a>
                    <div>
                        <span className='contact-label'>X/Twitter:</span>
                        <a href="https://x.com/Ashura2059" target="_blank" rel="noopener noreferrer" className='contact-value'>@kiran_khayamali</a>
                    </div>
                </li>
            </ul>
        </div>
    )
}