import type { Attribute, Schema } from '@strapi/strapi';

export interface SectionsContentBlock extends Schema.Component {
  collectionName: 'components_sections_content_blocks';
  info: {
    description: 'A titled content section with optional image';
    displayName: 'Content Block';
  };
  attributes: {
    body: Attribute.RichText;
    ctaHref: Attribute.String;
    ctaLabel: Attribute.String;
    eyebrow: Attribute.String;
    image: Attribute.Media<'images'>;
    title: Attribute.String;
  };
}

export interface SectionsFaqItem extends Schema.Component {
  collectionName: 'components_sections_faq_items';
  info: {
    description: 'Question/answer pair';
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Attribute.Text & Attribute.Required;
    question: Attribute.String & Attribute.Required;
  };
}

export interface SectionsFeature extends Schema.Component {
  collectionName: 'components_sections_features';
  info: {
    description: 'Icon/title/description feature item (e.g. Why Choose Us)';
    displayName: 'Feature';
  };
  attributes: {
    description: Attribute.Text;
    icon: Attribute.String;
    image: Attribute.Media<'images'>;
    title: Attribute.String;
  };
}

export interface SectionsHero extends Schema.Component {
  collectionName: 'components_sections_heroes';
  info: {
    description: 'Page hero: heading, subheading, CTA, image';
    displayName: 'Hero';
  };
  attributes: {
    eyebrow: Attribute.String;
    heading: Attribute.String;
    highlight: Attribute.String;
    image: Attribute.Media<'images'>;
    primaryCtaHref: Attribute.String;
    primaryCtaLabel: Attribute.String;
    secondaryCtaHref: Attribute.String;
    secondaryCtaLabel: Attribute.String;
    subheading: Attribute.Text;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'sections.content-block': SectionsContentBlock;
      'sections.faq-item': SectionsFaqItem;
      'sections.feature': SectionsFeature;
      'sections.hero': SectionsHero;
    }
  }
}
