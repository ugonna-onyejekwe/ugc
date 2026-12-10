import AboutTheCEO from "./_components/AboutTheCEO"
import GlobalFocus from "./_components/GlobalFocus"
import GreatAchievements from "./_components/GreatAchievements"
import OurMissionAndVision from "./_components/our-mission-and-vision"
import OurStory from "./_components/our-story"
import OurHistory from "./_components/ourHistory"

const AboutUsPage = () => {
  return (
    <div>
      <OurStory />

      {/* Our Mission & Vision */}
      <OurMissionAndVision />

      {/* our history */}
      <OurHistory />

      {/* global focus */}
      <GlobalFocus />

      {/* About the CEO */}
      <AboutTheCEO />

      {/* our sucess Case */}
      <GreatAchievements />
    </div>
  )
}

export default AboutUsPage
