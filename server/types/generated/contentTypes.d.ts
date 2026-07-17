import type { Attribute, Schema } from '@strapi/strapi';

export interface AdminApiToken extends Schema.CollectionType {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::api-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<''>;
    expiresAt: Attribute.DateTime;
    lastUsedAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Attribute.Relation<
      'admin::api-token',
      'oneToMany',
      'admin::api-token-permission'
    >;
    type: Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Attribute.Required &
      Attribute.DefaultTo<'read-only'>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::api-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Schema.CollectionType {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::api-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    token: Attribute.Relation<
      'admin::api-token-permission',
      'manyToOne',
      'admin::api-token'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::api-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminPermission extends Schema.CollectionType {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Attribute.JSON & Attribute.DefaultTo<{}>;
    conditions: Attribute.JSON & Attribute.DefaultTo<[]>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    properties: Attribute.JSON & Attribute.DefaultTo<{}>;
    role: Attribute.Relation<'admin::permission', 'manyToOne', 'admin::role'>;
    subject: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminRole extends Schema.CollectionType {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'admin::role', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    description: Attribute.String;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Attribute.Relation<
      'admin::role',
      'oneToMany',
      'admin::permission'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<'admin::role', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    users: Attribute.Relation<'admin::role', 'manyToMany', 'admin::user'>;
  };
}

export interface AdminTransferToken extends Schema.CollectionType {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::transfer-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<''>;
    expiresAt: Attribute.DateTime;
    lastUsedAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Attribute.Relation<
      'admin::transfer-token',
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::transfer-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminTransferTokenPermission extends Schema.CollectionType {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::transfer-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    token: Attribute.Relation<
      'admin::transfer-token-permission',
      'manyToOne',
      'admin::transfer-token'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::transfer-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminUser extends Schema.CollectionType {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    blocked: Attribute.Boolean & Attribute.Private & Attribute.DefaultTo<false>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'admin::user', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.Private &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Attribute.Boolean &
      Attribute.Private &
      Attribute.DefaultTo<false>;
    lastname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Attribute.String;
    registrationToken: Attribute.String & Attribute.Private;
    resetPasswordToken: Attribute.String & Attribute.Private;
    roles: Attribute.Relation<'admin::user', 'manyToMany', 'admin::role'> &
      Attribute.Private;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<'admin::user', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    username: Attribute.String;
  };
}

export interface ApiAboutPageAboutPage extends Schema.SingleType {
  collectionName: 'about_pages';
  info: {
    description: 'Content for the About Us page';
    displayName: 'About Page';
    pluralName: 'about-pages';
    singularName: 'about-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::about-page.about-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    features: Attribute.Component<'sections.feature', true>;
    hero: Attribute.Component<'sections.hero'>;
    sections: Attribute.Component<'sections.content-block', true>;
    seoDescription: Attribute.Text;
    seoTitle: Attribute.String;
    story: Attribute.RichText;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::about-page.about-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    yearsOfExperience: Attribute.Integer & Attribute.DefaultTo<40>;
  };
}

export interface ApiAlterationsPageAlterationsPage extends Schema.SingleType {
  collectionName: 'alterations_pages';
  info: {
    description: 'Content for the Alterations landing page';
    displayName: 'Alterations Page';
    pluralName: 'alterations-pages';
    singularName: 'alterations-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::alterations-page.alterations-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    faqs: Attribute.Component<'sections.faq-item', true>;
    fitCta: Attribute.Component<'sections.cta-banner'>;
    galleryImage: Attribute.Component<'sections.image-block'>;
    hero: Attribute.Component<'sections.hero'>;
    processIntroHeading: Attribute.String;
    processIntroText: Attribute.Text;
    processSteps: Attribute.Component<'sections.process-step', true>;
    requestedServices: Attribute.Component<'sections.requested-service', true>;
    seoDescription: Attribute.Text;
    seoTitle: Attribute.String;
    serviceHighlights: Attribute.Component<'sections.feature', true>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::alterations-page.alterations-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    whyChooseUs: Attribute.Component<'sections.content-with-image'>;
  };
}

export interface ApiAppointmentAppointment extends Schema.CollectionType {
  collectionName: 'appointments';
  info: {
    description: 'Booking appointments';
    displayName: 'Appointment';
    pluralName: 'appointments';
    singularName: 'appointment';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::appointment.appointment',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    email: Attribute.Email & Attribute.Required;
    firstName: Attribute.String & Attribute.Required;
    lastName: Attribute.String & Attribute.Required;
    notes: Attribute.Text;
    phone: Attribute.String & Attribute.Required;
    preferredDate: Attribute.Date & Attribute.Required;
    preferredTime: Attribute.String & Attribute.Required;
    serviceType: Attribute.Enumeration<
      [
        'consultation',
        'fitting',
        'alteration',
        'rental',
        'measurement',
        'wedding-consultation'
      ]
    > &
      Attribute.Required;
    smsReminderSent: Attribute.Boolean & Attribute.DefaultTo<false>;
    status: Attribute.Enumeration<
      ['pending', 'confirmed', 'completed', 'cancelled']
    > &
      Attribute.DefaultTo<'pending'>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::appointment.appointment',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiCategoryCategory extends Schema.CollectionType {
  collectionName: 'categories';
  info: {
    description: 'Product categories';
    displayName: 'Category';
    pluralName: 'categories';
    singularName: 'category';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::category.category',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.Text;
    displayOrder: Attribute.Integer & Attribute.DefaultTo<0>;
    image: Attribute.Media<'images'>;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    name: Attribute.String & Attribute.Required;
    products: Attribute.Relation<
      'api::category.category',
      'oneToMany',
      'api::product.product'
    >;
    slug: Attribute.UID<'api::category.category', 'name'> & Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::category.category',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiContactInfoContactInfo extends Schema.SingleType {
  collectionName: 'contact_infos';
  info: {
    description: 'Global business contact details';
    displayName: 'Contact Info';
    pluralName: 'contact-infos';
    singularName: 'contact-info';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    addressLine: Attribute.String;
    businessName: Attribute.String & Attribute.DefaultTo<'Ace Custom Tailors'>;
    city: Attribute.String;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::contact-info.contact-info',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    email: Attribute.Email;
    facebook: Attribute.String;
    hours: Attribute.String;
    instagram: Attribute.String;
    linkedin: Attribute.String;
    mapEmbedUrl: Attribute.Text;
    phone: Attribute.String;
    postalCode: Attribute.String;
    state: Attribute.String;
    twitter: Attribute.String;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::contact-info.contact-info',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiCustomDressesPageCustomDressesPage
  extends Schema.SingleType {
  collectionName: 'custom_dresses_pages';
  info: {
    description: 'Content for the Custom Dresses (Women) landing page';
    displayName: 'Custom Dresses Page';
    pluralName: 'custom-dresses-pages';
    singularName: 'custom-dresses-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    consultationBanner: Attribute.Component<'sections.cta-banner'>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::custom-dresses-page.custom-dresses-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    fabrics: Attribute.Component<'sections.fabric', true>;
    faqs: Attribute.Component<'sections.faq-item', true>;
    features: Attribute.Component<'sections.feature', true>;
    galleryImage: Attribute.Component<'sections.image-block'>;
    hero: Attribute.Component<'sections.hero'>;
    intro: Attribute.Component<'sections.content-with-image'>;
    processSteps: Attribute.Component<'sections.process-step', true>;
    sections: Attribute.Component<'sections.content-block', true>;
    seoDescription: Attribute.Text;
    seoTitle: Attribute.String;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::custom-dresses-page.custom-dresses-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    whyChooseBackground: Attribute.Media<'images'>;
    whyChooseEyebrow: Attribute.String;
    whyChooseTitle: Attribute.String;
  };
}

export interface ApiCustomSuitsPageCustomSuitsPage extends Schema.SingleType {
  collectionName: 'custom_suits_pages';
  info: {
    description: 'Content for the Custom Made Suits landing page';
    displayName: 'Custom Suits Page';
    pluralName: 'custom-suits-pages';
    singularName: 'custom-suits-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    consultationBanner: Attribute.Component<'sections.cta-banner'>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::custom-suits-page.custom-suits-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    fabrics: Attribute.Component<'sections.fabric', true>;
    faqs: Attribute.Component<'sections.faq-item', true>;
    features: Attribute.Component<'sections.feature', true>;
    galleryImage: Attribute.Component<'sections.image-block'>;
    hero: Attribute.Component<'sections.hero'>;
    intro: Attribute.Component<'sections.content-with-image'>;
    processSteps: Attribute.Component<'sections.process-step', true>;
    sections: Attribute.Component<'sections.content-block', true>;
    seoDescription: Attribute.Text;
    seoTitle: Attribute.String;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::custom-suits-page.custom-suits-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    whyChooseBackground: Attribute.Media<'images'>;
    whyChooseEyebrow: Attribute.String;
    whyChooseTitle: Attribute.String;
  };
}

export interface ApiFaqFaq extends Schema.SingleType {
  collectionName: 'faqs';
  info: {
    description: 'Global FAQ list shown across the site';
    displayName: 'FAQ';
    pluralName: 'faqs';
    singularName: 'faq';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'api::faq.faq', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    items: Attribute.Component<'sections.faq-item', true>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<'api::faq.faq', 'oneToOne', 'admin::user'> &
      Attribute.Private;
  };
}

export interface ApiLeadInquiryLeadInquiry extends Schema.CollectionType {
  collectionName: 'lead_inquiries';
  info: {
    description: 'Contact form / lead submissions';
    displayName: 'Lead Inquiry';
    pluralName: 'lead-inquiries';
    singularName: 'lead-inquiry';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::lead-inquiry.lead-inquiry',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    email: Attribute.Email & Attribute.Required;
    message: Attribute.Text & Attribute.Required;
    name: Attribute.String & Attribute.Required;
    phone: Attribute.String;
    serviceInterest: Attribute.String;
    source: Attribute.String & Attribute.DefaultTo<'contact-form'>;
    status: Attribute.Enumeration<['new', 'contacted', 'closed']> &
      Attribute.DefaultTo<'new'>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::lead-inquiry.lead-inquiry',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiMadeToMeasurePageMadeToMeasurePage
  extends Schema.SingleType {
  collectionName: 'made_to_measure_pages';
  info: {
    description: 'Content for the Made to Measure landing page';
    displayName: 'Made To Measure Page';
    pluralName: 'made-to-measure-pages';
    singularName: 'made-to-measure-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    consultationBanner: Attribute.Component<'sections.cta-banner'>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::made-to-measure-page.made-to-measure-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    fabrics: Attribute.Component<'sections.fabric', true>;
    faqs: Attribute.Component<'sections.faq-item', true>;
    features: Attribute.Component<'sections.feature', true>;
    galleryImage: Attribute.Component<'sections.image-block'>;
    hero: Attribute.Component<'sections.hero'>;
    intro: Attribute.Component<'sections.content-with-image'>;
    processSteps: Attribute.Component<'sections.process-step', true>;
    sections: Attribute.Component<'sections.content-block', true>;
    seoDescription: Attribute.Text;
    seoTitle: Attribute.String;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::made-to-measure-page.made-to-measure-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    whyChooseBackground: Attribute.Media<'images'>;
    whyChooseEyebrow: Attribute.String;
    whyChooseTitle: Attribute.String;
  };
}

export interface ApiOrderOrder extends Schema.CollectionType {
  collectionName: 'orders';
  info: {
    description: 'Customer orders (checkout / payment / confirmation)';
    displayName: 'Order';
    pluralName: 'orders';
    singularName: 'order';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    billingAddress: Attribute.JSON;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::order.order',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    customerEmail: Attribute.Email & Attribute.Required;
    customerName: Attribute.String & Attribute.Required;
    customerPhone: Attribute.String;
    items: Attribute.JSON & Attribute.Required;
    notes: Attribute.Text;
    orderNumber: Attribute.String & Attribute.Required & Attribute.Unique;
    orderStatus: Attribute.Enumeration<
      [
        'placed',
        'confirmed',
        'in-production',
        'shipped',
        'delivered',
        'cancelled'
      ]
    > &
      Attribute.DefaultTo<'placed'>;
    paymentMethod: Attribute.String;
    paymentStatus: Attribute.Enumeration<
      ['pending', 'paid', 'failed', 'refunded']
    > &
      Attribute.DefaultTo<'pending'>;
    shippingAddress: Attribute.JSON;
    shippingFee: Attribute.Decimal & Attribute.DefaultTo<0>;
    subtotal: Attribute.Decimal & Attribute.DefaultTo<0>;
    tax: Attribute.Decimal & Attribute.DefaultTo<0>;
    total: Attribute.Decimal & Attribute.Required & Attribute.DefaultTo<0>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::order.order',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiProductProduct extends Schema.CollectionType {
  collectionName: 'products';
  info: {
    description: 'Shop products';
    displayName: 'Product';
    pluralName: 'products';
    singularName: 'product';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    category: Attribute.Relation<
      'api::product.product',
      'manyToOne',
      'api::category.category'
    >;
    colors: Attribute.JSON;
    compareAtPrice: Attribute.Decimal;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::product.product',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.RichText;
    descriptionTab: Attribute.RichText;
    fabricDetail: Attribute.String;
    fabricOptions: Attribute.JSON;
    fabricSwatches: Attribute.Component<'sections.fabric', true>;
    fabricTab: Attribute.RichText;
    fits: Attribute.JSON;
    images: Attribute.Media<'images', true>;
    instructionTab: Attribute.RichText;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    isCustomizable: Attribute.Boolean & Attribute.DefaultTo<false>;
    isFeatured: Attribute.Boolean & Attribute.DefaultTo<false>;
    name: Attribute.String & Attribute.Required;
    pattern: Attribute.String;
    price: Attribute.Decimal & Attribute.Required & Attribute.DefaultTo<0>;
    productType: Attribute.String & Attribute.DefaultTo<'Formal Suit'>;
    publishedAt: Attribute.DateTime;
    rating: Attribute.Decimal &
      Attribute.SetMinMax<
        {
          max: 5;
          min: 0;
        },
        number
      > &
      Attribute.DefaultTo<5>;
    relatedProducts: Attribute.Relation<
      'api::product.product',
      'oneToMany',
      'api::product.product'
    >;
    reviewCount: Attribute.Integer & Attribute.DefaultTo<0>;
    salePrice: Attribute.Decimal;
    seoDescription: Attribute.Text;
    seoTitle: Attribute.String;
    shippingTab: Attribute.RichText;
    shortDescription: Attribute.Text;
    sizes: Attribute.JSON;
    slug: Attribute.UID<'api::product.product', 'name'> & Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::product.product',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiRentalOrderRentalOrder extends Schema.CollectionType {
  collectionName: 'rental_orders';
  info: {
    description: 'Tuxedo rental enquiries';
    displayName: 'Rental Order';
    pluralName: 'rental-orders';
    singularName: 'rental-order';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    accessories: Attribute.JSON;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::rental-order.rental-order',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    customerEmail: Attribute.Email & Attribute.Required;
    customerName: Attribute.String & Attribute.Required;
    customerPhone: Attribute.String;
    eventDate: Attribute.Date;
    eventType: Attribute.Enumeration<
      ['wedding', 'prom', 'gala', 'corporate', 'other']
    >;
    measurements: Attribute.JSON;
    rentalEndDate: Attribute.Date;
    rentalStartDate: Attribute.Date;
    shirtStyle: Attribute.String;
    status: Attribute.Enumeration<
      ['new', 'confirmed', 'returned', 'cancelled']
    > &
      Attribute.DefaultTo<'new'>;
    tuxedoStyle: Attribute.String;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::rental-order.rental-order',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiSuitBuildOrderSuitBuildOrder extends Schema.CollectionType {
  collectionName: 'suit_build_orders';
  info: {
    description: 'Custom suit builder orders';
    displayName: 'Suit Build Order';
    pluralName: 'suit-build-orders';
    singularName: 'suit-build-order';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    additionalNotes: Attribute.Text;
    buttons: Attribute.String & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::suit-build-order.suit-build-order',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    customerEmail: Attribute.Email & Attribute.Required;
    customerName: Attribute.String & Attribute.Required;
    customerPhone: Attribute.String;
    fabric: Attribute.String & Attribute.Required;
    fit: Attribute.String & Attribute.Required;
    lapel: Attribute.String & Attribute.Required;
    lining: Attribute.String & Attribute.Required;
    measurements: Attribute.JSON;
    status: Attribute.Enumeration<
      ['new', 'in-progress', 'completed', 'cancelled']
    > &
      Attribute.DefaultTo<'new'>;
    style: Attribute.String & Attribute.Required;
    totalPrice: Attribute.Decimal & Attribute.DefaultTo<0>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::suit-build-order.suit-build-order',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiTestimonialTestimonial extends Schema.CollectionType {
  collectionName: 'testimonials';
  info: {
    description: 'Customer testimonials';
    displayName: 'Testimonial';
    pluralName: 'testimonials';
    singularName: 'testimonial';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::testimonial.testimonial',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    customerName: Attribute.String & Attribute.Required;
    displayOrder: Attribute.Integer & Attribute.DefaultTo<0>;
    isApproved: Attribute.Boolean & Attribute.DefaultTo<false>;
    location: Attribute.String;
    rating: Attribute.Integer &
      Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Attribute.DefaultTo<5>;
    reviewText: Attribute.Text & Attribute.Required;
    source: Attribute.String & Attribute.DefaultTo<'Website'>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::testimonial.testimonial',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiWeddingPackageWeddingPackage extends Schema.CollectionType {
  collectionName: 'wedding_packages';
  info: {
    description: 'Wedding group packages';
    displayName: 'Wedding Package';
    pluralName: 'wedding-packages';
    singularName: 'wedding-package';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::wedding-package.wedding-package',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.Text;
    image: Attribute.Media<'images'>;
    includes: Attribute.JSON;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    minGroupSize: Attribute.Integer & Attribute.DefaultTo<1>;
    name: Attribute.String & Attribute.Required;
    pricePerPerson: Attribute.Decimal &
      Attribute.Required &
      Attribute.DefaultTo<0>;
    slug: Attribute.UID<'api::wedding-package.wedding-package', 'name'> &
      Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::wedding-package.wedding-package',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiWeddingSuitsPageWeddingSuitsPage extends Schema.SingleType {
  collectionName: 'wedding_suits_pages';
  info: {
    description: 'Content for the Wedding Suits landing page';
    displayName: 'Wedding Suits Page';
    pluralName: 'wedding-suits-pages';
    singularName: 'wedding-suits-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    consultationBanner: Attribute.Component<'sections.cta-banner'>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::wedding-suits-page.wedding-suits-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    faqs: Attribute.Component<'sections.faq-item', true>;
    features: Attribute.Component<'sections.feature', true>;
    galleryImage: Attribute.Component<'sections.image-block'>;
    hero: Attribute.Component<'sections.hero'>;
    intro: Attribute.Component<'sections.content-with-image'>;
    processSteps: Attribute.Component<'sections.process-step', true>;
    promise: Attribute.Component<'sections.quote'>;
    sections: Attribute.Component<'sections.content-block', true>;
    seoDescription: Attribute.Text;
    seoTitle: Attribute.String;
    shopByCategoryTitle: Attribute.String;
    shopCategories: Attribute.Component<'sections.category-tile', true>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::wedding-suits-page.wedding-suits-page',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    whyChooseBackground: Attribute.Media<'images'>;
    whyChooseEyebrow: Attribute.String;
    whyChooseTitle: Attribute.String;
  };
}

export interface PluginContentReleasesRelease extends Schema.CollectionType {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    name: Attribute.String & Attribute.Required;
    releasedAt: Attribute.DateTime;
    scheduledAt: Attribute.DateTime;
    status: Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Attribute.Required;
    timezone: Attribute.String;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Schema.CollectionType {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Attribute.String & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::content-releases.release-action',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    entry: Attribute.Relation<
      'plugin::content-releases.release-action',
      'morphToOne'
    >;
    isEntryValid: Attribute.Boolean;
    locale: Attribute.String;
    release: Attribute.Relation<
      'plugin::content-releases.release-action',
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Attribute.Enumeration<['publish', 'unpublish']> & Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::content-releases.release-action',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginI18NLocale extends Schema.CollectionType {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Attribute.String & Attribute.Unique;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::i18n.locale',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    name: Attribute.String &
      Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::i18n.locale',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUploadFile extends Schema.CollectionType {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Attribute.String;
    caption: Attribute.String;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::upload.file',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    ext: Attribute.String;
    folder: Attribute.Relation<
      'plugin::upload.file',
      'manyToOne',
      'plugin::upload.folder'
    > &
      Attribute.Private;
    folderPath: Attribute.String &
      Attribute.Required &
      Attribute.Private &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    formats: Attribute.JSON;
    hash: Attribute.String & Attribute.Required;
    height: Attribute.Integer;
    mime: Attribute.String & Attribute.Required;
    name: Attribute.String & Attribute.Required;
    previewUrl: Attribute.String;
    provider: Attribute.String & Attribute.Required;
    provider_metadata: Attribute.JSON;
    related: Attribute.Relation<'plugin::upload.file', 'morphToMany'>;
    size: Attribute.Decimal & Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::upload.file',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    url: Attribute.String & Attribute.Required;
    width: Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Schema.CollectionType {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Attribute.Relation<
      'plugin::upload.folder',
      'oneToMany',
      'plugin::upload.folder'
    >;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::upload.folder',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    files: Attribute.Relation<
      'plugin::upload.folder',
      'oneToMany',
      'plugin::upload.file'
    >;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    parent: Attribute.Relation<
      'plugin::upload.folder',
      'manyToOne',
      'plugin::upload.folder'
    >;
    path: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    pathId: Attribute.Integer & Attribute.Required & Attribute.Unique;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::upload.folder',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Schema.CollectionType {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    role: Attribute.Relation<
      'plugin::users-permissions.permission',
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole extends Schema.CollectionType {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.String;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    type: Attribute.String & Attribute.Unique;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    users: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser extends Schema.CollectionType {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Attribute.Boolean & Attribute.DefaultTo<false>;
    confirmationToken: Attribute.String & Attribute.Private;
    confirmed: Attribute.Boolean & Attribute.DefaultTo<false>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.user',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Attribute.String;
    resetPasswordToken: Attribute.String & Attribute.Private;
    role: Attribute.Relation<
      'plugin::users-permissions.user',
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.user',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    username: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface ContentTypes {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::about-page.about-page': ApiAboutPageAboutPage;
      'api::alterations-page.alterations-page': ApiAlterationsPageAlterationsPage;
      'api::appointment.appointment': ApiAppointmentAppointment;
      'api::category.category': ApiCategoryCategory;
      'api::contact-info.contact-info': ApiContactInfoContactInfo;
      'api::custom-dresses-page.custom-dresses-page': ApiCustomDressesPageCustomDressesPage;
      'api::custom-suits-page.custom-suits-page': ApiCustomSuitsPageCustomSuitsPage;
      'api::faq.faq': ApiFaqFaq;
      'api::lead-inquiry.lead-inquiry': ApiLeadInquiryLeadInquiry;
      'api::made-to-measure-page.made-to-measure-page': ApiMadeToMeasurePageMadeToMeasurePage;
      'api::order.order': ApiOrderOrder;
      'api::product.product': ApiProductProduct;
      'api::rental-order.rental-order': ApiRentalOrderRentalOrder;
      'api::suit-build-order.suit-build-order': ApiSuitBuildOrderSuitBuildOrder;
      'api::testimonial.testimonial': ApiTestimonialTestimonial;
      'api::wedding-package.wedding-package': ApiWeddingPackageWeddingPackage;
      'api::wedding-suits-page.wedding-suits-page': ApiWeddingSuitsPageWeddingSuitsPage;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
