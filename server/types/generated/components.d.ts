import type { Attribute, Schema } from '@strapi/strapi';

export interface SectionsCategoryTile extends Schema.Component {
  collectionName: 'components_sections_category_tiles';
  info: {
    description: 'Shop-by-category tile: label + image + optional link';
    displayName: 'Category Tile';
  };
  attributes: {
    href: Attribute.String;
    image: Attribute.Media<'images'>;
    label: Attribute.String & Attribute.Required;
  };
}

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

export interface SectionsContentWithImage extends Schema.Component {
  collectionName: 'components_sections_content_with_images';
  info: {
    description: 'Text block (eyebrow, title, paragraphs, stats) beside an image';
    displayName: 'Content With Image';
  };
  attributes: {
    eyebrow: Attribute.String;
    image: Attribute.Media<'images'>;
    imagePosition: Attribute.Enumeration<['left', 'right']> &
      Attribute.DefaultTo<'right'>;
    paragraphs: Attribute.JSON;
    stats: Attribute.Component<'sections.stat', true>;
    title: Attribute.String;
  };
}

export interface SectionsCtaBanner extends Schema.Component {
  collectionName: 'components_sections_cta_banners';
  info: {
    description: 'Consultation / call-to-action banner with image';
    displayName: 'CTA Banner';
  };
  attributes: {
    buttonHref: Attribute.String;
    buttonText: Attribute.String;
    description: Attribute.Text;
    image: Attribute.Media<'images'>;
    subtitle: Attribute.String;
    title: Attribute.String;
  };
}

export interface SectionsFabric extends Schema.Component {
  collectionName: 'components_sections_fabrics';
  info: {
    description: 'A fabric swatch: name, subtitle, image';
    displayName: 'Fabric';
  };
  attributes: {
    image: Attribute.Media<'images'>;
    name: Attribute.String & Attribute.Required;
    subtitle: Attribute.String;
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
    backgroundImage: Attribute.Media<'images'>;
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

export interface SectionsImageBlock extends Schema.Component {
  collectionName: 'components_sections_image_blocks';
  info: {
    description: 'A single full-width image / gallery banner';
    displayName: 'Image Block';
  };
  attributes: {
    alt: Attribute.String;
    image: Attribute.Media<'images'>;
  };
}

export interface SectionsProcessStep extends Schema.Component {
  collectionName: 'components_sections_process_steps';
  info: {
    description: 'A numbered step in a How It Works / Process timeline';
    displayName: 'Process Step';
  };
  attributes: {
    description: Attribute.Text;
    image: Attribute.Media<'images'>;
    stepNumber: Attribute.String;
    title: Attribute.String & Attribute.Required;
  };
}

export interface SectionsQuote extends Schema.Component {
  collectionName: 'components_sections_quotes';
  info: {
    description: 'Heading + quote block (e.g. Our Promise)';
    displayName: 'Quote';
  };
  attributes: {
    heading: Attribute.String;
    image: Attribute.Media<'images'>;
    quote: Attribute.Text;
  };
}

export interface SectionsRequestedService extends Schema.Component {
  collectionName: 'components_sections_requested_services';
  info: {
    description: 'A titled service group with an image and a list of service items';
    displayName: 'Requested Service Group';
  };
  attributes: {
    description: Attribute.Text;
    image: Attribute.Media<'images'>;
    imageAlt: Attribute.String;
    items: Attribute.JSON;
    title: Attribute.String & Attribute.Required;
  };
}

export interface SectionsStat extends Schema.Component {
  collectionName: 'components_sections_stats';
  info: {
    description: 'A number + label stat (e.g. 10K+ Happy Customers)';
    displayName: 'Stat';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    number: Attribute.String & Attribute.Required;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'sections.category-tile': SectionsCategoryTile;
      'sections.content-block': SectionsContentBlock;
      'sections.content-with-image': SectionsContentWithImage;
      'sections.cta-banner': SectionsCtaBanner;
      'sections.fabric': SectionsFabric;
      'sections.faq-item': SectionsFaqItem;
      'sections.feature': SectionsFeature;
      'sections.hero': SectionsHero;
      'sections.image-block': SectionsImageBlock;
      'sections.process-step': SectionsProcessStep;
      'sections.quote': SectionsQuote;
      'sections.requested-service': SectionsRequestedService;
      'sections.stat': SectionsStat;
    }
  }
}
