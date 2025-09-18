import type { Schema, Struct } from '@strapi/strapi';

export interface LandingLandingCover extends Struct.ComponentSchema {
  collectionName: 'components_landing_landing_covers';
  info: {
    displayName: 'Landing Cover';
  };
  attributes: {
    landingHeroImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    landingHeroText: Schema.Attribute.Text;
    landingHeroTitle: Schema.Attribute.String;
  };
}

export interface LandingLandingPage extends Struct.ComponentSchema {
  collectionName: 'components_landing_landing_pages';
  info: {
    displayName: 'Landing Info Card';
  };
  attributes: {
    landingImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    landingInfoText: Schema.Attribute.Blocks;
    landingInfoTitle: Schema.Attribute.String;
  };
}

export interface OrderOrderItem extends Struct.ComponentSchema {
  collectionName: 'components_order_order_items';
  info: {
    displayName: 'Order Item';
  };
  attributes: {
    description: Schema.Attribute.String;
    entries: Schema.Attribute.Integer;
    experienceDocumentId: Schema.Attribute.String;
    name: Schema.Attribute.String;
    price: Schema.Attribute.Integer;
    quantity: Schema.Attribute.Integer;
    slug: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<['Sweepstakes', 'Fixed Price']>;
  };
}

export interface TypeFixedPricing extends Struct.ComponentSchema {
  collectionName: 'components_type_fixed_pricings';
  info: {
    displayName: 'Fixed Price';
  };
  attributes: {
    price: Schema.Attribute.Integer;
    quantity: Schema.Attribute.Integer;
  };
}

export interface TypeSweepstakesPricing extends Struct.ComponentSchema {
  collectionName: 'components_type_sweepstakes_pricings';
  info: {
    displayName: 'Sweepstakes';
  };
  attributes: {
    endDate: Schema.Attribute.DateTime;
    free_entry: Schema.Attribute.Relation<
      'oneToOne',
      'api::free-entry.free-entry'
    >;
    priceDescription1: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Donate US$10 to receive 20 chances to win.'>;
    priceDescription2: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Donate US$25 to receive 50chances to win.'>;
    priceDescription3: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Donate US$50 to receive 200 chances to win.'>;
    priceDescription4: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Donate US$100 to receive 400 chances to win.'>;
    priceEntry1: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<20>;
    priceEntry2: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<50>;
    priceEntry3: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<200>;
    priceEntry4: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<400>;
    priceOption1: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<10>;
    priceOption2: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<25>;
    priceOption3: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<50>;
    priceOption4: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<100>;
    startDate: Schema.Attribute.DateTime;
  };
}

export interface WinnerSweepstakesWinners extends Struct.ComponentSchema {
  collectionName: 'components_winner_sweepstakes_winners';
  info: {
    displayName: 'Sweepstakes Winners';
  };
  attributes: {
    users_permissions_users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
    winnerImages: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'landing.landing-cover': LandingLandingCover;
      'landing.landing-page': LandingLandingPage;
      'order.order-item': OrderOrderItem;
      'type.fixed-pricing': TypeFixedPricing;
      'type.sweepstakes-pricing': TypeSweepstakesPricing;
      'winner.sweepstakes-winners': WinnerSweepstakesWinners;
    }
  }
}
