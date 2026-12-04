import HeroSection from '@/components/hero/HeroSection';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import NewArrivalsSection from '@/components/home/NewArrivalsSection';
import EditorialCampaign from '@/components/home/EditorialCampaign';
import BestSellersCarousel from '@/components/home/BestSellersCarousel';
import BrandStatement from '@/components/home/BrandStatement';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <NewArrivalsSection />
      <EditorialCampaign />
      <BestSellersCarousel />
      <BrandStatement />
      <NewsletterSection />
    </>
  );
}
