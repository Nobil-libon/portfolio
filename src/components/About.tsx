import { Award, Medal, Trophy } from "lucide-react";

export default function About() {
  return (
    <section className="wrap section" id="about">
      <div className="bio">
        <h2>About Me</h2>
        <div>
          <p>
            I’m a final-year B.Tech student in Artificial Intelligence and Data Science
            at J. J. College of Engineering and Technology in Tiruchirappalli, India.
            I expect to graduate in 2027.
          </p>
          <p>
            I like working across the full stack, from Python services and SQL queries
            to the screens people use. Building DumbWell taught me that a useful AI
            assistant has to find the right document and check who’s allowed to read it.
          </p>
          <p className="education">B.Tech AI &amp; Data Science <span>8.05 CGPA</span></p>
        </div>
      </div>
      <div className="recognition">
        <h3>Achievements &amp; Certifications</h3>
        <ul>
          <li>
            <Medal />
            <div>
              <strong>State-level powerlifting gold</strong>
              <p>Tamil Nadu Powerlifting Association, 2024. Deadlifted 177.5 kg in the 67.5 kg category.</p>
            </div>
          </li>
          <li>
            <Trophy />
            <div>
              <strong>STRIVE Challenge · First overall</strong>
              <p>Completed the endurance challenge at S2T Fitness Studio in 3 minutes 53 seconds in 2024.</p>
            </div>
          </li>
          <li>
            <Award />
            <div>
              <strong>Anthropic certifications</strong>
              <p>Claude 101 and Claude Code</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
