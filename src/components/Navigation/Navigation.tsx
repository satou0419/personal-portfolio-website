import './navigation.scss'

export default function Navigation(){

    return(

        <nav>
            <img src="./logo.svg" alt="logo"/>
            <ul>                  
                <li>Home</li>
                <li>Project</li>
                <li>Contact</li>
            </ul>
            <section id="theme-preference">
                <div id="toggle-preference">
                    <div id="toggle-circle"></div>
                </div>
            </section>
        </nav>
    )
}