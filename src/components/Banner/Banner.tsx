import './banner.scss'

export default function Banner(){

    return(
        <main className='main-banner'>
            <section className='content-banner'>
                
                <section className='banner-info'>
                <h1>Hi, I&apos;m Rey Dante G.Garcia</h1>
                <p>An IT enthusiast that aspires to immerse to the ins and out of front-end developer. Thus, creating compelling websites using creative visuals and handy tools that surpass beyond expectations.</p>

                <div className='banner-btn'>
                    <button>View Project</button>
                    <button>Contact Me</button>
                </div>
            </section>
            <section className='banner-profile'>
                <img src="./profile.jpg" alt=""/>
            </section>
            
            </section>               
        </main>
    )
}