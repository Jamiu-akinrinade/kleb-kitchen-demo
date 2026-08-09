
import Hero from "../components/sections/Hero";
import RestaurantIntro from "../components/sections/RestaurantIntro";
import FeaturedDishes from "../components/sections/FeaturedDishes";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import RestaurantExperience from "../components/sections/RestaurantExperience";
import LocationPreview from "../components/sections/LocationPreview";
import HomeCTA from "../components/sections/HomeCTA";

function Home() {
  return (
    <>
      <Hero />
      <RestaurantIntro />
      <FeaturedDishes />
      <WhyChooseUs />
      <RestaurantExperience />
      <LocationPreview />
      <HomeCTA />
    </>
  );
}

export default Home;
