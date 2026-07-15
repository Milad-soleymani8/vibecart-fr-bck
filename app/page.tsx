import Footer from "@/components/Footer";
import BannerCarousel from "@/components/home/BannerCarousel";
import BestSellers from "@/components/home/BestSellers";
import BlogImages from "@/components/home/BlogImages";
import CrazyDeals from "@/components/home/CrazyDeals";
import LuxuryCategories from "@/components/home/LuxuryCategories";
import ReviewCarousel from "@/components/home/ReviewCarousel";
import SpecialCombos from "@/components/home/SpecialCombos";
import WhyVibecart from "@/components/home/WhyVibecart";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background md:pb-0">
      <main className="flex-1" />
      <BannerCarousel />
      <SpecialCombos />
      <BestSellers />
      <LuxuryCategories />
      <CrazyDeals />
      <WhyVibecart />
      <ReviewCarousel />
      <BlogImages />
    </div>
  );
}
