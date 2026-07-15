
import TopNav from "../components/TopNav"

function Portfolio(){

return(
    <>
        <TopNav/>
        <div className="portfolio-container">
            <h1 className="portfolio-heading">
                My Portfolio
            </h1>
            <h2 className="portfolio-secondheading">Personal Information and Skills</h2> 


        <div className="portfolio-section">
            <div className="portfolio-section-left">

                <div className="portfolio-pfp">
                    <img src="/rin.webp" alt="pfp" className="portfolio-pfp-img"/>
                </div>

                <h1 > My Personal Information</h1>
                <p className="personal-text">Name: <span className="personal-items">Juan Gabriel A. Lanuza</span></p> 
                <p className="personal-text">Section: <span className="personal-items">INF233</span></p>
                <p className="personal-text">Age:  <span className="personal-items">21</span></p>
                <p className="personal-text">Email: <span className="personal-items">lanuzaja@students.nu-moa.edu.ph</span></p>
                <p className="personal-text">Address: <span className="personal-items">General Trias Cavite</span></p>
            
                <hr></hr>

                <h2>Likes</h2>
                <p className="personal-text">Anime and Manga</p> 
                <p className="personal-text">Gacha Games</p>
                
                <h2>Hobbies</h2>
                <p className="personal-text">Digital Art</p>
            </div>

            <div className="portfolio-section-right">
                <h1>My Skills</h1>

                <h2 className="skills-text">Programming Skills: </h2>
                <div  className="skills-grid">
                    <div className="skills-card">
                        <p className="skills-items">HTML</p>
                    </div>

                    <div className="skills-card">
                        <p className="skills-items">CSS</p>
                    </div>

                    <div className="skills-card">
                        <p className="skills-items">JavaScript</p>
                    </div>

                    <div className="skills-card">
                        <p className="skills-items">Pyhton</p>
                    </div>
                </div>
                
               <div style={{marginTop:"30px"}}>
                    <h2 className="skills-text">Other Skills:</h2> 
                    <div className="other-skills-grid">
                        <div className="other-skills-card">
                            <p className="skills-items">Digital Art</p>
                        </div>

                        <div className="other-skills-card">
                            <p className="skills-items">Traditional Drawing</p>
                        </div>
                    </div>
               </div>
                
                     
            </div>


            <div className="portfolio-section-extra">
                <div className="portfolio-section-extra-section">
                    <div className="portfolio-section-extra-section-cards">
                            <div className="extra-top-anime">
                            <h2>Cloud Deployment Experience</h2>
                                <div className="extra-top-anime-card">
                                    <img className="extra-cloud-img" src="/digi.png" alt="anime 1"></img>
                                    <img className="extra-cloud2-img" src="/ver.webp" alt="anime 1"></img>
                                </div>

                                <div className="extra-top-anime-card">

                                </div>
                                
                            </div>
                            
                        
                    </div>
                    <div className="portfolio-section-extra-section-cards">
                        <div className="extra-top-anime">
                           

                            <h2>Top 2 Anime</h2>
                                <div className="extra-top-anime-card">
                                    <img className="extra-top-anime-card-img" src="/yurucamp.webp" alt="anime 1"></img>
                                    <img className="extra-top-anime-card-img" src="/bandcry.webp" alt="anime 1"></img>
                                </div>

                                <div className="extra-top-anime-card">

                                </div>
                                
                            </div>

                    </div>
                </div>
            </div>
        </div>
            
        </div>
    </>
    
)
}

export default Portfolio