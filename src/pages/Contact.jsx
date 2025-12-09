import React from 'react'
import "../styles/contact.scss"

const Contact = () => {
    return (
        <section className="contact">
            <div className="container">
                <h2>Bizimlə əlaqə</h2>
                <p>Sualınız və ya təklifiniz varsa, formu doldurun.</p>

                <form className="contact__form" action="#" method="post">
                    <div className="form__row">
                        <label>Ad Soyad</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Adınızı yazın"
                            required
                        />
                    </div>

                    <div className="form__row">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="email@example.com"
                            required
                        />
                    </div>

                    <div className="form__row">
                        <label>Mesaj</label>
                        <textarea
                            name="message"
                            rows="5"
                            placeholder="Mesajınızı yazın"
                            required
                        />
                    </div>

                    <button type="submit" className="contact__submit">Göndər</button>
                </form>
            </div>
        </section>
    )
}


export default Contact
