import React from 'react'
import "../footer/footer.scss"
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">

                <div className="footer__logo">
                    <h3>Twogether</h3>
                    <p>Keyfiyyətli və rahat geyimlər — hər gününüz üçün.</p>
                </div>

                <div className="footer__links">
                    <h4>Keçidlər</h4>
                    <ul>
                        <li><a href="/">Ana Səhifə</a></li>
                        <li><a href="/products">Məhsullar</a></li>
                        <li><a href="/about">Haqqımızda</a></li>
                        <li><a href="/contact">Əlaqə</a></li>
                    </ul>
                </div>

                <div className="footer__contact">
                    <h4>Əlaqə</h4>
                    <ul>
                        <li>Email: support@twogether.az</li>
                        <li>Telefon: +994 50 000 00 00</li>
                        <li>Bakı, Azərbaycan</li>
                    </ul>
                </div>

            </div>

            <div className="footer__bottom">
                <p>© 2025 Twogether — Bütün hüquqlar qorunur.</p>
            </div>
        </footer>

    )
}

export default Footer