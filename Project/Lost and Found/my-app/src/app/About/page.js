import styles from "./about.module.css"

export default function AboutUs() {
    return (
        <div className={styles.container}> 
            
       
            <img src="/abbasi.jpeg" className={styles.abbasi} alt="Hamid Abbasi" /> {}
            
            <div className={styles.abbasInfo}>
                  <p><strong>Hamid Abdul Ghaffar Abbasi</strong></p>
                  <p>Founder of Green Recover</p>
            </div>

   
            <img src="/kareem.jpeg" className={styles.kareem} alt="Abdul Kareem" /> {}
            
            <div className={styles.kareemInfo}>
                  <p><strong>Abdul Kareem</strong></p>
                  <p>Co-Founder of Green Recover</p>
            </div>


            <div>
                    <section className={styles.aboutText}>
                <h2>About Our Platform</h2>
                <p>
                    The <strong>Green Recover</strong> portal is a dedicated platform designed to help students, 
                    faculty, and staff recover lost belongings within the <strong>International Islamic University Islamabad (IIUI)</strong> campus.
                </p>
                <p>
                    Our goal is to provide a simple, secure, and efficient way for individuals to report lost items and list 
                    found belongings, ensuring a smooth, organized, and honest process of returning items to their rightful owners.
                </p>
                <p>
                    Whether you have misplaced something during a busy day or found an unattended item in a campus block, cafeteria, 
                    or library, this system enables you to instantly update the necessary details and securely connect with the concerned individuals.
                </p>
                <p>
                    We believe in fostering a responsible, cooperative, and helpful campus community where everyone plays a part 
                    in ensuring lost items find their way back home safely.
                </p>
                <p className={styles.motto}>
                    Lets work together to make IIUI a more connected, secure, and supportive environment for everyone!
                </p>
            </section>
                
            </div>
             
        </div>
    )
}