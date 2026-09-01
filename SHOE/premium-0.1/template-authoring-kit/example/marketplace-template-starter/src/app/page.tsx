'use client';

import {
  contentList,
  contentObject,
  contentText,
  useSiteData,
} from '@/lib/siteDataContext';
import { pageRoute, withBasePath } from '@/lib/utils';

function navigate(pageKey: string) {
  window.location.href = withBasePath(pageRoute(pageKey));
}

export default function HomePage() {
  const siteData = useSiteData();
  const content = contentObject(siteData.content);
  const home = contentObject(content.home);
  const features = contentList(home.features);
  const selectedPages =
    siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ??
    [];

  return (
    <div data-preview-page-key="home">
      <section className="hero" data-design-section="home-hero">
        <div className="hero-copy">
          <p className="eyebrow" data-preview-field-path="home.heroEyebrow">
            {contentText(home.heroEyebrow)}
          </p>
          <h1 data-preview-field-path="home.heroTitle">
            {contentText(home.heroTitle)}
          </h1>
          <p data-preview-field-path="home.heroSummary">
            {contentText(home.heroSummary)}
          </p>
          <div className="cta-row">
            {selectedPages.includes('contact') ? (
              <button
                type="button"
                data-target-page="contact"
                className="button-primary"
                onClick={() => navigate('contact')}
              >
                <span data-preview-field-path="home.primaryCtaLabel">
                  {contentText(home.primaryCtaLabel)}
                </span>
              </button>
            ) : (
              <span
                data-target-page="contact"
                className="button-primary unavailable"
                data-preview-field-path="home.primaryCtaLabel"
              >
                {contentText(home.primaryCtaLabel)}
              </span>
            )}
            {selectedPages.includes('about_us') ? (
              <button
                type="button"
                data-target-page="about_us"
                className="button-secondary"
                onClick={() => navigate('about_us')}
              >
                <span data-preview-field-path="home.secondaryCtaLabel">
                  {contentText(home.secondaryCtaLabel)}
                </span>
              </button>
            ) : (
              <span
                data-target-page="about_us"
                className="button-secondary unavailable"
                data-preview-field-path="home.secondaryCtaLabel"
              >
                {contentText(home.secondaryCtaLabel)}
              </span>
            )}
          </div>
        </div>
        <img
          className="hero-image"
          src={withBasePath(
            contentText(home.bannerImageUrl) || '/placeholder.svg',
          )}
          alt=""
          data-preview-field-path="home.bannerImageUrl"
        />
      </section>

      <section
        className="page-section split"
        data-design-section="home-introduction"
      >
        <div className="split-copy">
          <h2 data-preview-field-path="home.introTitle">
            {contentText(home.introTitle)}
          </h2>
          <p data-preview-field-path="home.introBody">
            {contentText(home.introBody)}
          </p>
        </div>
        <div>
          <h2
            className="section-title"
            data-preview-field-path="home.featuresHeading"
          >
            {contentText(home.featuresHeading)}
          </h2>
          <div className="card-grid" data-preview-list-path="home.features">
            {features.map((rawFeature, index) => {
              const feature = contentObject(rawFeature);
              return (
                <article
                  className="card"
                  key={index}
                  data-preview-item-path={`home.features[${index}]`}
                >
                  <h3 data-preview-field-path={`home.features[${index}].title`}>
                    {contentText(feature.title)}
                  </h3>
                  <p data-preview-field-path={`home.features[${index}].body`}>
                    {contentText(feature.body)}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
