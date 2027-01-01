import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://premium-iol.maranoeye.com';
  const lastModified = new Date('2027-01-01');

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}/assets/images/vivity_hero.jpg`,
        `${baseUrl}/assets/images/Marano-1777328574709.jpg`,
        `${baseUrl}/assets/images/Raouf.jpg`,
        `${baseUrl}/assets/images/lensar_ally_system.png`,
      ],
    },
    {
      url: `${baseUrl}/livingston-cataract-surgery`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/assets/images/vivity_hero.jpg`,
        `${baseUrl}/assets/images/Marano-1777328574709.jpg`,
        `${baseUrl}/assets/images/Raouf.jpg`,
      ],
    },
    {
      url: `${baseUrl}/denville-cataract-surgery`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/assets/images/vivity_hero.jpg`,
        `${baseUrl}/assets/images/Marano-1777328574709.jpg`,
        `${baseUrl}/assets/images/Raouf.jpg`,
      ],
    },
    {
      url: `${baseUrl}/newark-cataract-surgery`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/assets/images/vivity_hero.jpg`,
        `${baseUrl}/assets/images/Marano-1777328574709.jpg`,
        `${baseUrl}/assets/images/Raouf.jpg`,
      ],
    },
    {
      url: `${baseUrl}/clareon-vivity`,
      lastModified: new Date('2027-01-01'),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/assets/images/vivity_iol_real.jpg`,
        `${baseUrl}/assets/images/day_driving_pro.jpg`,
        `${baseUrl}/assets/images/sharp_day_intermediate_pro.jpg`,
        `${baseUrl}/assets/images/vivity_night_pro.jpg`,
      ],
    },
    {
      url: `${baseUrl}/panoptix-pro`,
      lastModified: new Date('2027-01-01'),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/assets/images/panoptix_iol_real.jpg`,
        `${baseUrl}/assets/images/day_driving_pro.jpg`,
        `${baseUrl}/assets/images/sharp_day_intermediate_pro.jpg`,
        `${baseUrl}/assets/images/panoptix_night_pro_v2.jpg`,
      ],
    },
    {
      url: `${baseUrl}/tecnis-puresee`,
      lastModified: new Date('2027-01-01'),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        `${baseUrl}/assets/images/puresee_iol_real.jpg`,
        `${baseUrl}/assets/images/day_driving_pro.jpg`,
        `${baseUrl}/assets/images/sharp_day_intermediate_pro.jpg`,
        `${baseUrl}/assets/images/vivity_night_pro.jpg`,
      ],
    },
    {
      url: `${baseUrl}/compare-premium-iols`,
      lastModified: new Date('2027-01-01'),
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [
        `${baseUrl}/assets/images/vivity_iol_real.jpg`,
        `${baseUrl}/assets/images/panoptix_iol_real.jpg`,
        `${baseUrl}/assets/images/puresee_iol_real.jpg`,
        `${baseUrl}/assets/images/monofocal_iol_real.jpg`,
      ],
    },
    {
      url: `${baseUrl}/cataract-surgery-cost-medicare`,
      lastModified: new Date('2027-01-01'),
      changeFrequency: 'weekly',
      priority: 0.95,
      images: [`${baseUrl}/assets/images/vivity_hero.jpg`],
    },
    {
      url: `${baseUrl}/cataract-education`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [
        `${baseUrl}/assets/images/day_driving_pro.jpg`,
        `${baseUrl}/assets/images/sharp_day_intermediate_pro.jpg`,
      ],
    },
  ];
}
