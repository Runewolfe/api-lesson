// create the type for our responses

export interface SpotifyErrorOutput {
  error: {
    status: number;
    message: string;
  };
}

export interface GetAccessTokenOutput {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface GetSeveralArtistOutput {
  artists: Artist[];
}

export interface Artist {
  external_urls: {
    spotify: string;
  };
  followers: {
    href: string;
    total: number;
  };
  genres: string[];
  href: string;
  id: string;
  images: {
    url: string;
    height: number;
    width: number;
  };
  name: string;
  populatiry: number;
  type: string;
  uri: string;
}

export interface PlaylistItems {
  "href": string;
  "limit": number;
  "next": string;
  "offset": number;
  "previous": string;
  "total": number;
  "items": [
    {
      "added_at": "string";
      "added_by": {
        "external_urls": { "spotify": "string" };
        "href": "string";
        "id": "string";
        "type": "user";
        "uri": "string";
      };
      "is_local": boolean;
      "track": {
        "album": {
          "album_type": string;
          "total_tracks": number;
          "available_markets": [];
          "external_urls": { "spotify": "string" };
          "href": "string";
          "id": string;
          "images": [
            {
              "url": string;
              "height": number;
              "width": number;
            },
          ];
          "name": string;
          "release_date": string;
          "release_date_precision": string;
          "restrictions": { "reason": string };
          "type": string;
          "uri": string;
          "artists": [
            {
              "external_urls": { "spotify": "string" };
              "href": "string";
              "id": "string";
              "name": "string";
              "type": string;
              "uri": "string";
            },
          ];
        };
        "artists": [
          {
            "external_urls": { "spotify": "string" };
            "href": "string";
            "id": "string";
            "name": "string";
            "type": string;
            "uri": "string";
          },
        ];
        "available_markets": ["string"];
        "disc_number": number;
        "duration_ms": number;
        "explicit": boolean;
        "external_ids": { "isrc": "string"; "ean": "string"; "upc": "string" };
        "external_urls": { "spotify": "string" };
        "href": "string";
        "id": "string";
        "is_playable": boolean;
        "linked_from": {};
        "restrictions": { "reason": "string" };
        "name": "string";
        "popularity": number;
        "preview_url": "string";
        "track_number": number;
        "type": string;
        "uri": "string";
        "is_local": boolean;
      };
    },
  ];
}
